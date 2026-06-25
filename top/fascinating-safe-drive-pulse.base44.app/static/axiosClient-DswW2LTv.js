import {o as e, r as t, t as n} from "./rolldown-runtime-CMxvf4Kt.js";
import {_ as r, r as i, v as a, y as o} from "./errorReporting-BXA1RlJZ.js";
import {r as s, t as c} from "./runtime-QtgwY_nV.js";
import {i as l, m as u, t as d} from "./backend-CKnTvK2Z.js";
import {xt as f} from "./vendor-utils-D1gCJUP_.js";
import {O as p} from "./vendor-data-CpeAru8i.js";
import {t as m} from "./v4-DqR3yzBO.js";
function h(e) {
    let t = new URLSearchParams(window.location.search);
    t.delete(e);
    let n = window.location.pathname + (t.toString() ? `?` + t.toString() : ``);
    window.history.replaceState({}, ``, n)
}
function g(e) {
    let {or: t, and: n, ...r} = e;
    return {
        ..._(r),
        or: (...e) => g({
            $or: [r, ...e]
        }),
        and: (...e) => g({
            $and: [r, ...e]
        }),
        query: () => _(r) ?? {}
    }
}
function _(e, t=49) {
    if (t <= 0)
        return e;
    if (typeof e != `function`) {
        if (Array.isArray(e)) {
            let n = e.map(e => _(e, t - 1)).filter(e => e != null);
            return n.length === 0 ? void 0 : n
        } else if (typeof e == `object` && e) {
            let n = {};
            for (let r in e) {
                let i = _(e[r], t - 1);
                i != null && (n[r] = i)
            }
            return Object.keys(n).length === 0 || Object.keys(n).length === 1 && n.$options != null ? void 0 : n
        } else if (e === null)
            return;
        return e
    }
}
var v = [`sso_access_token`, `sso_token_type`, `sso_expires_at`, `sso_scope`, `sso_provider`, `sso_id_token`]
  , y = {
    accessToken: null,
    authMethod: null,
    ssoTokens: null
};
function b() {
    let e = new URLSearchParams(window.location.search)
      , t = e.get(`access_token`)
      , n = e.get(`sso_access_token`);
    return t && (h(`access_token`),
    h(`auth_method`)),
    n && v.forEach(h),
    {
        accessToken: t,
        authMethod: t ? e.get(`auth_method`) : null,
        ssoTokens: n ? Object.fromEntries(v.map(t => [t, e.get(t)])) : null
    }
}
var x = b()
  , S = x.authMethod;
function ee() {
    if (!x)
        return y;
    let e = x;
    return x = null,
    e
}
function te() {
    return S
}
var ne = e(f())
  , re = Object.create(null);
re.open = `0`,
re.close = `1`,
re.ping = `2`,
re.pong = `3`,
re.message = `4`,
re.upgrade = `5`,
re.noop = `6`;
var ie = Object.create(null);
Object.keys(re).forEach(e => {
    ie[re[e]] = e
}
);
var ae = {
    type: `error`,
    data: `parser error`
}
  , oe = typeof Blob == `function` || typeof Blob < `u` && Object.prototype.toString.call(Blob) === `[object BlobConstructor]`
  , se = typeof ArrayBuffer == `function`
  , ce = e => typeof ArrayBuffer.isView == `function` ? ArrayBuffer.isView(e) : e && e.buffer instanceof ArrayBuffer
  , le = ({type: e, data: t}, n, r) => oe && t instanceof Blob ? n ? r(t) : ue(t, r) : se && (t instanceof ArrayBuffer || ce(t)) ? n ? r(t) : ue(new Blob([t]), r) : r(re[e] + (t || ``))
  , ue = (e, t) => {
    let n = new FileReader;
    return n.onload = function() {
        let e = n.result.split(`,`)[1];
        t(`b` + (e || ``))
    }
    ,
    n.readAsDataURL(e)
}
;
function de(e) {
    return e instanceof Uint8Array ? e : e instanceof ArrayBuffer ? new Uint8Array(e) : new Uint8Array(e.buffer,e.byteOffset,e.byteLength)
}
var fe;
function pe(e, t) {
    if (oe && e.data instanceof Blob)
        return e.data.arrayBuffer().then(de).then(t);
    if (se && (e.data instanceof ArrayBuffer || ce(e.data)))
        return t(de(e.data));
    le(e, !1, e => {
        fe ||= new TextEncoder,
        t(fe.encode(e))
    }
    )
}
var me = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`
  , he = typeof Uint8Array > `u` ? [] : new Uint8Array(256);
for (let e = 0; e < 64; e++)
    he[me.charCodeAt(e)] = e;
var ge = e => {
    let t = e.length * .75, n = e.length, r, i = 0, a, o, s, c;
    e[e.length - 1] === `=` && (t--,
    e[e.length - 2] === `=` && t--);
    let l = new ArrayBuffer(t)
      , u = new Uint8Array(l);
    for (r = 0; r < n; r += 4)
        a = he[e.charCodeAt(r)],
        o = he[e.charCodeAt(r + 1)],
        s = he[e.charCodeAt(r + 2)],
        c = he[e.charCodeAt(r + 3)],
        u[i++] = a << 2 | o >> 4,
        u[i++] = (o & 15) << 4 | s >> 2,
        u[i++] = (s & 3) << 6 | c & 63;
    return l
}
  , _e = typeof ArrayBuffer == `function`
  , C = (e, t) => {
    if (typeof e != `string`)
        return {
            type: `message`,
            data: ye(e, t)
        };
    let n = e.charAt(0);
    return n === `b` ? {
        type: `message`,
        data: ve(e.substring(1), t)
    } : ie[n] ? e.length > 1 ? {
        type: ie[n],
        data: e.substring(1)
    } : {
        type: ie[n]
    } : ae
}
  , ve = (e, t) => _e ? ye(ge(e), t) : {
    base64: !0,
    data: e
}
  , ye = (e, t) => {
    switch (t) {
    case `blob`:
        return e instanceof Blob ? e : new Blob([e]);
    default:
        return e instanceof ArrayBuffer ? e : e.buffer
    }
}
  , be = ``
  , xe = (e, t) => {
    let n = e.length
      , r = Array(n)
      , i = 0;
    e.forEach( (e, a) => {
        le(e, !1, e => {
            r[a] = e,
            ++i === n && t(r.join(be))
        }
        )
    }
    )
}
  , Se = (e, t) => {
    let n = e.split(be)
      , r = [];
    for (let e = 0; e < n.length; e++) {
        let i = C(n[e], t);
        if (r.push(i),
        i.type === `error`)
            break
    }
    return r
}
;
function Ce() {
    return new TransformStream({
        transform(e, t) {
            pe(e, n => {
                let r = n.length, i;
                if (r < 126)
                    i = new Uint8Array(1),
                    new DataView(i.buffer).setUint8(0, r);
                else if (r < 65536) {
                    i = new Uint8Array(3);
                    let e = new DataView(i.buffer);
                    e.setUint8(0, 126),
                    e.setUint16(1, r)
                } else {
                    i = new Uint8Array(9);
                    let e = new DataView(i.buffer);
                    e.setUint8(0, 127),
                    e.setBigUint64(1, BigInt(r))
                }
                e.data && typeof e.data != `string` && (i[0] |= 128),
                t.enqueue(i),
                t.enqueue(n)
            }
            )
        }
    })
}
var we;
function Te(e) {
    return e.reduce( (e, t) => e + t.length, 0)
}
function Ee(e, t) {
    if (e[0].length === t)
        return e.shift();
    let n = new Uint8Array(t)
      , r = 0;
    for (let i = 0; i < t; i++)
        n[i] = e[0][r++],
        r === e[0].length && (e.shift(),
        r = 0);
    return e.length && r < e[0].length && (e[0] = e[0].slice(r)),
    n
}
function De(e, t) {
    we ||= new TextDecoder;
    let n = []
      , r = 0
      , i = -1
      , a = !1;
    return new TransformStream({
        transform(o, s) {
            for (n.push(o); ; ) {
                if (r === 0) {
                    if (Te(n) < 1)
                        break;
                    let e = Ee(n, 1);
                    a = (e[0] & 128) == 128,
                    i = e[0] & 127,
                    r = i < 126 ? 3 : i === 126 ? 1 : 2
                } else if (r === 1) {
                    if (Te(n) < 2)
                        break;
                    let e = Ee(n, 2);
                    i = new DataView(e.buffer,e.byteOffset,e.length).getUint16(0),
                    r = 3
                } else if (r === 2) {
                    if (Te(n) < 8)
                        break;
                    let e = Ee(n, 8)
                      , t = new DataView(e.buffer,e.byteOffset,e.length)
                      , a = t.getUint32(0);
                    if (a > 2 ** 21 - 1) {
                        s.enqueue(ae);
                        break
                    }
                    i = a * 2 ** 32 + t.getUint32(4),
                    r = 3
                } else {
                    if (Te(n) < i)
                        break;
                    let e = Ee(n, i);
                    s.enqueue(C(a ? e : we.decode(e), t)),
                    r = 0
                }
                if (i === 0 || i > e) {
                    s.enqueue(ae);
                    break
                }
            }
        }
    })
}
function Oe(e) {
    if (e)
        return ke(e)
}
function ke(e) {
    for (var t in Oe.prototype)
        e[t] = Oe.prototype[t];
    return e
}
Oe.prototype.on = Oe.prototype.addEventListener = function(e, t) {
    return this._callbacks = this._callbacks || {},
    (this._callbacks[`$` + e] = this._callbacks[`$` + e] || []).push(t),
    this
}
,
Oe.prototype.once = function(e, t) {
    function n() {
        this.off(e, n),
        t.apply(this, arguments)
    }
    return n.fn = t,
    this.on(e, n),
    this
}
,
Oe.prototype.off = Oe.prototype.removeListener = Oe.prototype.removeAllListeners = Oe.prototype.removeEventListener = function(e, t) {
    if (this._callbacks = this._callbacks || {},
    arguments.length == 0)
        return this._callbacks = {},
        this;
    var n = this._callbacks[`$` + e];
    if (!n)
        return this;
    if (arguments.length == 1)
        return delete this._callbacks[`$` + e],
        this;
    for (var r, i = 0; i < n.length; i++)
        if (r = n[i],
        r === t || r.fn === t) {
            n.splice(i, 1);
            break
        }
    return n.length === 0 && delete this._callbacks[`$` + e],
    this
}
,
Oe.prototype.emit = function(e) {
    this._callbacks = this._callbacks || {};
    for (var t = Array(arguments.length - 1), n = this._callbacks[`$` + e], r = 1; r < arguments.length; r++)
        t[r - 1] = arguments[r];
    if (n) {
        n = n.slice(0);
        for (var r = 0, i = n.length; r < i; ++r)
            n[r].apply(this, t)
    }
    return this
}
,
Oe.prototype.emitReserved = Oe.prototype.emit,
Oe.prototype.listeners = function(e) {
    return this._callbacks = this._callbacks || {},
    this._callbacks[`$` + e] || []
}
,
Oe.prototype.hasListeners = function(e) {
    return !!this.listeners(e).length
}
;
var Ae = typeof Promise == `function` && typeof Promise.resolve == `function` ? e => Promise.resolve().then(e) : (e, t) => t(e, 0)
  , je = typeof self < `u` ? self : typeof window < `u` ? window : Function(`return this`)()
  , Me = `arraybuffer`;
function Ne(e, ...t) {
    return t.reduce( (t, n) => (e.hasOwnProperty(n) && (t[n] = e[n]),
    t), {})
}
var Pe = je.setTimeout
  , Fe = je.clearTimeout;
function Ie(e, t) {
    t.useNativeTimers ? (e.setTimeoutFn = Pe.bind(je),
    e.clearTimeoutFn = Fe.bind(je)) : (e.setTimeoutFn = je.setTimeout.bind(je),
    e.clearTimeoutFn = je.clearTimeout.bind(je))
}
var Le = 1.33;
function Re(e) {
    return typeof e == `string` ? ze(e) : Math.ceil((e.byteLength || e.size) * Le)
}
function ze(e) {
    let t = 0
      , n = 0;
    for (let r = 0, i = e.length; r < i; r++)
        t = e.charCodeAt(r),
        t < 128 ? n += 1 : t < 2048 ? n += 2 : t < 55296 || t >= 57344 ? n += 3 : (r++,
        n += 4);
    return n
}
function Be() {
    return Date.now().toString(36).substring(3) + Math.random().toString(36).substring(2, 5)
}
function Ve(e) {
    let t = ``;
    for (let n in e)
        e.hasOwnProperty(n) && (t.length && (t += `&`),
        t += encodeURIComponent(n) + `=` + encodeURIComponent(e[n]));
    return t
}
function He(e) {
    let t = {}
      , n = e.split(`&`);
    for (let e = 0, r = n.length; e < r; e++) {
        let r = n[e].split(`=`);
        t[decodeURIComponent(r[0])] = decodeURIComponent(r[1])
    }
    return t
}
var Ue = class extends Error {
    constructor(e, t, n) {
        super(e),
        this.description = t,
        this.context = n,
        this.type = `TransportError`
    }
}
  , We = class extends Oe {
    constructor(e) {
        super(),
        this.writable = !1,
        Ie(this, e),
        this.opts = e,
        this.query = e.query,
        this.socket = e.socket,
        this.supportsBinary = !e.forceBase64
    }
    onError(e, t, n) {
        return super.emitReserved(`error`, new Ue(e,t,n)),
        this
    }
    open() {
        return this.readyState = `opening`,
        this.doOpen(),
        this
    }
    close() {
        return (this.readyState === `opening` || this.readyState === `open`) && (this.doClose(),
        this.onClose()),
        this
    }
    send(e) {
        this.readyState === `open` && this.write(e)
    }
    onOpen() {
        this.readyState = `open`,
        this.writable = !0,
        super.emitReserved(`open`)
    }
    onData(e) {
        let t = C(e, this.socket.binaryType);
        this.onPacket(t)
    }
    onPacket(e) {
        super.emitReserved(`packet`, e)
    }
    onClose(e) {
        this.readyState = `closed`,
        super.emitReserved(`close`, e)
    }
    pause(e) {}
    createUri(e, t={}) {
        return e + `://` + this._hostname() + this._port() + this.opts.path + this._query(t)
    }
    _hostname() {
        let e = this.opts.hostname;
        return e.indexOf(`:`) === -1 ? e : `[` + e + `]`
    }
    _port() {
        return this.opts.port && (this.opts.secure && Number(this.opts.port) !== 443 || !this.opts.secure && Number(this.opts.port) !== 80) ? `:` + this.opts.port : ``
    }
    _query(e) {
        let t = Ve(e);
        return t.length ? `?` + t : ``
    }
}
  , Ge = class extends We {
    constructor() {
        super(...arguments),
        this._polling = !1
    }
    get name() {
        return `polling`
    }
    doOpen() {
        this._poll()
    }
    pause(e) {
        this.readyState = `pausing`;
        let t = () => {
            this.readyState = `paused`,
            e()
        }
        ;
        if (this._polling || !this.writable) {
            let e = 0;
            this._polling && (e++,
            this.once(`pollComplete`, function() {
                --e || t()
            })),
            this.writable || (e++,
            this.once(`drain`, function() {
                --e || t()
            }))
        } else
            t()
    }
    _poll() {
        this._polling = !0,
        this.doPoll(),
        this.emitReserved(`poll`)
    }
    onData(e) {
        Se(e, this.socket.binaryType).forEach(e => {
            if (this.readyState === `opening` && e.type === `open` && this.onOpen(),
            e.type === `close`)
                return this.onClose({
                    description: `transport closed by the server`
                }),
                !1;
            this.onPacket(e)
        }
        ),
        this.readyState !== `closed` && (this._polling = !1,
        this.emitReserved(`pollComplete`),
        this.readyState === `open` && this._poll())
    }
    doClose() {
        let e = () => {
            this.write([{
                type: `close`
            }])
        }
        ;
        this.readyState === `open` ? e() : this.once(`open`, e)
    }
    write(e) {
        this.writable = !1,
        xe(e, e => {
            this.doWrite(e, () => {
                this.writable = !0,
                this.emitReserved(`drain`)
            }
            )
        }
        )
    }
    uri() {
        let e = this.opts.secure ? `https` : `http`
          , t = this.query || {};
        return !1 !== this.opts.timestampRequests && (t[this.opts.timestampParam] = Be()),
        !this.supportsBinary && !t.sid && (t.b64 = 1),
        this.createUri(e, t)
    }
}
  , Ke = !1;
try {
    Ke = typeof XMLHttpRequest < `u` && `withCredentials`in new XMLHttpRequest
} catch {}
var qe = Ke;
function Je() {}
var Ye = class extends Ge {
    constructor(e) {
        if (super(e),
        typeof location < `u`) {
            let t = location.protocol === `https:`
              , n = location.port;
            n ||= t ? `443` : `80`,
            this.xd = typeof location < `u` && e.hostname !== location.hostname || n !== e.port
        }
    }
    doWrite(e, t) {
        let n = this.request({
            method: `POST`,
            data: e
        });
        n.on(`success`, t),
        n.on(`error`, (e, t) => {
            this.onError(`xhr post error`, e, t)
        }
        )
    }
    doPoll() {
        let e = this.request();
        e.on(`data`, this.onData.bind(this)),
        e.on(`error`, (e, t) => {
            this.onError(`xhr poll error`, e, t)
        }
        ),
        this.pollXhr = e
    }
}
  , Xe = class e extends Oe {
    constructor(e, t, n) {
        super(),
        this.createRequest = e,
        Ie(this, n),
        this._opts = n,
        this._method = n.method || `GET`,
        this._uri = t,
        this._data = n.data === void 0 ? null : n.data,
        this._create()
    }
    _create() {
        var t;
        let n = Ne(this._opts, `agent`, `pfx`, `key`, `passphrase`, `cert`, `ca`, `ciphers`, `rejectUnauthorized`, `autoUnref`);
        n.xdomain = !!this._opts.xd;
        let r = this._xhr = this.createRequest(n);
        try {
            r.open(this._method, this._uri, !0);
            try {
                if (this._opts.extraHeaders) {
                    r.setDisableHeaderCheck && r.setDisableHeaderCheck(!0);
                    for (let e in this._opts.extraHeaders)
                        this._opts.extraHeaders.hasOwnProperty(e) && r.setRequestHeader(e, this._opts.extraHeaders[e])
                }
            } catch {}
            if (this._method === `POST`)
                try {
                    r.setRequestHeader(`Content-type`, `text/plain;charset=UTF-8`)
                } catch {}
            try {
                r.setRequestHeader(`Accept`, `*/*`)
            } catch {}
            (t = this._opts.cookieJar) == null || t.addCookies(r),
            `withCredentials`in r && (r.withCredentials = this._opts.withCredentials),
            this._opts.requestTimeout && (r.timeout = this._opts.requestTimeout),
            r.onreadystatechange = () => {
                var e;
                r.readyState === 3 && ((e = this._opts.cookieJar) == null || e.parseCookies(r.getResponseHeader(`set-cookie`))),
                r.readyState === 4 && (r.status === 200 || r.status === 1223 ? this._onLoad() : this.setTimeoutFn( () => {
                    this._onError(typeof r.status == `number` ? r.status : 0)
                }
                , 0))
            }
            ,
            r.send(this._data)
        } catch (e) {
            this.setTimeoutFn( () => {
                this._onError(e)
            }
            , 0);
            return
        }
        typeof document < `u` && (this._index = e.requestsCount++,
        e.requests[this._index] = this)
    }
    _onError(e) {
        this.emitReserved(`error`, e, this._xhr),
        this._cleanup(!0)
    }
    _cleanup(t) {
        if (!(this._xhr === void 0 || this._xhr === null)) {
            if (this._xhr.onreadystatechange = Je,
            t)
                try {
                    this._xhr.abort()
                } catch {}
            typeof document < `u` && delete e.requests[this._index],
            this._xhr = null
        }
    }
    _onLoad() {
        let e = this._xhr.responseText;
        e !== null && (this.emitReserved(`data`, e),
        this.emitReserved(`success`),
        this._cleanup())
    }
    abort() {
        this._cleanup()
    }
}
;
if (Xe.requestsCount = 0,
Xe.requests = {},
typeof document < `u`) {
    if (typeof attachEvent == `function`)
        attachEvent(`onunload`, Ze);
    else if (typeof addEventListener == `function`) {
        let e = `onpagehide`in je ? `pagehide` : `unload`;
        addEventListener(e, Ze, !1)
    }
}
function Ze() {
    for (let e in Xe.requests)
        Xe.requests.hasOwnProperty(e) && Xe.requests[e].abort()
}
var Qe = (function() {
    let e = et({
        xdomain: !1
    });
    return e && e.responseType !== null
}
)()
  , $e = class extends Ye {
    constructor(e) {
        super(e);
        let t = e && e.forceBase64;
        this.supportsBinary = Qe && !t
    }
    request(e={}) {
        return Object.assign(e, {
            xd: this.xd
        }, this.opts),
        new Xe(et,this.uri(),e)
    }
}
;
function et(e) {
    let t = e.xdomain;
    try {
        if (typeof XMLHttpRequest < `u` && (!t || qe))
            return new XMLHttpRequest
    } catch {}
    if (!t)
        try {
            return new je[[`Active`, `Object`].join(`X`)](`Microsoft.XMLHTTP`)
        } catch {}
}
var tt = typeof navigator < `u` && typeof navigator.product == `string` && navigator.product.toLowerCase() === `reactnative`
  , nt = class extends We {
    get name() {
        return `websocket`
    }
    doOpen() {
        let e = this.uri()
          , t = this.opts.protocols
          , n = tt ? {} : Ne(this.opts, `agent`, `perMessageDeflate`, `pfx`, `key`, `passphrase`, `cert`, `ca`, `ciphers`, `rejectUnauthorized`, `localAddress`, `protocolVersion`, `origin`, `maxPayload`, `family`, `checkServerIdentity`);
        this.opts.extraHeaders && (n.headers = this.opts.extraHeaders);
        try {
            this.ws = this.createSocket(e, t, n)
        } catch (e) {
            return this.emitReserved(`error`, e)
        }
        this.ws.binaryType = this.socket.binaryType,
        this.addEventListeners()
    }
    addEventListeners() {
        this.ws.onopen = () => {
            this.opts.autoUnref && this.ws._socket.unref(),
            this.onOpen()
        }
        ,
        this.ws.onclose = e => this.onClose({
            description: `websocket connection closed`,
            context: e
        }),
        this.ws.onmessage = e => this.onData(e.data),
        this.ws.onerror = e => this.onError(`websocket error`, e)
    }
    write(e) {
        this.writable = !1;
        for (let t = 0; t < e.length; t++) {
            let n = e[t]
              , r = t === e.length - 1;
            le(n, this.supportsBinary, e => {
                try {
                    this.doWrite(n, e)
                } catch {}
                r && Ae( () => {
                    this.writable = !0,
                    this.emitReserved(`drain`)
                }
                , this.setTimeoutFn)
            }
            )
        }
    }
    doClose() {
        this.ws !== void 0 && (this.ws.onerror = () => {}
        ,
        this.ws.close(),
        this.ws = null)
    }
    uri() {
        let e = this.opts.secure ? `wss` : `ws`
          , t = this.query || {};
        return this.opts.timestampRequests && (t[this.opts.timestampParam] = Be()),
        this.supportsBinary || (t.b64 = 1),
        this.createUri(e, t)
    }
}
  , rt = je.WebSocket || je.MozWebSocket
  , it = {
    websocket: class extends nt {
        createSocket(e, t, n) {
            return tt ? new rt(e,t,n) : t ? new rt(e,t) : new rt(e)
        }
        doWrite(e, t) {
            this.ws.send(t)
        }
    }
    ,
    webtransport: class extends We {
        get name() {
            return `webtransport`
        }
        doOpen() {
            try {
                this._transport = new WebTransport(this.createUri(`https`),this.opts.transportOptions[this.name])
            } catch (e) {
                return this.emitReserved(`error`, e)
            }
            this._transport.closed.then( () => {
                this.onClose()
            }
            ).catch(e => {
                this.onError(`webtransport error`, e)
            }
            ),
            this._transport.ready.then( () => {
                this._transport.createBidirectionalStream().then(e => {
                    let t = De(2 ** 53 - 1, this.socket.binaryType)
                      , n = e.readable.pipeThrough(t).getReader()
                      , r = Ce();
                    r.readable.pipeTo(e.writable),
                    this._writer = r.writable.getWriter();
                    let i = () => {
                        n.read().then( ({done: e, value: t}) => {
                            e || (this.onPacket(t),
                            i())
                        }
                        ).catch(e => {}
                        )
                    }
                    ;
                    i();
                    let a = {
                        type: `open`
                    };
                    this.query.sid && (a.data = `{"sid":"${this.query.sid}"}`),
                    this._writer.write(a).then( () => this.onOpen())
                }
                )
            }
            )
        }
        write(e) {
            this.writable = !1;
            for (let t = 0; t < e.length; t++) {
                let n = e[t]
                  , r = t === e.length - 1;
                this._writer.write(n).then( () => {
                    r && Ae( () => {
                        this.writable = !0,
                        this.emitReserved(`drain`)
                    }
                    , this.setTimeoutFn)
                }
                )
            }
        }
        doClose() {
            var e;
            (e = this._transport) == null || e.close()
        }
    }
    ,
    polling: $e
}
  , at = /^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/
  , ot = [`source`, `protocol`, `authority`, `userInfo`, `user`, `password`, `host`, `port`, `relative`, `path`, `directory`, `file`, `query`, `anchor`];
function st(e) {
    if (e.length > 8e3)
        throw `URI too long`;
    let t = e
      , n = e.indexOf(`[`)
      , r = e.indexOf(`]`);
    n != -1 && r != -1 && (e = e.substring(0, n) + e.substring(n, r).replace(/:/g, `;`) + e.substring(r, e.length));
    let i = at.exec(e || ``)
      , a = {}
      , o = 14;
    for (; o--; )
        a[ot[o]] = i[o] || ``;
    return n != -1 && r != -1 && (a.source = t,
    a.host = a.host.substring(1, a.host.length - 1).replace(/;/g, `:`),
    a.authority = a.authority.replace(`[`, ``).replace(`]`, ``).replace(/;/g, `:`),
    a.ipv6uri = !0),
    a.pathNames = ct(a, a.path),
    a.queryKey = lt(a, a.query),
    a
}
function ct(e, t) {
    let n = t.replace(/\/{2,9}/g, `/`).split(`/`);
    return (t.slice(0, 1) == `/` || t.length === 0) && n.splice(0, 1),
    t.slice(-1) == `/` && n.splice(n.length - 1, 1),
    n
}
function lt(e, t) {
    let n = {};
    return t.replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function(e, t, r) {
        t && (n[t] = r)
    }),
    n
}
var ut = typeof addEventListener == `function` && typeof removeEventListener == `function`
  , dt = [];
ut && addEventListener(`offline`, () => {
    dt.forEach(e => e())
}
, !1);
var ft = class e extends Oe {
    constructor(e, t) {
        if (super(),
        this.binaryType = Me,
        this.writeBuffer = [],
        this._prevBufferLen = 0,
        this._pingInterval = -1,
        this._pingTimeout = -1,
        this._maxPayload = -1,
        this._pingTimeoutTime = 1 / 0,
        e && typeof e == `object` && (t = e,
        e = null),
        e) {
            let n = st(e);
            t.hostname = n.host,
            t.secure = n.protocol === `https` || n.protocol === `wss`,
            t.port = n.port,
            n.query && (t.query = n.query)
        } else
            t.host && (t.hostname = st(t.host).host);
        Ie(this, t),
        this.secure = t.secure == null ? typeof location < `u` && location.protocol === `https:` : t.secure,
        t.hostname && !t.port && (t.port = this.secure ? `443` : `80`),
        this.hostname = t.hostname || (typeof location < `u` ? location.hostname : `localhost`),
        this.port = t.port || (typeof location < `u` && location.port ? location.port : this.secure ? `443` : `80`),
        this.transports = [],
        this._transportsByName = {},
        t.transports.forEach(e => {
            let t = e.prototype.name;
            this.transports.push(t),
            this._transportsByName[t] = e
        }
        ),
        this.opts = Object.assign({
            path: `/engine.io`,
            agent: !1,
            withCredentials: !1,
            upgrade: !0,
            timestampParam: `t`,
            rememberUpgrade: !1,
            addTrailingSlash: !0,
            rejectUnauthorized: !0,
            perMessageDeflate: {
                threshold: 1024
            },
            transportOptions: {},
            closeOnBeforeunload: !1
        }, t),
        this.opts.path = this.opts.path.replace(/\/$/, ``) + (this.opts.addTrailingSlash ? `/` : ``),
        typeof this.opts.query == `string` && (this.opts.query = He(this.opts.query)),
        ut && (this.opts.closeOnBeforeunload && (this._beforeunloadEventListener = () => {
            this.transport && (this.transport.removeAllListeners(),
            this.transport.close())
        }
        ,
        addEventListener(`beforeunload`, this._beforeunloadEventListener, !1)),
        this.hostname !== `localhost` && (this._offlineEventListener = () => {
            this._onClose(`transport close`, {
                description: `network connection lost`
            })
        }
        ,
        dt.push(this._offlineEventListener))),
        this.opts.withCredentials && (this._cookieJar = void 0),
        this._open()
    }
    createTransport(e) {
        let t = Object.assign({}, this.opts.query);
        t.EIO = 4,
        t.transport = e,
        this.id && (t.sid = this.id);
        let n = Object.assign({}, this.opts, {
            query: t,
            socket: this,
            hostname: this.hostname,
            secure: this.secure,
            port: this.port
        }, this.opts.transportOptions[e]);
        return new this._transportsByName[e](n)
    }
    _open() {
        if (this.transports.length === 0) {
            this.setTimeoutFn( () => {
                this.emitReserved(`error`, `No transports available`)
            }
            , 0);
            return
        }
        let t = this.opts.rememberUpgrade && e.priorWebsocketSuccess && this.transports.indexOf(`websocket`) !== -1 ? `websocket` : this.transports[0];
        this.readyState = `opening`;
        let n = this.createTransport(t);
        n.open(),
        this.setTransport(n)
    }
    setTransport(e) {
        this.transport && this.transport.removeAllListeners(),
        this.transport = e,
        e.on(`drain`, this._onDrain.bind(this)).on(`packet`, this._onPacket.bind(this)).on(`error`, this._onError.bind(this)).on(`close`, e => this._onClose(`transport close`, e))
    }
    onOpen() {
        this.readyState = `open`,
        e.priorWebsocketSuccess = this.transport.name === `websocket`,
        this.emitReserved(`open`),
        this.flush()
    }
    _onPacket(e) {
        if (this.readyState === `opening` || this.readyState === `open` || this.readyState === `closing`)
            switch (this.emitReserved(`packet`, e),
            this.emitReserved(`heartbeat`),
            e.type) {
            case `open`:
                this.onHandshake(JSON.parse(e.data));
                break;
            case `ping`:
                this._sendPacket(`pong`),
                this.emitReserved(`ping`),
                this.emitReserved(`pong`),
                this._resetPingTimeout();
                break;
            case `error`:
                let t = Error(`server error`);
                t.code = e.data,
                this._onError(t);
                break;
            case `message`:
                this.emitReserved(`data`, e.data),
                this.emitReserved(`message`, e.data);
                break
            }
    }
    onHandshake(e) {
        this.emitReserved(`handshake`, e),
        this.id = e.sid,
        this.transport.query.sid = e.sid,
        this._pingInterval = e.pingInterval,
        this._pingTimeout = e.pingTimeout,
        this._maxPayload = e.maxPayload,
        this.onOpen(),
        this.readyState !== `closed` && this._resetPingTimeout()
    }
    _resetPingTimeout() {
        this.clearTimeoutFn(this._pingTimeoutTimer);
        let e = this._pingInterval + this._pingTimeout;
        this._pingTimeoutTime = Date.now() + e,
        this._pingTimeoutTimer = this.setTimeoutFn( () => {
            this._onClose(`ping timeout`)
        }
        , e),
        this.opts.autoUnref && this._pingTimeoutTimer.unref()
    }
    _onDrain() {
        this.writeBuffer.splice(0, this._prevBufferLen),
        this._prevBufferLen = 0,
        this.writeBuffer.length === 0 ? this.emitReserved(`drain`) : this.flush()
    }
    flush() {
        if (this.readyState !== `closed` && this.transport.writable && !this.upgrading && this.writeBuffer.length) {
            let e = this._getWritablePackets();
            this.transport.send(e),
            this._prevBufferLen = e.length,
            this.emitReserved(`flush`)
        }
    }
    _getWritablePackets() {
        if (!(this._maxPayload && this.transport.name === `polling` && this.writeBuffer.length > 1))
            return this.writeBuffer;
        let e = 1;
        for (let t = 0; t < this.writeBuffer.length; t++) {
            let n = this.writeBuffer[t].data;
            if (n && (e += Re(n)),
            t > 0 && e > this._maxPayload)
                return this.writeBuffer.slice(0, t);
            e += 2
        }
        return this.writeBuffer
    }
    _hasPingExpired() {
        if (!this._pingTimeoutTime)
            return !0;
        let e = Date.now() > this._pingTimeoutTime;
        return e && (this._pingTimeoutTime = 0,
        Ae( () => {
            this._onClose(`ping timeout`)
        }
        , this.setTimeoutFn)),
        e
    }
    write(e, t, n) {
        return this._sendPacket(`message`, e, t, n),
        this
    }
    send(e, t, n) {
        return this._sendPacket(`message`, e, t, n),
        this
    }
    _sendPacket(e, t, n, r) {
        if (typeof t == `function` && (r = t,
        t = void 0),
        typeof n == `function` && (r = n,
        n = null),
        this.readyState === `closing` || this.readyState === `closed`)
            return;
        n ||= {},
        n.compress = !1 !== n.compress;
        let i = {
            type: e,
            data: t,
            options: n
        };
        this.emitReserved(`packetCreate`, i),
        this.writeBuffer.push(i),
        r && this.once(`flush`, r),
        this.flush()
    }
    close() {
        let e = () => {
            this._onClose(`forced close`),
            this.transport.close()
        }
          , t = () => {
            this.off(`upgrade`, t),
            this.off(`upgradeError`, t),
            e()
        }
          , n = () => {
            this.once(`upgrade`, t),
            this.once(`upgradeError`, t)
        }
        ;
        return (this.readyState === `opening` || this.readyState === `open`) && (this.readyState = `closing`,
        this.writeBuffer.length ? this.once(`drain`, () => {
            this.upgrading ? n() : e()
        }
        ) : this.upgrading ? n() : e()),
        this
    }
    _onError(t) {
        if (e.priorWebsocketSuccess = !1,
        this.opts.tryAllTransports && this.transports.length > 1 && this.readyState === `opening`)
            return this.transports.shift(),
            this._open();
        this.emitReserved(`error`, t),
        this._onClose(`transport error`, t)
    }
    _onClose(e, t) {
        if (this.readyState === `opening` || this.readyState === `open` || this.readyState === `closing`) {
            if (this.clearTimeoutFn(this._pingTimeoutTimer),
            this.transport.removeAllListeners(`close`),
            this.transport.close(),
            this.transport.removeAllListeners(),
            ut && (this._beforeunloadEventListener && removeEventListener(`beforeunload`, this._beforeunloadEventListener, !1),
            this._offlineEventListener)) {
                let e = dt.indexOf(this._offlineEventListener);
                e !== -1 && dt.splice(e, 1)
            }
            this.readyState = `closed`,
            this.id = null,
            this.emitReserved(`close`, e, t),
            this.writeBuffer = [],
            this._prevBufferLen = 0
        }
    }
}
;
ft.protocol = 4;
var pt = class extends ft {
    constructor() {
        super(...arguments),
        this._upgrades = []
    }
    onOpen() {
        if (super.onOpen(),
        this.readyState === `open` && this.opts.upgrade)
            for (let e = 0; e < this._upgrades.length; e++)
                this._probe(this._upgrades[e])
    }
    _probe(e) {
        let t = this.createTransport(e)
          , n = !1;
        ft.priorWebsocketSuccess = !1;
        let r = () => {
            n || (t.send([{
                type: `ping`,
                data: `probe`
            }]),
            t.once(`packet`, e => {
                if (!n)
                    if (e.type === `pong` && e.data === `probe`) {
                        if (this.upgrading = !0,
                        this.emitReserved(`upgrading`, t),
                        !t)
                            return;
                        ft.priorWebsocketSuccess = t.name === `websocket`,
                        this.transport.pause( () => {
                            n || this.readyState !== `closed` && (l(),
                            this.setTransport(t),
                            t.send([{
                                type: `upgrade`
                            }]),
                            this.emitReserved(`upgrade`, t),
                            t = null,
                            this.upgrading = !1,
                            this.flush())
                        }
                        )
                    } else {
                        let e = Error(`probe error`);
                        e.transport = t.name,
                        this.emitReserved(`upgradeError`, e)
                    }
            }
            ))
        }
        ;
        function i() {
            n || (n = !0,
            l(),
            t.close(),
            t = null)
        }
        let a = e => {
            let n = Error(`probe error: ` + e);
            n.transport = t.name,
            i(),
            this.emitReserved(`upgradeError`, n)
        }
        ;
        function o() {
            a(`transport closed`)
        }
        function s() {
            a(`socket closed`)
        }
        function c(e) {
            t && e.name !== t.name && i()
        }
        let l = () => {
            t.removeListener(`open`, r),
            t.removeListener(`error`, a),
            t.removeListener(`close`, o),
            this.off(`close`, s),
            this.off(`upgrading`, c)
        }
        ;
        t.once(`open`, r),
        t.once(`error`, a),
        t.once(`close`, o),
        this.once(`close`, s),
        this.once(`upgrading`, c),
        this._upgrades.indexOf(`webtransport`) !== -1 && e !== `webtransport` ? this.setTimeoutFn( () => {
            n || t.open()
        }
        , 200) : t.open()
    }
    onHandshake(e) {
        this._upgrades = this._filterUpgrades(e.upgrades),
        super.onHandshake(e)
    }
    _filterUpgrades(e) {
        let t = [];
        for (let n = 0; n < e.length; n++)
            ~this.transports.indexOf(e[n]) && t.push(e[n]);
        return t
    }
}
  , mt = class extends pt {
    constructor(e, t={}) {
        let n = typeof e == `object` ? e : t;
        (!n.transports || n.transports && typeof n.transports[0] == `string`) && (n.transports = (n.transports || [`polling`, `websocket`, `webtransport`]).map(e => it[e]).filter(e => !!e)),
        super(e, n)
    }
}
;
mt.protocol;
function ht(e, t=``, n) {
    let r = e;
    n ||= typeof location < `u` && location,
    e ??= n.protocol + `//` + n.host,
    typeof e == `string` && (e.charAt(0) === `/` && (e = e.charAt(1) === `/` ? n.protocol + e : n.host + e),
    /^(https?|wss?):\/\//.test(e) || (e = n === void 0 ? `https://` + e : n.protocol + `//` + e),
    r = st(e)),
    r.port || (/^(http|ws)$/.test(r.protocol) ? r.port = `80` : /^(http|ws)s$/.test(r.protocol) && (r.port = `443`)),
    r.path = r.path || `/`;
    let i = r.host.indexOf(`:`) === -1 ? r.host : `[` + r.host + `]`;
    return r.id = r.protocol + `://` + i + `:` + r.port + t,
    r.href = r.protocol + `://` + i + (n && n.port === r.port ? `` : `:` + r.port),
    r
}
var gt = typeof ArrayBuffer == `function`
  , _t = e => typeof ArrayBuffer.isView == `function` ? ArrayBuffer.isView(e) : e.buffer instanceof ArrayBuffer
  , vt = Object.prototype.toString
  , yt = typeof Blob == `function` || typeof Blob < `u` && vt.call(Blob) === `[object BlobConstructor]`
  , bt = typeof File == `function` || typeof File < `u` && vt.call(File) === `[object FileConstructor]`;
function xt(e) {
    return gt && (e instanceof ArrayBuffer || _t(e)) || yt && e instanceof Blob || bt && e instanceof File
}
function St(e, t) {
    if (!e || typeof e != `object`)
        return !1;
    if (Array.isArray(e)) {
        for (let t = 0, n = e.length; t < n; t++)
            if (St(e[t]))
                return !0;
        return !1
    }
    if (xt(e))
        return !0;
    if (e.toJSON && typeof e.toJSON == `function` && arguments.length === 1)
        return St(e.toJSON(), !0);
    for (let t in e)
        if (Object.prototype.hasOwnProperty.call(e, t) && St(e[t]))
            return !0;
    return !1
}
function Ct(e) {
    let t = []
      , n = e.data
      , r = e;
    return r.data = wt(n, t),
    r.attachments = t.length,
    {
        packet: r,
        buffers: t
    }
}
function wt(e, t) {
    if (!e)
        return e;
    if (xt(e)) {
        let n = {
            _placeholder: !0,
            num: t.length
        };
        return t.push(e),
        n
    } else if (Array.isArray(e)) {
        let n = Array(e.length);
        for (let r = 0; r < e.length; r++)
            n[r] = wt(e[r], t);
        return n
    } else if (typeof e == `object` && !(e instanceof Date)) {
        let n = {};
        for (let r in e)
            Object.prototype.hasOwnProperty.call(e, r) && (n[r] = wt(e[r], t));
        return n
    }
    return e
}
function Tt(e, t) {
    return e.data = Et(e.data, t),
    delete e.attachments,
    e
}
function Et(e, t) {
    if (!e)
        return e;
    if (e && e._placeholder === !0) {
        if (typeof e.num == `number` && e.num >= 0 && e.num < t.length)
            return t[e.num];
        throw Error(`illegal attachments`)
    } else if (Array.isArray(e))
        for (let n = 0; n < e.length; n++)
            e[n] = Et(e[n], t);
    else if (typeof e == `object`)
        for (let n in e)
            Object.prototype.hasOwnProperty.call(e, n) && (e[n] = Et(e[n], t));
    return e
}
var Dt = t({
    Decoder: () => At,
    Encoder: () => kt,
    PacketType: () => w,
    isPacketValid: () => Lt,
    protocol: () => 5
}), Ot = [`connect`, `connect_error`, `disconnect`, `disconnecting`, `newListener`, `removeListener`], w;
(function(e) {
    e[e.CONNECT = 0] = `CONNECT`,
    e[e.DISCONNECT = 1] = `DISCONNECT`,
    e[e.EVENT = 2] = `EVENT`,
    e[e.ACK = 3] = `ACK`,
    e[e.CONNECT_ERROR = 4] = `CONNECT_ERROR`,
    e[e.BINARY_EVENT = 5] = `BINARY_EVENT`,
    e[e.BINARY_ACK = 6] = `BINARY_ACK`
}
)(w ||= {});
var kt = class {
    constructor(e) {
        this.replacer = e
    }
    encode(e) {
        return (e.type === w.EVENT || e.type === w.ACK) && St(e) ? this.encodeAsBinary({
            type: e.type === w.EVENT ? w.BINARY_EVENT : w.BINARY_ACK,
            nsp: e.nsp,
            data: e.data,
            id: e.id
        }) : [this.encodeAsString(e)]
    }
    encodeAsString(e) {
        let t = `` + e.type;
        return (e.type === w.BINARY_EVENT || e.type === w.BINARY_ACK) && (t += e.attachments + `-`),
        e.nsp && e.nsp !== `/` && (t += e.nsp + `,`),
        e.id != null && (t += e.id),
        e.data != null && (t += JSON.stringify(e.data, this.replacer)),
        t
    }
    encodeAsBinary(e) {
        let t = Ct(e)
          , n = this.encodeAsString(t.packet)
          , r = t.buffers;
        return r.unshift(n),
        r
    }
}
  , At = class e extends Oe {
    constructor(e) {
        super(),
        this.opts = Object.assign({
            reviver: void 0,
            maxAttachments: 10
        }, typeof e == `function` ? {
            reviver: e
        } : e)
    }
    add(e) {
        let t;
        if (typeof e == `string`) {
            if (this.reconstructor)
                throw Error(`got plaintext data when reconstructing a packet`);
            t = this.decodeString(e);
            let n = t.type === w.BINARY_EVENT;
            n || t.type === w.BINARY_ACK ? (t.type = n ? w.EVENT : w.ACK,
            this.reconstructor = new jt(t),
            t.attachments === 0 && super.emitReserved(`decoded`, t)) : super.emitReserved(`decoded`, t)
        } else if (xt(e) || e.base64)
            if (this.reconstructor)
                t = this.reconstructor.takeBinaryData(e),
                t && (this.reconstructor = null,
                super.emitReserved(`decoded`, t));
            else
                throw Error(`got binary data when not reconstructing a packet`);
        else
            throw Error(`Unknown type: ` + e)
    }
    decodeString(t) {
        let n = 0
          , r = {
            type: Number(t.charAt(0))
        };
        if (w[r.type] === void 0)
            throw Error(`unknown packet type ` + r.type);
        if (r.type === w.BINARY_EVENT || r.type === w.BINARY_ACK) {
            let e = n + 1;
            for (; t.charAt(++n) !== `-` && n != t.length; )
                ;
            let i = t.substring(e, n);
            if (i != Number(i) || t.charAt(n) !== `-`)
                throw Error(`Illegal attachments`);
            let a = Number(i);
            if (!Nt(a) || a < 0)
                throw Error(`Illegal attachments`);
            if (a > this.opts.maxAttachments)
                throw Error(`too many attachments`);
            r.attachments = a
        }
        if (t.charAt(n + 1) === `/`) {
            let e = n + 1;
            for (; ++n && !(t.charAt(n) === `,` || n === t.length); )
                ;
            r.nsp = t.substring(e, n)
        } else
            r.nsp = `/`;
        let i = t.charAt(n + 1);
        if (i !== `` && Number(i) == i) {
            let e = n + 1;
            for (; ++n; ) {
                let e = t.charAt(n);
                if (e == null || Number(e) != e) {
                    --n;
                    break
                }
                if (n === t.length)
                    break
            }
            r.id = Number(t.substring(e, n + 1))
        }
        if (t.charAt(++n)) {
            let i = this.tryParse(t.substr(n));
            if (e.isPayloadValid(r.type, i))
                r.data = i;
            else
                throw Error(`invalid payload`)
        }
        return r
    }
    tryParse(e) {
        try {
            return JSON.parse(e, this.opts.reviver)
        } catch {
            return !1
        }
    }
    static isPayloadValid(e, t) {
        switch (e) {
        case w.CONNECT:
            return Ft(t);
        case w.DISCONNECT:
            return t === void 0;
        case w.CONNECT_ERROR:
            return typeof t == `string` || Ft(t);
        case w.EVENT:
        case w.BINARY_EVENT:
            return Array.isArray(t) && (typeof t[0] == `number` || typeof t[0] == `string` && Ot.indexOf(t[0]) === -1);
        case w.ACK:
        case w.BINARY_ACK:
            return Array.isArray(t)
        }
    }
    destroy() {
        this.reconstructor &&= (this.reconstructor.finishedReconstruction(),
        null)
    }
}
  , jt = class {
    constructor(e) {
        this.packet = e,
        this.buffers = [],
        this.reconPack = e
    }
    takeBinaryData(e) {
        if (this.buffers.push(e),
        this.buffers.length === this.reconPack.attachments) {
            let e = Tt(this.reconPack, this.buffers);
            return this.finishedReconstruction(),
            e
        }
        return null
    }
    finishedReconstruction() {
        this.reconPack = null,
        this.buffers = []
    }
}
;
function Mt(e) {
    return typeof e == `string`
}
var Nt = Number.isInteger || function(e) {
    return typeof e == `number` && isFinite(e) && Math.floor(e) === e
}
;
function Pt(e) {
    return e === void 0 || Nt(e)
}
function Ft(e) {
    return Object.prototype.toString.call(e) === `[object Object]`
}
function It(e, t) {
    switch (e) {
    case w.CONNECT:
        return t === void 0 || Ft(t);
    case w.DISCONNECT:
        return t === void 0;
    case w.EVENT:
        return Array.isArray(t) && (typeof t[0] == `number` || typeof t[0] == `string` && Ot.indexOf(t[0]) === -1);
    case w.ACK:
        return Array.isArray(t);
    case w.CONNECT_ERROR:
        return typeof t == `string` || Ft(t);
    default:
        return !1
    }
}
function Lt(e) {
    return Mt(e.nsp) && Pt(e.id) && It(e.type, e.data)
}
function Rt(e, t, n) {
    return e.on(t, n),
    function() {
        e.off(t, n)
    }
}
var zt = Object.freeze({
    connect: 1,
    connect_error: 1,
    disconnect: 1,
    disconnecting: 1,
    newListener: 1,
    removeListener: 1
})
  , Bt = class extends Oe {
    constructor(e, t, n) {
        super(),
        this.connected = !1,
        this.recovered = !1,
        this.receiveBuffer = [],
        this.sendBuffer = [],
        this._queue = [],
        this._queueSeq = 0,
        this.ids = 0,
        this.acks = {},
        this.flags = {},
        this.io = e,
        this.nsp = t,
        n && n.auth && (this.auth = n.auth),
        this._opts = Object.assign({}, n),
        this.io._autoConnect && this.open()
    }
    get disconnected() {
        return !this.connected
    }
    subEvents() {
        if (this.subs)
            return;
        let e = this.io;
        this.subs = [Rt(e, `open`, this.onopen.bind(this)), Rt(e, `packet`, this.onpacket.bind(this)), Rt(e, `error`, this.onerror.bind(this)), Rt(e, `close`, this.onclose.bind(this))]
    }
    get active() {
        return !!this.subs
    }
    connect() {
        return this.connected ? this : (this.subEvents(),
        this.io._reconnecting || this.io.open(),
        this.io._readyState === `open` && this.onopen(),
        this)
    }
    open() {
        return this.connect()
    }
    send(...e) {
        return e.unshift(`message`),
        this.emit.apply(this, e),
        this
    }
    emit(e, ...t) {
        if (zt.hasOwnProperty(e))
            throw Error(`"` + e.toString() + `" is a reserved event name`);
        if (t.unshift(e),
        this._opts.retries && !this.flags.fromQueue && !this.flags.volatile)
            return this._addToQueue(t),
            this;
        let n = {
            type: w.EVENT,
            data: t
        };
        if (n.options = {},
        n.options.compress = this.flags.compress !== !1,
        typeof t[t.length - 1] == `function`) {
            let e = this.ids++
              , r = t.pop();
            this._registerAckCallback(e, r),
            n.id = e
        }
        let r = this.io.engine?.transport?.writable
          , i = this.connected && !this.io.engine?._hasPingExpired();
        return this.flags.volatile && !r || (i ? (this.notifyOutgoingListeners(n),
        this.packet(n)) : this.sendBuffer.push(n)),
        this.flags = {},
        this
    }
    _registerAckCallback(e, t) {
        let n = this.flags.timeout ?? this._opts.ackTimeout;
        if (n === void 0) {
            this.acks[e] = t;
            return
        }
        let r = this.io.setTimeoutFn( () => {
            delete this.acks[e];
            for (let t = 0; t < this.sendBuffer.length; t++)
                this.sendBuffer[t].id === e && this.sendBuffer.splice(t, 1);
            t.call(this, Error(`operation has timed out`))
        }
        , n)
          , i = (...e) => {
            this.io.clearTimeoutFn(r),
            t.apply(this, e)
        }
        ;
        i.withError = !0,
        this.acks[e] = i
    }
    emitWithAck(e, ...t) {
        return new Promise( (n, r) => {
            let i = (e, t) => e ? r(e) : n(t);
            i.withError = !0,
            t.push(i),
            this.emit(e, ...t)
        }
        )
    }
    _addToQueue(e) {
        let t;
        typeof e[e.length - 1] == `function` && (t = e.pop());
        let n = {
            id: this._queueSeq++,
            tryCount: 0,
            pending: !1,
            args: e,
            flags: Object.assign({
                fromQueue: !0
            }, this.flags)
        };
        e.push( (e, ...r) => (this._queue[0],
        e === null ? (this._queue.shift(),
        t && t(null, ...r)) : n.tryCount > this._opts.retries && (this._queue.shift(),
        t && t(e)),
        n.pending = !1,
        this._drainQueue())),
        this._queue.push(n),
        this._drainQueue()
    }
    _drainQueue(e=!1) {
        if (!this.connected || this._queue.length === 0)
            return;
        let t = this._queue[0];
        t.pending && !e || (t.pending = !0,
        t.tryCount++,
        this.flags = t.flags,
        this.emit.apply(this, t.args))
    }
    packet(e) {
        e.nsp = this.nsp,
        this.io._packet(e)
    }
    onopen() {
        typeof this.auth == `function` ? this.auth(e => {
            this._sendConnectPacket(e)
        }
        ) : this._sendConnectPacket(this.auth)
    }
    _sendConnectPacket(e) {
        this.packet({
            type: w.CONNECT,
            data: this._pid ? Object.assign({
                pid: this._pid,
                offset: this._lastOffset
            }, e) : e
        })
    }
    onerror(e) {
        this.connected || this.emitReserved(`connect_error`, e)
    }
    onclose(e, t) {
        this.connected = !1,
        delete this.id,
        this.emitReserved(`disconnect`, e, t),
        this._clearAcks()
    }
    _clearAcks() {
        Object.keys(this.acks).forEach(e => {
            if (!this.sendBuffer.some(t => String(t.id) === e)) {
                let t = this.acks[e];
                delete this.acks[e],
                t.withError && t.call(this, Error(`socket has been disconnected`))
            }
        }
        )
    }
    onpacket(e) {
        if (e.nsp === this.nsp)
            switch (e.type) {
            case w.CONNECT:
                e.data && e.data.sid ? this.onconnect(e.data.sid, e.data.pid) : this.emitReserved(`connect_error`, Error(`It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)`));
                break;
            case w.EVENT:
            case w.BINARY_EVENT:
                this.onevent(e);
                break;
            case w.ACK:
            case w.BINARY_ACK:
                this.onack(e);
                break;
            case w.DISCONNECT:
                this.ondisconnect();
                break;
            case w.CONNECT_ERROR:
                this.destroy();
                let t = Error(e.data.message);
                t.data = e.data.data,
                this.emitReserved(`connect_error`, t);
                break
            }
    }
    onevent(e) {
        let t = e.data || [];
        e.id != null && t.push(this.ack(e.id)),
        this.connected ? this.emitEvent(t) : this.receiveBuffer.push(Object.freeze(t))
    }
    emitEvent(e) {
        if (this._anyListeners && this._anyListeners.length) {
            let t = this._anyListeners.slice();
            for (let n of t)
                n.apply(this, e)
        }
        super.emit.apply(this, e),
        this._pid && e.length && typeof e[e.length - 1] == `string` && (this._lastOffset = e[e.length - 1])
    }
    ack(e) {
        let t = this
          , n = !1;
        return function(...r) {
            n || (n = !0,
            t.packet({
                type: w.ACK,
                id: e,
                data: r
            }))
        }
    }
    onack(e) {
        let t = this.acks[e.id];
        typeof t == `function` && (delete this.acks[e.id],
        t.withError && e.data.unshift(null),
        t.apply(this, e.data))
    }
    onconnect(e, t) {
        this.id = e,
        this.recovered = t && this._pid === t,
        this._pid = t,
        this.connected = !0,
        this.emitBuffered(),
        this._drainQueue(!0),
        this.emitReserved(`connect`)
    }
    emitBuffered() {
        this.receiveBuffer.forEach(e => this.emitEvent(e)),
        this.receiveBuffer = [],
        this.sendBuffer.forEach(e => {
            this.notifyOutgoingListeners(e),
            this.packet(e)
        }
        ),
        this.sendBuffer = []
    }
    ondisconnect() {
        this.destroy(),
        this.onclose(`io server disconnect`)
    }
    destroy() {
        this.subs &&= (this.subs.forEach(e => e()),
        void 0),
        this.io._destroy(this)
    }
    disconnect() {
        return this.connected && this.packet({
            type: w.DISCONNECT
        }),
        this.destroy(),
        this.connected && this.onclose(`io client disconnect`),
        this
    }
    close() {
        return this.disconnect()
    }
    compress(e) {
        return this.flags.compress = e,
        this
    }
    get volatile() {
        return this.flags.volatile = !0,
        this
    }
    timeout(e) {
        return this.flags.timeout = e,
        this
    }
    onAny(e) {
        return this._anyListeners = this._anyListeners || [],
        this._anyListeners.push(e),
        this
    }
    prependAny(e) {
        return this._anyListeners = this._anyListeners || [],
        this._anyListeners.unshift(e),
        this
    }
    offAny(e) {
        if (!this._anyListeners)
            return this;
        if (e) {
            let t = this._anyListeners;
            for (let n = 0; n < t.length; n++)
                if (e === t[n])
                    return t.splice(n, 1),
                    this
        } else
            this._anyListeners = [];
        return this
    }
    listenersAny() {
        return this._anyListeners || []
    }
    onAnyOutgoing(e) {
        return this._anyOutgoingListeners = this._anyOutgoingListeners || [],
        this._anyOutgoingListeners.push(e),
        this
    }
    prependAnyOutgoing(e) {
        return this._anyOutgoingListeners = this._anyOutgoingListeners || [],
        this._anyOutgoingListeners.unshift(e),
        this
    }
    offAnyOutgoing(e) {
        if (!this._anyOutgoingListeners)
            return this;
        if (e) {
            let t = this._anyOutgoingListeners;
            for (let n = 0; n < t.length; n++)
                if (e === t[n])
                    return t.splice(n, 1),
                    this
        } else
            this._anyOutgoingListeners = [];
        return this
    }
    listenersAnyOutgoing() {
        return this._anyOutgoingListeners || []
    }
    notifyOutgoingListeners(e) {
        if (this._anyOutgoingListeners && this._anyOutgoingListeners.length) {
            let t = this._anyOutgoingListeners.slice();
            for (let n of t)
                n.apply(this, e.data)
        }
    }
}
;
function Vt(e) {
    e ||= {},
    this.ms = e.min || 100,
    this.max = e.max || 1e4,
    this.factor = e.factor || 2,
    this.jitter = e.jitter > 0 && e.jitter <= 1 ? e.jitter : 0,
    this.attempts = 0
}
Vt.prototype.duration = function() {
    var e = this.ms * this.factor ** +this.attempts++;
    if (this.jitter) {
        var t = Math.random()
          , n = Math.floor(t * this.jitter * e);
        e = Math.floor(t * 10) & 1 ? e + n : e - n
    }
    return Math.min(e, this.max) | 0
}
,
Vt.prototype.reset = function() {
    this.attempts = 0
}
,
Vt.prototype.setMin = function(e) {
    this.ms = e
}
,
Vt.prototype.setMax = function(e) {
    this.max = e
}
,
Vt.prototype.setJitter = function(e) {
    this.jitter = e
}
;
var Ht = class extends Oe {
    constructor(e, t) {
        super(),
        this.nsps = {},
        this.subs = [],
        e && typeof e == `object` && (t = e,
        e = void 0),
        t ||= {},
        t.path = t.path || `/socket.io`,
        this.opts = t,
        Ie(this, t),
        this.reconnection(t.reconnection !== !1),
        this.reconnectionAttempts(t.reconnectionAttempts || 1 / 0),
        this.reconnectionDelay(t.reconnectionDelay || 1e3),
        this.reconnectionDelayMax(t.reconnectionDelayMax || 5e3),
        this.randomizationFactor(t.randomizationFactor ?? .5),
        this.backoff = new Vt({
            min: this.reconnectionDelay(),
            max: this.reconnectionDelayMax(),
            jitter: this.randomizationFactor()
        }),
        this.timeout(t.timeout == null ? 2e4 : t.timeout),
        this._readyState = `closed`,
        this.uri = e;
        let n = t.parser || Dt;
        this.encoder = new n.Encoder,
        this.decoder = new n.Decoder,
        this._autoConnect = t.autoConnect !== !1,
        this._autoConnect && this.open()
    }
    reconnection(e) {
        return arguments.length ? (this._reconnection = !!e,
        e || (this.skipReconnect = !0),
        this) : this._reconnection
    }
    reconnectionAttempts(e) {
        return e === void 0 ? this._reconnectionAttempts : (this._reconnectionAttempts = e,
        this)
    }
    reconnectionDelay(e) {
        var t;
        return e === void 0 ? this._reconnectionDelay : (this._reconnectionDelay = e,
        (t = this.backoff) == null || t.setMin(e),
        this)
    }
    randomizationFactor(e) {
        var t;
        return e === void 0 ? this._randomizationFactor : (this._randomizationFactor = e,
        (t = this.backoff) == null || t.setJitter(e),
        this)
    }
    reconnectionDelayMax(e) {
        var t;
        return e === void 0 ? this._reconnectionDelayMax : (this._reconnectionDelayMax = e,
        (t = this.backoff) == null || t.setMax(e),
        this)
    }
    timeout(e) {
        return arguments.length ? (this._timeout = e,
        this) : this._timeout
    }
    maybeReconnectOnOpen() {
        !this._reconnecting && this._reconnection && this.backoff.attempts === 0 && this.reconnect()
    }
    open(e) {
        if (~this._readyState.indexOf(`open`))
            return this;
        this.engine = new mt(this.uri,this.opts);
        let t = this.engine
          , n = this;
        this._readyState = `opening`,
        this.skipReconnect = !1;
        let r = Rt(t, `open`, function() {
            n.onopen(),
            e && e()
        })
          , i = t => {
            this.cleanup(),
            this._readyState = `closed`,
            this.emitReserved(`error`, t),
            e ? e(t) : this.maybeReconnectOnOpen()
        }
          , a = Rt(t, `error`, i);
        if (!1 !== this._timeout) {
            let e = this._timeout
              , n = this.setTimeoutFn( () => {
                r(),
                i(Error(`timeout`)),
                t.close()
            }
            , e);
            this.opts.autoUnref && n.unref(),
            this.subs.push( () => {
                this.clearTimeoutFn(n)
            }
            )
        }
        return this.subs.push(r),
        this.subs.push(a),
        this
    }
    connect(e) {
        return this.open(e)
    }
    onopen() {
        this.cleanup(),
        this._readyState = `open`,
        this.emitReserved(`open`);
        let e = this.engine;
        this.subs.push(Rt(e, `ping`, this.onping.bind(this)), Rt(e, `data`, this.ondata.bind(this)), Rt(e, `error`, this.onerror.bind(this)), Rt(e, `close`, this.onclose.bind(this)), Rt(this.decoder, `decoded`, this.ondecoded.bind(this)))
    }
    onping() {
        this.emitReserved(`ping`)
    }
    ondata(e) {
        try {
            this.decoder.add(e)
        } catch (e) {
            this.onclose(`parse error`, e)
        }
    }
    ondecoded(e) {
        Ae( () => {
            this.emitReserved(`packet`, e)
        }
        , this.setTimeoutFn)
    }
    onerror(e) {
        this.emitReserved(`error`, e)
    }
    socket(e, t) {
        let n = this.nsps[e];
        return n ? this._autoConnect && !n.active && n.connect() : (n = new Bt(this,e,t),
        this.nsps[e] = n),
        n
    }
    _destroy(e) {
        let t = Object.keys(this.nsps);
        for (let e of t)
            if (this.nsps[e].active)
                return;
        this._close()
    }
    _packet(e) {
        let t = this.encoder.encode(e);
        for (let n = 0; n < t.length; n++)
            this.engine.write(t[n], e.options)
    }
    cleanup() {
        this.subs.forEach(e => e()),
        this.subs.length = 0,
        this.decoder.destroy()
    }
    _close() {
        this.skipReconnect = !0,
        this._reconnecting = !1,
        this.onclose(`forced close`)
    }
    disconnect() {
        return this._close()
    }
    onclose(e, t) {
        var n;
        this.cleanup(),
        (n = this.engine) == null || n.close(),
        this.backoff.reset(),
        this._readyState = `closed`,
        this.emitReserved(`close`, e, t),
        this._reconnection && !this.skipReconnect && this.reconnect()
    }
    reconnect() {
        if (this._reconnecting || this.skipReconnect)
            return this;
        let e = this;
        if (this.backoff.attempts >= this._reconnectionAttempts)
            this.backoff.reset(),
            this.emitReserved(`reconnect_failed`),
            this._reconnecting = !1;
        else {
            let t = this.backoff.duration();
            this._reconnecting = !0;
            let n = this.setTimeoutFn( () => {
                e.skipReconnect || (this.emitReserved(`reconnect_attempt`, e.backoff.attempts),
                !e.skipReconnect && e.open(t => {
                    t ? (e._reconnecting = !1,
                    e.reconnect(),
                    this.emitReserved(`reconnect_error`, t)) : e.onreconnect()
                }
                ))
            }
            , t);
            this.opts.autoUnref && n.unref(),
            this.subs.push( () => {
                this.clearTimeoutFn(n)
            }
            )
        }
    }
    onreconnect() {
        let e = this.backoff.attempts;
        this._reconnecting = !1,
        this.backoff.reset(),
        this.emitReserved(`reconnect`, e)
    }
}
  , Ut = {};
function Wt(e, t) {
    typeof e == `object` && (t = e,
    e = void 0),
    t ||= {};
    let n = ht(e, t.path || `/socket.io`), r = n.source, i = n.id, a = n.path, o = Ut[i] && a in Ut[i].nsps, s = t.forceNew || t[`force new connection`] || !1 === t.multiplex || o, c;
    return s ? c = new Ht(r,t) : (Ut[i] || (Ut[i] = new Ht(r,t)),
    c = Ut[i]),
    n.query && !t.query && (t.query = n.queryKey),
    c.socket(n.path, t)
}
Object.assign(Wt, {
    Manager: Ht,
    Socket: Bt,
    io: Wt,
    connect: Wt
});
var T;
if (typeof window > `u`) {
    var Gt = {
        hostname: ``
    };
    T = {
        crypto: {
            randomUUID: function() {
                throw Error(`unsupported`)
            }
        },
        navigator: {
            userAgent: ``,
            onLine: !0
        },
        document: {
            createElement: function() {
                return {}
            },
            location: Gt,
            referrer: ``
        },
        screen: {
            width: 0,
            height: 0
        },
        location: Gt,
        addEventListener: function() {},
        removeEventListener: function() {},
        dispatchEvent: function() {},
        CustomEvent: function() {}
    }
} else
    T = window;
var Kt = {
    DEBUG: !1,
    LIB_VERSION: `2.76.0`
}
  , qt = `__mp_targeting`
  , Jt = `__mp_recorder`
  , Yt = `__MP_RECORDER_FILENAME__`
  , Xt = `__MP_TARGETING_FILENAME__`;
function Zt(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var n = 0, r = Array(t); n < t; n++)
        r[n] = e[n];
    return r
}
function Qt(e, t, n, r, i, a, o) {
    try {
        var s = e[a](o)
          , c = s.value
    } catch (e) {
        n(e);
        return
    }
    s.done ? t(c) : Promise.resolve(c).then(r, i)
}
function $t(e) {
    return function() {
        var t = this
          , n = arguments;
        return new Promise(function(r, i) {
            var a = e.apply(t, n);
            function o(e) {
                Qt(a, r, i, o, s, `next`, e)
            }
            function s(e) {
                Qt(a, r, i, o, s, `throw`, e)
            }
            o(void 0)
        }
        )
    }
}
function en(e, t, n) {
    return en = un() ? Reflect.construct : function(e, t, n) {
        var r = [null];
        r.push.apply(r, t);
        var i = new (Function.bind.apply(e, r));
        return n && sn(i, n.prototype),
        i
    }
    ,
    en.apply(null, arguments)
}
function tn(e, t) {
    for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1,
        r.configurable = !0,
        `value`in r && (r.writable = !0),
        Object.defineProperty(e, r.key, r)
    }
}
function E(e, t, n) {
    return t && tn(e.prototype, t),
    e
}
function D() {
    return D = Object.assign || function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    D.apply(this, arguments)
}
function nn(e) {
    return nn = Object.setPrototypeOf ? Object.getPrototypeOf : function(e) {
        return e.__proto__ || Object.getPrototypeOf(e)
    }
    ,
    nn(e)
}
function rn(e, t) {
    if (typeof t != `function` && t !== null)
        throw TypeError(`Super expression must either be null or a function`);
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }),
    t && sn(e, t)
}
function O(e, t) {
    return t != null && typeof Symbol < `u` && t[Symbol.hasInstance] ? !!t[Symbol.hasInstance](e) : e instanceof t
}
function an(e) {
    return Function.toString.call(e).indexOf(`[native code]`) !== -1
}
function on(e, t) {
    if (e == null)
        return {};
    var n = {}, r = Object.keys(e), i, a;
    for (a = 0; a < r.length; a++)
        i = r[a],
        !(t.indexOf(i) >= 0) && (n[i] = e[i]);
    return n
}
function sn(e, t) {
    return sn = Object.setPrototypeOf || function(e, t) {
        return e.__proto__ = t,
        e
    }
    ,
    sn(e, t)
}
function k(e) {
    "@swc/helpers - typeof";
    return e && typeof Symbol < `u` && e.constructor === Symbol ? `symbol` : typeof e
}
function cn(e, t) {
    if (e) {
        if (typeof e == `string`)
            return Zt(e, t);
        var n = Object.prototype.toString.call(e).slice(8, -1);
        if (n === `Object` && e.constructor && (n = e.constructor.name),
        n === `Map` || n === `Set`)
            return Array.from(n);
        if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))
            return Zt(e, t)
    }
}
function ln(e) {
    var t = typeof Map == `function` ? new Map : void 0;
    return ln = function(e) {
        if (e === null || !an(e))
            return e;
        if (typeof e != `function`)
            throw TypeError(`Super expression must either be null or a function`);
        if (t !== void 0) {
            if (t.has(e))
                return t.get(e);
            t.set(e, n)
        }
        function n() {
            return en(e, arguments, nn(this).constructor)
        }
        return n.prototype = Object.create(e.prototype, {
            constructor: {
                value: n,
                enumerable: !1,
                writable: !0,
                configurable: !0
            }
        }),
        sn(n, e)
    }
    ,
    ln(e)
}
function un() {
    try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
    } catch {}
    return (un = function() {
        return !!e
    }
    )()
}
function A(e, t) {
    var n = typeof Symbol < `u` && e[Symbol.iterator] || e[`@@iterator`];
    if (n)
        return (n = n.call(e)).next.bind(n);
    if (Array.isArray(e) || (n = cn(e)) || t) {
        n && (e = n);
        var r = 0;
        return function() {
            return r >= e.length ? {
                done: !0
            } : {
                done: !1,
                value: e[r++]
            }
        }
    }
    throw TypeError(`Invalid attempt to iterate non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}
function dn(e, t) {
    var n, r, i, a, o = {
        label: 0,
        sent: function() {
            if (i[0] & 1)
                throw i[1];
            return i[1]
        },
        trys: [],
        ops: []
    };
    return a = {
        next: s(0),
        throw: s(1),
        return: s(2)
    },
    typeof Symbol == `function` && (a[Symbol.iterator] = function() {
        return this
    }
    ),
    a;
    function s(e) {
        return function(t) {
            return c([e, t])
        }
    }
    function c(a) {
        if (n)
            throw TypeError(`Generator is already executing.`);
        for (; o; )
            try {
                if (n = 1,
                r && (i = a[0] & 2 ? r.return : a[0] ? r.throw || ((i = r.return) && i.call(r),
                0) : r.next) && !(i = i.call(r, a[1])).done)
                    return i;
                switch (r = 0,
                i && (a = [a[0] & 2, i.value]),
                a[0]) {
                case 0:
                case 1:
                    i = a;
                    break;
                case 4:
                    return o.label++,
                    {
                        value: a[1],
                        done: !1
                    };
                case 5:
                    o.label++,
                    r = a[1],
                    a = [0];
                    continue;
                case 7:
                    a = o.ops.pop(),
                    o.trys.pop();
                    continue;
                default:
                    if ((i = o.trys,
                    !(i = i.length > 0 && i[i.length - 1])) && (a[0] === 6 || a[0] === 2)) {
                        o = 0;
                        continue
                    }
                    if (a[0] === 3 && (!i || a[1] > i[0] && a[1] < i[3])) {
                        o.label = a[1];
                        break
                    }
                    if (a[0] === 6 && o.label < i[1]) {
                        o.label = i[1],
                        i = a;
                        break
                    }
                    if (i && o.label < i[2]) {
                        o.label = i[2],
                        o.ops.push(a);
                        break
                    }
                    i[2] && o.ops.pop(),
                    o.trys.pop();
                    continue
                }
                a = t.call(e, o)
            } catch (e) {
                a = [6, e],
                r = 0
            } finally {
                n = i = 0
            }
        if (a[0] & 5)
            throw a[1];
        return {
            value: a[0] ? a[1] : void 0,
            done: !0
        }
    }
}
function fn(e) {
    var t = typeof Symbol == `function` && Symbol.iterator
      , n = t && e[t]
      , r = 0;
    if (n)
        return n.call(e);
    if (e && typeof e.length == `number`)
        return {
            next: function() {
                return e && r >= e.length && (e = void 0),
                {
                    value: e && e[r++],
                    done: !e
                }
            }
        };
    throw TypeError(t ? `Object is not iterable.` : `Symbol.iterator is not defined.`)
}
var pn = Object.defineProperty
  , mn = function(e, t, n) {
    return t in e ? pn(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
    }) : e[t] = n
}
  , j = function(e, t, n) {
    return mn(e, (t === void 0 ? `undefined` : k(t)) === `symbol` ? t : t + ``, n)
}
  , hn = Object.defineProperty
  , gn = function(e, t, n) {
    return t in e ? hn(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
    }) : e[t] = n
}
  , _n = function(e, t, n) {
    return gn(e, (t === void 0 ? `undefined` : k(t)) === `symbol` ? t : t + ``, n)
}
  , vn = (function(e) {
    return e[e.Document = 0] = `Document`,
    e[e.DocumentType = 1] = `DocumentType`,
    e[e.Element = 2] = `Element`,
    e[e.Text = 3] = `Text`,
    e[e.CDATA = 4] = `CDATA`,
    e[e.Comment = 5] = `Comment`,
    e
}
)(vn || {})
  , yn = {
    Node: [`childNodes`, `parentNode`, `parentElement`, `textContent`],
    ShadowRoot: [`host`, `styleSheets`],
    Element: [`shadowRoot`, `querySelector`, `querySelectorAll`],
    MutationObserver: []
}
  , bn = {
    Node: [`contains`, `getRootNode`],
    ShadowRoot: [`getSelection`],
    Element: [],
    MutationObserver: [`constructor`]
}
  , xn = {}
  , Sn = function() {
    return !!globalThis.Zone
};
function Cn(e) {
    if (xn[e])
        return xn[e];
    var t = globalThis[e]
      , n = t.prototype
      , r = e in yn ? yn[e] : void 0
      , i = !!(r && r.every(function(e) {
        return !!(Object.getOwnPropertyDescriptor(n, e)?.get)?.toString().includes(`[native code]`)
    }))
      , a = e in bn ? bn[e] : void 0
      , o = !!(a && a.every(function(e) {
        return typeof n[e] == `function` && n[e]?.toString().includes(`[native code]`)
    }));
    if (i && o && !Sn())
        return xn[e] = t.prototype,
        t.prototype;
    try {
        var s = document.createElement(`iframe`);
        document.body.appendChild(s);
        var c = s.contentWindow;
        if (!c)
            return t.prototype;
        var l = c[e].prototype;
        return document.body.removeChild(s),
        l ? xn[e] = l : n
    } catch {
        return n
    }
}
var wn = {};
function Tn(e, t, n) {
    var r = e + `.` + String(n);
    if (wn[r])
        return wn[r].call(t);
    var i = Cn(e)
      , a = Object.getOwnPropertyDescriptor(i, n)?.get;
    return a ? (wn[r] = a,
    a.call(t)) : t[n]
}
var En = {};
function Dn(e, t, n) {
    var r = e + `.` + String(n);
    if (En[r])
        return En[r].bind(t);
    var i = Cn(e)[n];
    return typeof i == `function` ? (En[r] = i,
    i.bind(t)) : t[n]
}
function On(e) {
    return Tn(`Node`, e, `childNodes`)
}
function kn(e) {
    return Tn(`Node`, e, `parentNode`)
}
function An(e) {
    return Tn(`Node`, e, `parentElement`)
}
function jn(e) {
    return Tn(`Node`, e, `textContent`)
}
function Mn(e, t) {
    return Dn(`Node`, e, `contains`)(t)
}
function Nn(e) {
    return Dn(`Node`, e, `getRootNode`)()
}
function Pn(e) {
    return !e || !(`host`in e) ? null : Tn(`ShadowRoot`, e, `host`)
}
function Fn(e) {
    return e.styleSheets
}
function In(e) {
    return !e || !(`shadowRoot`in e) ? null : Tn(`Element`, e, `shadowRoot`)
}
function Ln(e, t) {
    return Tn(`Element`, e, `querySelector`)(t)
}
function Rn(e, t) {
    return Tn(`Element`, e, `querySelectorAll`)(t)
}
function zn() {
    return Cn(`MutationObserver`).constructor
}
function Bn(e, t, n) {
    try {
        if (!(t in e))
            return function() {}
            ;
        var r = e[t]
          , i = n(r);
        return typeof i == `function` && (i.prototype = i.prototype || {},
        Object.defineProperties(i, {
            __rrweb_original__: {
                enumerable: !1,
                value: r
            }
        })),
        e[t] = i,
        function() {
            e[t] = r
        }
    } catch {
        return function() {}
    }
}
var Vn = {
    childNodes: On,
    parentNode: kn,
    parentElement: An,
    textContent: jn,
    contains: Mn,
    getRootNode: Nn,
    host: Pn,
    styleSheets: Fn,
    shadowRoot: In,
    querySelector: Ln,
    querySelectorAll: Rn,
    mutationObserver: zn,
    patch: Bn
};
function Hn(e) {
    return e.nodeType === e.ELEMENT_NODE
}
function Un(e) {
    var t = e && `host`in e && `mode`in e && Vn.host(e) || null;
    return !!(t && `shadowRoot`in t && Vn.shadowRoot(t) === e)
}
function Wn(e) {
    return Object.prototype.toString.call(e) === `[object ShadowRoot]`
}
function Gn(e) {
    return e.includes(` background-clip: text;`) && !e.includes(` -webkit-background-clip: text;`) && (e = e.replace(/\sbackground-clip:\s*text;/g, ` -webkit-background-clip: text; background-clip: text;`)),
    e
}
function Kn(e) {
    var t = e.cssText;
    if (t.split(`"`).length < 3)
        return t;
    var n = [`@import`, `url(` + JSON.stringify(e.href) + `)`];
    return e.layerName === `` ? n.push(`layer`) : e.layerName && n.push(`layer(` + e.layerName + `)`),
    e.supportsText && n.push(`supports(` + e.supportsText + `)`),
    e.media.length && n.push(e.media.mediaText),
    n.join(` `) + `;`
}
function qn(e) {
    try {
        var t = e.rules || e.cssRules;
        if (!t)
            return null;
        var n = e.href;
        return !n && e.ownerNode && e.ownerNode.ownerDocument && (n = e.ownerNode.ownerDocument.location.href),
        Gn(Array.from(t, function(e) {
            return Jn(e, n)
        }).join(``))
    } catch {
        return null
    }
}
function Jn(e, t) {
    if (Xn(e)) {
        var n;
        try {
            n = qn(e.styleSheet) || Kn(e)
        } catch {
            n = e.cssText
        }
        return e.styleSheet.href ? dr(n, e.styleSheet.href) : n
    } else {
        var r = e.cssText;
        return Zn(e) && e.selectorText.includes(`:`) && (r = Yn(r)),
        t ? dr(r, t) : r
    }
}
function Yn(e) {
    return e.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, `$1\\$2`)
}
function Xn(e) {
    return `styleSheet`in e
}
function Zn(e) {
    return `selectorText`in e
}
var Qn = (function() {
    function e() {
        _n(this, `idNodeMap`, new Map),
        _n(this, `nodeMetaMap`, new WeakMap)
    }
    var t = e.prototype;
    return t.getId = function(e) {
        return e ? this.getMeta(e)?.id ?? -1 : -1
    }
    ,
    t.getNode = function(e) {
        return this.idNodeMap.get(e) || null
    }
    ,
    t.getIds = function() {
        return Array.from(this.idNodeMap.keys())
    }
    ,
    t.getMeta = function(e) {
        return this.nodeMetaMap.get(e) || null
    }
    ,
    t.removeNodeFromMap = function(e, t) {
        var n = this;
        t === void 0 && (t = !1);
        var r = this.getId(e);
        this.idNodeMap.delete(r),
        t && this.nodeMetaMap.delete(e),
        e.childNodes && e.childNodes.forEach(function(e) {
            return n.removeNodeFromMap(e, t)
        })
    }
    ,
    t.has = function(e) {
        return this.idNodeMap.has(e)
    }
    ,
    t.hasNode = function(e) {
        return this.nodeMetaMap.has(e)
    }
    ,
    t.add = function(e, t) {
        var n = t.id;
        this.idNodeMap.set(n, e),
        this.nodeMetaMap.set(e, t)
    }
    ,
    t.replace = function(e, t) {
        var n = this.getNode(e);
        if (n) {
            var r = this.nodeMetaMap.get(n);
            r && this.nodeMetaMap.set(t, r)
        }
        this.idNodeMap.set(e, t)
    }
    ,
    t.reset = function() {
        this.idNodeMap = new Map,
        this.nodeMetaMap = new WeakMap
    }
    ,
    e
}
)();
function $n() {
    return new Qn
}
function er(e) {
    var t = e.element
      , n = e.maskInputOptions
      , r = e.tagName
      , i = e.type
      , a = e.value
      , o = e.maskInputFn
      , s = a || ``
      , c = i && tr(i);
    return (n[r.toLowerCase()] || c && n[c]) && (s = o ? o(s, t) : `*`.repeat(s.length)),
    s
}
function tr(e) {
    return e.toLowerCase()
}
var nr = `__rrweb_original__`;
function rr(e) {
    var t = e.getContext(`2d`);
    if (!t)
        return !0;
    for (var n = 50, r = 0; r < e.width; r += n)
        for (var i = 0; i < e.height; i += n) {
            var a = t.getImageData
              , o = nr in a ? a[nr] : a;
            if (new Uint32Array(o.call(t, r, i, Math.min(n, e.width - r), Math.min(n, e.height - i)).data.buffer).some(function(e) {
                return e !== 0
            }))
                return !1
        }
    return !0
}
function ir(e) {
    var t = e.type;
    return e.hasAttribute(`data-rr-is-password`) ? `password` : t ? tr(t) : null
}
function ar(e, t) {
    var n;
    try {
        n = new URL(e,t ?? window.location.href)
    } catch {
        return null
    }
    return n.pathname.match(/\.([0-9a-z]+)(?:$)/i)?.[1] ?? null
}
function or(e) {
    var t = ``;
    return t = e.indexOf(`//`) > -1 ? e.split(`/`).slice(0, 3).join(`/`) : e.split(`/`)[0],
    t = t.split(`?`)[0],
    t
}
var sr = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm
  , cr = /^(?:[a-z+]+:)?\/\//i
  , lr = /^www\..*/i
  , ur = /^(data:)([^,]*),(.*)/i;
function dr(e, t) {
    return (e || ``).replace(sr, function(e, n, r, i, a, o) {
        var s = r || a || o
          , c = n || i || ``;
        if (!s)
            return e;
        if (cr.test(s) || lr.test(s) || ur.test(s))
            return `url(` + c + s + c + `)`;
        if (s[0] === `/`)
            return `url(` + c + (or(t) + s) + c + `)`;
        var l = t.split(`/`)
          , u = s.split(`/`);
        l.pop();
        for (var d = A(u), f; !(f = d()).done; ) {
            var p = f.value;
            p !== `.` && (p === `..` ? l.pop() : l.push(p))
        }
        return `url(` + c + l.join(`/`) + c + `)`
    })
}
function fr(e, t) {
    return t === void 0 && (t = !1),
    t ? e.replace(/(\/\*[^*]*\*\/)|[\s;]/g, ``) : e.replace(/(\/\*[^*]*\*\/)|[\s;]/g, ``).replace(/0px/g, `0`)
}
function pr(e, t, n) {
    n === void 0 && (n = !1);
    var r = Array.from(t.childNodes)
      , i = []
      , a = 0;
    if (r.length > 1 && e && typeof e == `string`) {
        for (var o = fr(e, n), s = o.length / e.length, c = 1; c < r.length; c++)
            if (r[c].textContent && typeof r[c].textContent == `string`) {
                for (var l = fr(r[c].textContent, n), u = 100, d = 3; d < l.length && (l[d].match(/[a-zA-Z0-9]/) || l.indexOf(l.substring(0, d), 1) !== -1); d++)
                    ;
                for (; d < l.length; d++) {
                    var f = l.substring(0, d)
                      , p = o.split(f)
                      , m = -1;
                    if (p.length === 2)
                        m = p[0].length;
                    else if (p.length > 2 && p[0] === `` && r[c - 1].textContent !== ``)
                        m = o.indexOf(f, 1);
                    else if (p.length === 1) {
                        if (f = f.substring(0, f.length - 1),
                        p = o.split(f),
                        p.length <= 1)
                            return i.push(e),
                            i;
                        d = u + 1
                    } else
                        d === l.length - 1 && (m = o.indexOf(f));
                    if (p.length >= 2 && d > u) {
                        var h = r[c - 1].textContent;
                        if (h && typeof h == `string`) {
                            var g = fr(h).length;
                            m = o.indexOf(f, g)
                        }
                        m === -1 && (m = p[0].length)
                    }
                    if (m !== -1) {
                        for (var _ = Math.floor(m / s); _ > 0 && _ < e.length; ) {
                            if (a += 1,
                            a > 50 * r.length)
                                return i.push(e),
                                i;
                            var v = fr(e.substring(0, _), n);
                            if (v.length === m) {
                                i.push(e.substring(0, _)),
                                e = e.substring(_),
                                o = o.substring(m);
                                break
                            } else
                                v.length < m ? _ += Math.max(1, Math.floor((m - v.length) / s)) : _ -= Math.max(1, Math.floor((v.length - m) * s))
                        }
                        break
                    }
                }
            }
    }
    return i.push(e),
    i
}
function mr(e, t) {
    return pr(e, t).join(`/* rr_split */`)
}
var hr = 1
  , gr = RegExp(`[^a-z0-9-_:]`)
  , _r = -2;
function vr() {
    return hr++
}
function yr(e) {
    if (O(e, HTMLFormElement))
        return `form`;
    var t = tr(e.tagName);
    return gr.test(t) ? `div` : t
}
var br, xr, Sr = /^[^ \t\n\r\u000c]+/, Cr = /^[, \t\n\r\u000c]+/;
function wr(e, t) {
    if (t.trim() === ``)
        return t;
    var n = 0;
    function r(e) {
        var r, i = e.exec(t.substring(n));
        return i ? (r = i[0],
        n += r.length,
        r) : ``
    }
    for (var i = []; r(Cr),
    !(n >= t.length); ) {
        var a = r(Sr);
        if (a.slice(-1) === `,`)
            a = Er(e, a.substring(0, a.length - 1)),
            i.push(a);
        else {
            var o = ``;
            a = Er(e, a);
            for (var s = !1; ; ) {
                var c = t.charAt(n);
                if (c === ``) {
                    i.push((a + o).trim());
                    break
                } else if (s)
                    c === `)` && (s = !1);
                else if (c === `,`) {
                    n += 1,
                    i.push((a + o).trim());
                    break
                } else
                    c === `(` && (s = !0);
                o += c,
                n += 1
            }
        }
    }
    return i.join(`, `)
}
var Tr = new WeakMap;
function Er(e, t) {
    return !t || t.trim() === `` ? t : Or(e, t)
}
function Dr(e) {
    return !!(e.tagName === `svg` || e.ownerSVGElement)
}
function Or(e, t) {
    var n = Tr.get(e);
    if (n || (n = e.createElement(`a`),
    Tr.set(e, n)),
    !t)
        t = ``;
    else if (t.startsWith(`blob:`) || t.startsWith(`data:`))
        return t;
    return n.setAttribute(`href`, t),
    n.href
}
function kr(e, t, n, r) {
    return r && (n === `src` || n === `href` && !(t === `use` && r[0] === `#`) || n === `xlink:href` && r[0] !== `#` || n === `background` && (t === `table` || t === `td` || t === `th`) ? Er(e, r) : n === `srcset` ? wr(e, r) : n === `style` ? dr(r, Or(e)) : t === `object` && n === `data` ? Er(e, r) : r)
}
function Ar(e, t, n) {
    return (e === `video` || e === `audio`) && t === `autoplay`
}
function jr(e, t, n) {
    try {
        if (typeof t == `string`) {
            if (e.classList.contains(t))
                return !0
        } else
            for (var r = e.classList.length; r--; ) {
                var i = e.classList[r];
                if (t.test(i))
                    return !0
            }
        if (n)
            return e.matches(n)
    } catch {}
    return !1
}
function Mr(e, t, n) {
    if (!e)
        return !1;
    if (e.nodeType !== e.ELEMENT_NODE)
        return n ? Mr(Vn.parentNode(e), t, n) : !1;
    for (var r = e.classList.length; r--; ) {
        var i = e.classList[r];
        if (t.test(i))
            return !0
    }
    return n ? Mr(Vn.parentNode(e), t, n) : !1
}
function Nr(e, t, n, r) {
    var i;
    if (Hn(e)) {
        if (i = e,
        !Vn.childNodes(i).length)
            return !1
    } else if (Vn.parentElement(e) === null)
        return !1;
    else
        i = Vn.parentElement(e);
    try {
        if (typeof t == `string`) {
            if (r) {
                if (i.closest(`.` + t))
                    return !0
            } else if (i.classList.contains(t))
                return !0
        } else if (Mr(i, t, r))
            return !0;
        if (n) {
            if (r) {
                if (i.closest(n))
                    return !0
            } else if (i.matches(n))
                return !0
        }
    } catch {}
    return !1
}
function Pr(e, t, n) {
    var r = e.contentWindow;
    if (r) {
        var i = !1, a;
        try {
            a = r.document.readyState
        } catch {
            return
        }
        if (a !== `complete`) {
            var o = setTimeout(function() {
                i ||= (t(),
                !0)
            }, n);
            e.addEventListener(`load`, function() {
                clearTimeout(o),
                i = !0,
                t()
            });
            return
        }
        var s = `about:blank`;
        if (r.location.href !== s || e.src === s || e.src === ``)
            return setTimeout(t, 0),
            e.addEventListener(`load`, t);
        e.addEventListener(`load`, t)
    }
}
function Fr(e, t, n) {
    var r = !1, i;
    try {
        i = e.sheet
    } catch {
        return
    }
    if (!i) {
        var a = setTimeout(function() {
            r ||= (t(),
            !0)
        }, n);
        e.addEventListener(`load`, function() {
            clearTimeout(a),
            r = !0,
            t()
        })
    }
}
function Ir(e, t) {
    var n = t.doc
      , r = t.mirror
      , i = t.blockClass
      , a = t.blockSelector
      , o = t.needsMask
      , s = t.inlineStylesheet
      , c = t.maskInputOptions
      , l = c === void 0 ? {} : c
      , u = t.maskTextFn
      , d = t.maskInputFn
      , f = t.dataURLOptions
      , p = f === void 0 ? {} : f
      , m = t.inlineImages
      , h = t.recordCanvas
      , g = t.keepIframeSrcFn
      , _ = t.newlyAddedElement
      , v = _ === void 0 ? !1 : _
      , y = t.cssCaptured
      , b = y === void 0 ? !1 : y
      , x = Lr(n, r);
    switch (e.nodeType) {
    case e.DOCUMENT_NODE:
        return e.compatMode === `CSS1Compat` ? {
            type: vn.Document,
            childNodes: []
        } : {
            type: vn.Document,
            childNodes: [],
            compatMode: e.compatMode
        };
    case e.DOCUMENT_TYPE_NODE:
        return {
            type: vn.DocumentType,
            name: e.name,
            publicId: e.publicId,
            systemId: e.systemId,
            rootId: x
        };
    case e.ELEMENT_NODE:
        return zr(e, {
            doc: n,
            blockClass: i,
            blockSelector: a,
            inlineStylesheet: s,
            maskInputOptions: l,
            maskInputFn: d,
            dataURLOptions: p,
            inlineImages: m,
            recordCanvas: h,
            keepIframeSrcFn: g,
            newlyAddedElement: v,
            rootId: x
        });
    case e.TEXT_NODE:
        return Rr(e, {
            doc: n,
            needsMask: o,
            maskTextFn: u,
            rootId: x,
            cssCaptured: b
        });
    case e.CDATA_SECTION_NODE:
        return {
            type: vn.CDATA,
            textContent: ``,
            rootId: x
        };
    case e.COMMENT_NODE:
        return {
            type: vn.Comment,
            textContent: Vn.textContent(e) || ``,
            rootId: x
        };
    default:
        return !1
    }
}
function Lr(e, t) {
    if (t.hasNode(e)) {
        var n = t.getId(e);
        return n === 1 ? void 0 : n
    }
}
function Rr(e, t) {
    var n = t.needsMask
      , r = t.maskTextFn
      , i = t.rootId
      , a = t.cssCaptured
      , o = Vn.parentNode(e)
      , s = o && o.tagName
      , c = ``
      , l = s === `STYLE` ? !0 : void 0
      , u = s === `SCRIPT` ? !0 : void 0;
    return u ? c = `SCRIPT_PLACEHOLDER` : a || (c = Vn.textContent(e),
    l && c && (c = dr(c, Or(t.doc)))),
    !l && !u && c && n && (c = r ? r(c, Vn.parentElement(e)) : c.replace(/[\S]/g, `*`)),
    {
        type: vn.Text,
        textContent: c || ``,
        rootId: i
    }
}
function zr(e, t) {
    for (var n = t.doc, r = t.blockClass, i = t.blockSelector, a = t.inlineStylesheet, o = t.maskInputOptions, s = o === void 0 ? {} : o, c = t.maskInputFn, l = t.dataURLOptions, u = l === void 0 ? {} : l, d = t.inlineImages, f = t.recordCanvas, p = t.keepIframeSrcFn, m = t.newlyAddedElement, h = m === void 0 ? !1 : m, g = t.rootId, _ = jr(e, r, i), v = yr(e), y = {}, b = e.attributes.length, x = 0; x < b; x++) {
        var S = e.attributes[x];
        Ar(v, S.name, S.value) || (y[S.name] = kr(n, v, tr(S.name), S.value))
    }
    if (v === `link` && a) {
        var ee = Array.from(n.styleSheets).find(function(t) {
            return t.href === e.href
        })
          , te = null;
        ee && (te = qn(ee)),
        te && (delete y.rel,
        delete y.href,
        y._cssText = te)
    }
    if (v === `style` && e.sheet) {
        var ne = qn(e.sheet);
        ne && (e.childNodes.length > 1 && (ne = mr(ne, e)),
        y._cssText = ne)
    }
    if (v === `input` || v === `textarea` || v === `select`) {
        var re = e.value
          , ie = e.checked;
        y.type !== `radio` && y.type !== `checkbox` && y.type !== `submit` && y.type !== `button` && re ? y.value = er({
            element: e,
            type: ir(e),
            tagName: v,
            value: re,
            maskInputOptions: s,
            maskInputFn: c
        }) : ie && (y.checked = ie)
    }
    if (v === `option` && (e.selected && !s.select ? y.selected = !0 : delete y.selected),
    v === `dialog` && e.open && (y.rr_open_mode = e.matches(`dialog:modal`) ? `modal` : `non-modal`),
    v === `canvas` && f) {
        if (e.__context === `2d`)
            rr(e) || (y.rr_dataURL = e.toDataURL(u.type, u.quality));
        else if (!(`__context`in e)) {
            var ae = e.toDataURL(u.type, u.quality)
              , oe = n.createElement(`canvas`);
            oe.width = e.width,
            oe.height = e.height,
            ae !== oe.toDataURL(u.type, u.quality) && (y.rr_dataURL = ae)
        }
    }
    if (v === `img` && d) {
        br || (br = n.createElement(`canvas`),
        xr = br.getContext(`2d`));
        var se = e;
        se.currentSrc || se.getAttribute(`src`);
        var ce = se.crossOrigin
          , le = function() {
            se.removeEventListener(`load`, le);
            try {
                br.width = se.naturalWidth,
                br.height = se.naturalHeight,
                xr.drawImage(se, 0, 0),
                y.rr_dataURL = br.toDataURL(u.type, u.quality)
            } catch {
                if (se.crossOrigin !== `anonymous`) {
                    se.crossOrigin = `anonymous`,
                    se.complete && se.naturalWidth !== 0 ? le() : se.addEventListener(`load`, le);
                    return
                }
            }
            se.crossOrigin === `anonymous` && (ce ? y.crossOrigin = ce : se.removeAttribute(`crossorigin`))
        };
        se.complete && se.naturalWidth !== 0 ? le() : se.addEventListener(`load`, le)
    }
    if (v === `audio` || v === `video`) {
        var ue = y;
        ue.rr_mediaState = e.paused ? `paused` : `played`,
        ue.rr_mediaCurrentTime = e.currentTime,
        ue.rr_mediaPlaybackRate = e.playbackRate,
        ue.rr_mediaMuted = e.muted,
        ue.rr_mediaLoop = e.loop,
        ue.rr_mediaVolume = e.volume
    }
    if (h || (e.scrollLeft && (y.rr_scrollLeft = e.scrollLeft),
    e.scrollTop && (y.rr_scrollTop = e.scrollTop)),
    _) {
        var de = e.getBoundingClientRect()
          , fe = de.width
          , pe = de.height;
        y = {
            class: y.class,
            rr_width: `` + fe + `px`,
            rr_height: `` + pe + `px`
        }
    }
    v === `iframe` && !p(y.src) && (e.contentDocument || (y.rr_src = y.src),
    delete y.src);
    var me;
    try {
        customElements.get(v) && (me = !0)
    } catch {}
    return {
        type: vn.Element,
        tagName: v,
        attributes: y,
        childNodes: [],
        isSVG: Dr(e) || void 0,
        needBlock: _,
        rootId: g,
        isCustom: me
    }
}
function M(e) {
    return e == null ? `` : e.toLowerCase()
}
function Br(e, t) {
    return !!(t.comment && e.type === vn.Comment || e.type === vn.Element && (t.script && (e.tagName === `script` || e.tagName === `link` && (e.attributes.rel === `preload` && e.attributes.as === `script` || e.attributes.rel === `modulepreload`) || e.tagName === `link` && e.attributes.rel === `prefetch` && typeof e.attributes.href == `string` && ar(e.attributes.href) === `js`) || t.headFavicon && (e.tagName === `link` && e.attributes.rel === `shortcut icon` || e.tagName === `meta` && (M(e.attributes.name).match(/^msapplication-tile(image|color)$/) || M(e.attributes.name) === `application-name` || M(e.attributes.rel) === `icon` || M(e.attributes.rel) === `apple-touch-icon` || M(e.attributes.rel) === `shortcut icon`)) || e.tagName === `meta` && (t.headMetaDescKeywords && M(e.attributes.name).match(/^description|keywords$/) || t.headMetaSocial && (M(e.attributes.property).match(/^(og|twitter|fb):/) || M(e.attributes.name).match(/^(og|twitter):/) || M(e.attributes.name) === `pinterest`) || t.headMetaRobots && (M(e.attributes.name) === `robots` || M(e.attributes.name) === `googlebot` || M(e.attributes.name) === `bingbot`) || t.headMetaHttpEquiv && e.attributes[`http-equiv`] !== void 0 || t.headMetaAuthorship && (M(e.attributes.name) === `author` || M(e.attributes.name) === `generator` || M(e.attributes.name) === `framework` || M(e.attributes.name) === `publisher` || M(e.attributes.name) === `progid` || M(e.attributes.property).match(/^article:/) || M(e.attributes.property).match(/^product:/)) || t.headMetaVerification && (M(e.attributes.name) === `google-site-verification` || M(e.attributes.name) === `yandex-verification` || M(e.attributes.name) === `csrf-token` || M(e.attributes.name) === `p:domain_verify` || M(e.attributes.name) === `verify-v1` || M(e.attributes.name) === `verification` || M(e.attributes.name) === `shopify-checkout-api-token`))))
}
function Vr(e, t) {
    var n = t.doc
      , r = t.mirror
      , i = t.blockClass
      , a = t.blockSelector
      , o = t.maskTextClass
      , s = t.maskTextSelector
      , c = t.skipChild
      , l = c === void 0 ? !1 : c
      , u = t.inlineStylesheet
      , d = u === void 0 ? !0 : u
      , f = t.maskInputOptions
      , p = f === void 0 ? {} : f
      , m = t.maskTextFn
      , h = t.maskInputFn
      , g = t.slimDOMOptions
      , _ = t.dataURLOptions
      , v = _ === void 0 ? {} : _
      , y = t.inlineImages
      , b = y === void 0 ? !1 : y
      , x = t.recordCanvas
      , S = x === void 0 ? !1 : x
      , ee = t.onSerialize
      , te = t.onIframeLoad
      , ne = t.iframeLoadTimeout
      , re = ne === void 0 ? 5e3 : ne
      , ie = t.onStylesheetLoad
      , ae = t.stylesheetLoadTimeout
      , oe = ae === void 0 ? 5e3 : ae
      , se = t.keepIframeSrcFn
      , ce = se === void 0 ? function() {
        return !1
    }
    : se
      , le = t.newlyAddedElement
      , ue = le === void 0 ? !1 : le
      , de = t.cssCaptured
      , fe = de === void 0 ? !1 : de
      , pe = t.needsMask
      , me = t.preserveWhiteSpace
      , he = me === void 0 ? !0 : me;
    pe ||= Nr(e, o, s, pe === void 0);
    var ge = Ir(e, {
        doc: n,
        mirror: r,
        blockClass: i,
        blockSelector: a,
        needsMask: pe,
        inlineStylesheet: d,
        maskInputOptions: p,
        maskTextFn: m,
        maskInputFn: h,
        dataURLOptions: v,
        inlineImages: b,
        recordCanvas: S,
        keepIframeSrcFn: ce,
        newlyAddedElement: ue,
        cssCaptured: fe
    });
    if (!ge)
        return null;
    var _e = r.hasNode(e) ? r.getId(e) : Br(ge, g) || !he && ge.type === vn.Text && !ge.textContent.replace(/^\s+|\s+$/gm, ``).length ? _r : vr()
      , C = Object.assign(ge, {
        id: _e
    });
    if (r.add(e, C),
    _e === _r)
        return null;
    ee && ee(e);
    var ve = !l;
    if (C.type === vn.Element) {
        ve &&= !C.needBlock,
        delete C.needBlock;
        var ye = Vn.shadowRoot(e);
        ye && Wn(ye) && (C.isShadowHost = !0)
    }
    if ((C.type === vn.Document || C.type === vn.Element) && ve) {
        g.headWhitespace && C.type === vn.Element && C.tagName === `head` && (he = !1);
        var be = {
            doc: n,
            mirror: r,
            blockClass: i,
            blockSelector: a,
            needsMask: pe,
            maskTextClass: o,
            maskTextSelector: s,
            skipChild: l,
            inlineStylesheet: d,
            maskInputOptions: p,
            maskTextFn: m,
            maskInputFn: h,
            slimDOMOptions: g,
            dataURLOptions: v,
            inlineImages: b,
            recordCanvas: S,
            preserveWhiteSpace: he,
            onSerialize: ee,
            onIframeLoad: te,
            iframeLoadTimeout: re,
            onStylesheetLoad: ie,
            stylesheetLoadTimeout: oe,
            keepIframeSrcFn: ce,
            cssCaptured: !1
        };
        if (!(C.type === vn.Element && C.tagName === `textarea` && C.attributes.value !== void 0)) {
            C.type === vn.Element && C.attributes._cssText !== void 0 && typeof C.attributes._cssText == `string` && (be.cssCaptured = !0);
            for (var xe = A(Array.from(Vn.childNodes(e))), Se; !(Se = xe()).done; ) {
                var Ce = Se.value
                  , we = Vr(Ce, be);
                we && C.childNodes.push(we)
            }
        }
        var Te = null;
        if (Hn(e) && (Te = Vn.shadowRoot(e)))
            for (var Ee = A(Array.from(Vn.childNodes(Te))), De; !(De = Ee()).done; ) {
                var Oe = De.value
                  , ke = Vr(Oe, be);
                ke && (Wn(Te) && (ke.isShadow = !0),
                C.childNodes.push(ke))
            }
    }
    var Ae = Vn.parentNode(e);
    return Ae && Un(Ae) && Wn(Ae) && (C.isShadow = !0),
    C.type === vn.Element && C.tagName === `iframe` && Pr(e, function() {
        var t = e.contentDocument;
        if (t && te) {
            var n = Vr(t, {
                doc: t,
                mirror: r,
                blockClass: i,
                blockSelector: a,
                needsMask: pe,
                maskTextClass: o,
                maskTextSelector: s,
                skipChild: !1,
                inlineStylesheet: d,
                maskInputOptions: p,
                maskTextFn: m,
                maskInputFn: h,
                slimDOMOptions: g,
                dataURLOptions: v,
                inlineImages: b,
                recordCanvas: S,
                preserveWhiteSpace: he,
                onSerialize: ee,
                onIframeLoad: te,
                iframeLoadTimeout: re,
                onStylesheetLoad: ie,
                stylesheetLoadTimeout: oe,
                keepIframeSrcFn: ce
            });
            n && te(e, n)
        }
    }, re),
    C.type === vn.Element && C.tagName === `link` && typeof C.attributes.rel == `string` && (C.attributes.rel === `stylesheet` || C.attributes.rel === `preload` && typeof C.attributes.href == `string` && ar(C.attributes.href) === `css`) && Fr(e, function() {
        if (ie) {
            var t = Vr(e, {
                doc: n,
                mirror: r,
                blockClass: i,
                blockSelector: a,
                needsMask: pe,
                maskTextClass: o,
                maskTextSelector: s,
                skipChild: !1,
                inlineStylesheet: d,
                maskInputOptions: p,
                maskTextFn: m,
                maskInputFn: h,
                slimDOMOptions: g,
                dataURLOptions: v,
                inlineImages: b,
                recordCanvas: S,
                preserveWhiteSpace: he,
                onSerialize: ee,
                onIframeLoad: te,
                iframeLoadTimeout: re,
                onStylesheetLoad: ie,
                stylesheetLoadTimeout: oe,
                keepIframeSrcFn: ce
            });
            t && ie(e, t)
        }
    }, oe),
    C
}
function Hr(e, t) {
    var n = t || {}
      , r = n.mirror
      , i = r === void 0 ? new Qn : r
      , a = n.blockClass
      , o = a === void 0 ? `rr-block` : a
      , s = n.blockSelector
      , c = s === void 0 ? null : s
      , l = n.maskTextClass
      , u = l === void 0 ? `rr-mask` : l
      , d = n.maskTextSelector
      , f = d === void 0 ? null : d
      , p = n.inlineStylesheet
      , m = p === void 0 ? !0 : p
      , h = n.inlineImages
      , g = h === void 0 ? !1 : h
      , _ = n.recordCanvas
      , v = _ === void 0 ? !1 : _
      , y = n.maskAllInputs
      , b = y === void 0 ? !1 : y
      , x = n.maskTextFn
      , S = n.maskInputFn
      , ee = n.slimDOM
      , te = ee === void 0 ? !1 : ee
      , ne = n.dataURLOptions
      , re = n.preserveWhiteSpace
      , ie = n.onSerialize
      , ae = n.onIframeLoad
      , oe = n.iframeLoadTimeout
      , se = n.onStylesheetLoad
      , ce = n.stylesheetLoadTimeout
      , le = n.keepIframeSrcFn;
    return Vr(e, {
        doc: e,
        mirror: i,
        blockClass: o,
        blockSelector: c,
        maskTextClass: u,
        maskTextSelector: f,
        skipChild: !1,
        inlineStylesheet: m,
        maskInputOptions: b === !0 ? {
            color: !0,
            date: !0,
            "datetime-local": !0,
            email: !0,
            month: !0,
            number: !0,
            range: !0,
            search: !0,
            tel: !0,
            text: !0,
            time: !0,
            url: !0,
            week: !0,
            textarea: !0,
            select: !0,
            password: !0,
            hidden: !0
        } : b === !1 ? {
            password: !0
        } : b,
        maskTextFn: x,
        maskInputFn: S,
        slimDOMOptions: te === !0 || te === `all` ? {
            script: !0,
            comment: !0,
            headFavicon: !0,
            headWhitespace: !0,
            headMetaDescKeywords: te === `all`,
            headMetaSocial: !0,
            headMetaRobots: !0,
            headMetaHttpEquiv: !0,
            headMetaAuthorship: !0,
            headMetaVerification: !0
        } : te === !1 ? {} : te,
        dataURLOptions: ne,
        inlineImages: g,
        recordCanvas: v,
        preserveWhiteSpace: re,
        onSerialize: ie,
        onIframeLoad: ae,
        iframeLoadTimeout: oe,
        onStylesheetLoad: se,
        stylesheetLoadTimeout: ce,
        keepIframeSrcFn: le === void 0 ? function() {
            return !1
        }
        : le,
        newlyAddedElement: !1
    })
}
function Ur(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, `default`) ? e.default : e
}
function Wr(e) {
    if (e.__esModule)
        return e;
    var t = e.default;
    if (typeof t == `function`) {
        var n = function e() {
            return O(this, e) ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments)
        };
        n.prototype = t.prototype
    } else
        n = {};
    return Object.defineProperty(n, "__esModule", {
        value: !0
    }),
    Object.keys(e).forEach(function(t) {
        var r = Object.getOwnPropertyDescriptor(e, t);
        Object.defineProperty(n, t, r.get ? r : {
            enumerable: !0,
            get: function() {
                return e[t]
            }
        })
    }),
    n
}
var Gr = {
    exports: {}
}
  , N = String
  , Kr = function() {
    return {
        isColorSupported: !1,
        reset: N,
        bold: N,
        dim: N,
        italic: N,
        underline: N,
        inverse: N,
        hidden: N,
        strikethrough: N,
        black: N,
        red: N,
        green: N,
        yellow: N,
        blue: N,
        magenta: N,
        cyan: N,
        white: N,
        gray: N,
        bgBlack: N,
        bgRed: N,
        bgGreen: N,
        bgYellow: N,
        bgBlue: N,
        bgMagenta: N,
        bgCyan: N,
        bgWhite: N
    }
};
Gr.exports = Kr(),
Gr.exports.createColors = Kr;
var qr = Gr.exports
  , Jr = Wr(Object.freeze(Object.defineProperty({
    __proto__: null,
    default: {}
}, Symbol.toStringTag, {
    value: `Module`
})))
  , Yr = qr
  , Xr = Jr
  , Zr = (function(e) {
    rn(t, e);
    function t(n, r, i, a, o, s) {
        var c = e.call(this, n) || this;
        return c.name = `CssSyntaxError`,
        c.reason = n,
        o && (c.file = o),
        a && (c.source = a),
        s && (c.plugin = s),
        r !== void 0 && i !== void 0 && (typeof r == `number` ? (c.line = r,
        c.column = i) : (c.line = r.line,
        c.column = r.column,
        c.endLine = i.line,
        c.endColumn = i.column)),
        c.setMessage(),
        Error.captureStackTrace && Error.captureStackTrace(c, t),
        c
    }
    var n = t.prototype;
    return n.setMessage = function() {
        this.message = this.plugin ? this.plugin + `: ` : ``,
        this.message += this.file ? this.file : `<css input>`,
        this.line !== void 0 && (this.message += `:` + this.line + `:` + this.column),
        this.message += `: ` + this.reason
    }
    ,
    n.showSourceCode = function(e) {
        var t = this;
        if (!this.source)
            return ``;
        var n = this.source;
        e ??= Yr.isColorSupported,
        Xr && e && (n = Xr(n));
        var r = n.split(/\r?\n/), i = Math.max(this.line - 3, 0), a = Math.min(this.line + 2, r.length), o = String(a).length, s, c;
        if (e) {
            var l = Yr.createColors(!0)
              , u = l.bold
              , d = l.gray
              , f = l.red;
            s = function(e) {
                return u(f(e))
            }
            ,
            c = function(e) {
                return d(e)
            }
        } else
            s = c = function(e) {
                return e
            }
            ;
        return r.slice(i, a).map(function(e, n) {
            var r = i + 1 + n
              , a = ` ` + (` ` + r).slice(-o) + ` | `;
            if (r === t.line) {
                var l = c(a.replace(/\d/g, ` `)) + e.slice(0, t.column - 1).replace(/[^\t]/g, ` `);
                return s(`>`) + c(a) + e + `
 ` + l + s(`^`)
            }
            return ` ` + c(a) + e
        }).join(`
`)
    }
    ,
    n.toString = function() {
        var e = this.showSourceCode();
        return e &&= `

` + e + `
`,
        this.name + `: ` + this.message + e
    }
    ,
    t
}
)(ln(Error))
  , Qr = Zr;
Zr.default = Zr;
var $r = {};
$r.isClean = Symbol(`isClean`),
$r.my = Symbol(`my`);
var ei = {
    after: `
`,
    beforeClose: `
`,
    beforeComment: `
`,
    beforeDecl: `
`,
    beforeOpen: ` `,
    beforeRule: `
`,
    colon: `: `,
    commentLeft: ` `,
    commentRight: ` `,
    emptyBody: ``,
    indent: `    `,
    semicolon: !1
};
function ti(e) {
    return e[0].toUpperCase() + e.slice(1)
}
var ni = (function() {
    function e(e) {
        this.builder = e
    }
    var t = e.prototype;
    return t.atrule = function(e, t) {
        var n = `@` + e.name
          , r = e.params ? this.rawValue(e, `params`) : ``;
        if (e.raws.afterName === void 0 ? r && (n += ` `) : n += e.raws.afterName,
        e.nodes)
            this.block(e, n + r);
        else {
            var i = (e.raws.between || ``) + (t ? `;` : ``);
            this.builder(n + r + i, e)
        }
    }
    ,
    t.beforeAfter = function(e, t) {
        for (var n = e.type === `decl` ? this.raw(e, null, `beforeDecl`) : e.type === `comment` ? this.raw(e, null, `beforeComment`) : t === `before` ? this.raw(e, null, `beforeRule`) : this.raw(e, null, `beforeClose`), r = e.parent, i = 0; r && r.type !== `root`; )
            i += 1,
            r = r.parent;
        if (n.includes(`
`)) {
            var a = this.raw(e, null, `indent`);
            if (a.length)
                for (var o = 0; o < i; o++)
                    n += a
        }
        return n
    }
    ,
    t.block = function(e, t) {
        var n = this.raw(e, `between`, `beforeOpen`);
        this.builder(t + n + `{`, e, `start`);
        var r;
        e.nodes && e.nodes.length ? (this.body(e),
        r = this.raw(e, `after`)) : r = this.raw(e, `after`, `emptyBody`),
        r && this.builder(r),
        this.builder(`}`, e, `end`)
    }
    ,
    t.body = function(e) {
        for (var t = e.nodes.length - 1; t > 0 && e.nodes[t].type === `comment`; )
            --t;
        for (var n = this.raw(e, `semicolon`), r = 0; r < e.nodes.length; r++) {
            var i = e.nodes[r]
              , a = this.raw(i, `before`);
            a && this.builder(a),
            this.stringify(i, t !== r || n)
        }
    }
    ,
    t.comment = function(e) {
        var t = this.raw(e, `left`, `commentLeft`)
          , n = this.raw(e, `right`, `commentRight`);
        this.builder(`/*` + t + e.text + n + `*/`, e)
    }
    ,
    t.decl = function(e, t) {
        var n = this.raw(e, `between`, `colon`)
          , r = e.prop + n + this.rawValue(e, `value`);
        e.important && (r += e.raws.important || ` !important`),
        t && (r += `;`),
        this.builder(r, e)
    }
    ,
    t.document = function(e) {
        this.body(e)
    }
    ,
    t.raw = function(e, t, n) {
        var r;
        if (n ||= t,
        t && (r = e.raws[t],
        r !== void 0))
            return r;
        var i = e.parent;
        if (n === `before` && (!i || i.type === `root` && i.first === e || i && i.type === `document`))
            return ``;
        if (!i)
            return ei[n];
        var a = e.root();
        if (a.rawCache ||= {},
        a.rawCache[n] !== void 0)
            return a.rawCache[n];
        if (n === `before` || n === `after`)
            return this.beforeAfter(e, n);
        var o = `raw` + ti(n);
        return this[o] ? r = this[o](a, e) : a.walk(function(e) {
            if (r = e.raws[t],
            r !== void 0)
                return !1
        }),
        r === void 0 && (r = ei[n]),
        a.rawCache[n] = r,
        r
    }
    ,
    t.rawBeforeClose = function(e) {
        var t;
        return e.walk(function(e) {
            if (e.nodes && e.nodes.length > 0 && e.raws.after !== void 0)
                return t = e.raws.after,
                t.includes(`
`) && (t = t.replace(/[^\n]+$/, ``)),
                !1
        }),
        t &&= t.replace(/\S/g, ``),
        t
    }
    ,
    t.rawBeforeComment = function(e, t) {
        var n;
        return e.walkComments(function(e) {
            if (e.raws.before !== void 0)
                return n = e.raws.before,
                n.includes(`
`) && (n = n.replace(/[^\n]+$/, ``)),
                !1
        }),
        n === void 0 ? n = this.raw(t, null, `beforeDecl`) : n &&= n.replace(/\S/g, ``),
        n
    }
    ,
    t.rawBeforeDecl = function(e, t) {
        var n;
        return e.walkDecls(function(e) {
            if (e.raws.before !== void 0)
                return n = e.raws.before,
                n.includes(`
`) && (n = n.replace(/[^\n]+$/, ``)),
                !1
        }),
        n === void 0 ? n = this.raw(t, null, `beforeRule`) : n &&= n.replace(/\S/g, ``),
        n
    }
    ,
    t.rawBeforeOpen = function(e) {
        var t;
        return e.walk(function(e) {
            if (e.type !== `decl` && (t = e.raws.between,
            t !== void 0))
                return !1
        }),
        t
    }
    ,
    t.rawBeforeRule = function(e) {
        var t;
        return e.walk(function(n) {
            if (n.nodes && (n.parent !== e || e.first !== n) && n.raws.before !== void 0)
                return t = n.raws.before,
                t.includes(`
`) && (t = t.replace(/[^\n]+$/, ``)),
                !1
        }),
        t &&= t.replace(/\S/g, ``),
        t
    }
    ,
    t.rawColon = function(e) {
        var t;
        return e.walkDecls(function(e) {
            if (e.raws.between !== void 0)
                return t = e.raws.between.replace(/[^\s:]/g, ``),
                !1
        }),
        t
    }
    ,
    t.rawEmptyBody = function(e) {
        var t;
        return e.walk(function(e) {
            if (e.nodes && e.nodes.length === 0 && (t = e.raws.after,
            t !== void 0))
                return !1
        }),
        t
    }
    ,
    t.rawIndent = function(e) {
        if (e.raws.indent)
            return e.raws.indent;
        var t;
        return e.walk(function(n) {
            var r = n.parent;
            if (r && r !== e && r.parent && r.parent === e && n.raws.before !== void 0) {
                var i = n.raws.before.split(`
`);
                return t = i[i.length - 1],
                t = t.replace(/\S/g, ``),
                !1
            }
        }),
        t
    }
    ,
    t.rawSemicolon = function(e) {
        var t;
        return e.walk(function(e) {
            if (e.nodes && e.nodes.length && e.last.type === `decl` && (t = e.raws.semicolon,
            t !== void 0))
                return !1
        }),
        t
    }
    ,
    t.rawValue = function(e, t) {
        var n = e[t]
          , r = e.raws[t];
        return r && r.value === n ? r.raw : n
    }
    ,
    t.root = function(e) {
        this.body(e),
        e.raws.after && this.builder(e.raws.after)
    }
    ,
    t.rule = function(e) {
        this.block(e, this.rawValue(e, `selector`)),
        e.raws.ownSemicolon && this.builder(e.raws.ownSemicolon, e, `end`)
    }
    ,
    t.stringify = function(e, t) {
        if (!this[e.type])
            throw Error(`Unknown AST node type ` + e.type + `. Maybe you need to change PostCSS stringifier.`);
        this[e.type](e, t)
    }
    ,
    e
}
)()
  , ri = ni;
ni.default = ni;
var ii = ri;
function ai(e, t) {
    new ii(t).stringify(e)
}
var oi = ai;
ai.default = ai;
var si = $r.isClean
  , ci = $r.my
  , li = Qr
  , ui = ri
  , di = oi;
function fi(e, t) {
    var n = new e.constructor;
    for (var r in e)
        if (Object.prototype.hasOwnProperty.call(e, r) && r !== `proxyCache`) {
            var i = e[r]
              , a = i === void 0 ? `undefined` : k(i);
            r === `parent` && a === `object` ? t && (n[r] = t) : r === `source` ? n[r] = i : Array.isArray(i) ? n[r] = i.map(function(e) {
                return fi(e, n)
            }) : (a === `object` && i !== null && (i = fi(i)),
            n[r] = i)
        }
    return n
}
var pi = (function() {
    function e(e) {
        for (var t in e === void 0 && (e = {}),
        this.raws = {},
        this[si] = !1,
        this[ci] = !0,
        e)
            if (t === `nodes`) {
                this.nodes = [];
                for (var n = A(e[t]), r; !(r = n()).done; ) {
                    var i = r.value;
                    typeof i.clone == `function` ? this.append(i.clone()) : this.append(i)
                }
            } else
                this[t] = e[t]
    }
    var t = e.prototype;
    return t.addToError = function(e) {
        if (e.postcssNode = this,
        e.stack && this.source && /\n\s{4}at /.test(e.stack)) {
            var t = this.source;
            e.stack = e.stack.replace(/\n\s{4}at /, `$&` + t.input.from + `:` + t.start.line + `:` + t.start.column + `$&`)
        }
        return e
    }
    ,
    t.after = function(e) {
        return this.parent.insertAfter(this, e),
        this
    }
    ,
    t.assign = function(e) {
        for (var t in e === void 0 && (e = {}),
        e)
            this[t] = e[t];
        return this
    }
    ,
    t.before = function(e) {
        return this.parent.insertBefore(this, e),
        this
    }
    ,
    t.cleanRaws = function(e) {
        delete this.raws.before,
        delete this.raws.after,
        e || delete this.raws.between
    }
    ,
    t.clone = function(e) {
        e === void 0 && (e = {});
        var t = fi(this);
        for (var n in e)
            t[n] = e[n];
        return t
    }
    ,
    t.cloneAfter = function(e) {
        e === void 0 && (e = {});
        var t = this.clone(e);
        return this.parent.insertAfter(this, t),
        t
    }
    ,
    t.cloneBefore = function(e) {
        e === void 0 && (e = {});
        var t = this.clone(e);
        return this.parent.insertBefore(this, t),
        t
    }
    ,
    t.error = function(e, t) {
        if (t === void 0 && (t = {}),
        this.source) {
            var n = this.rangeBy(t)
              , r = n.end
              , i = n.start;
            return this.source.input.error(e, {
                column: i.column,
                line: i.line
            }, {
                column: r.column,
                line: r.line
            }, t)
        }
        return new li(e)
    }
    ,
    t.getProxyProcessor = function() {
        return {
            get: function(e, t) {
                return t === `proxyOf` ? e : t === `root` ? function() {
                    return e.root().toProxy()
                }
                : e[t]
            },
            set: function(e, t, n) {
                return e[t] === n ? !0 : (e[t] = n,
                (t === `prop` || t === `value` || t === `name` || t === `params` || t === `important` || t === `text`) && e.markDirty(),
                !0)
            }
        }
    }
    ,
    t.markDirty = function() {
        if (this[si]) {
            this[si] = !1;
            for (var e = this; e = e.parent; )
                e[si] = !1
        }
    }
    ,
    t.next = function() {
        if (this.parent) {
            var e = this.parent.index(this);
            return this.parent.nodes[e + 1]
        }
    }
    ,
    t.positionBy = function(e, t) {
        var n = this.source.start;
        if (e.index)
            n = this.positionInside(e.index, t);
        else if (e.word) {
            t = this.toString();
            var r = t.indexOf(e.word);
            r !== -1 && (n = this.positionInside(r, t))
        }
        return n
    }
    ,
    t.positionInside = function(e, t) {
        for (var n = t || this.toString(), r = this.source.start.column, i = this.source.start.line, a = 0; a < e; a++)
            n[a] === `
` ? (r = 1,
            i += 1) : r += 1;
        return {
            column: r,
            line: i
        }
    }
    ,
    t.prev = function() {
        if (this.parent) {
            var e = this.parent.index(this);
            return this.parent.nodes[e - 1]
        }
    }
    ,
    t.rangeBy = function(e) {
        var t = {
            column: this.source.start.column,
            line: this.source.start.line
        }
          , n = this.source.end ? {
            column: this.source.end.column + 1,
            line: this.source.end.line
        } : {
            column: t.column + 1,
            line: t.line
        };
        if (e.word) {
            var r = this.toString()
              , i = r.indexOf(e.word);
            i !== -1 && (t = this.positionInside(i, r),
            n = this.positionInside(i + e.word.length, r))
        } else
            e.start ? t = {
                column: e.start.column,
                line: e.start.line
            } : e.index && (t = this.positionInside(e.index)),
            e.end ? n = {
                column: e.end.column,
                line: e.end.line
            } : typeof e.endIndex == `number` ? n = this.positionInside(e.endIndex) : e.index && (n = this.positionInside(e.index + 1));
        return (n.line < t.line || n.line === t.line && n.column <= t.column) && (n = {
            column: t.column + 1,
            line: t.line
        }),
        {
            end: n,
            start: t
        }
    }
    ,
    t.raw = function(e, t) {
        return new ui().raw(this, e, t)
    }
    ,
    t.remove = function() {
        return this.parent && this.parent.removeChild(this),
        this.parent = void 0,
        this
    }
    ,
    t.replaceWith = function() {
        var e = [...arguments];
        if (this.parent) {
            for (var t = this, n = !1, r = A(e), i; !(i = r()).done; ) {
                var a = i.value;
                a === this ? n = !0 : n ? (this.parent.insertAfter(t, a),
                t = a) : this.parent.insertBefore(t, a)
            }
            n || this.remove()
        }
        return this
    }
    ,
    t.root = function() {
        for (var e = this; e.parent && e.parent.type !== `document`; )
            e = e.parent;
        return e
    }
    ,
    t.toJSON = function(e, t) {
        var n = {}
          , r = t == null;
        t ||= new Map;
        var i = 0;
        for (var a in this)
            if (Object.prototype.hasOwnProperty.call(this, a) && !(a === `parent` || a === `proxyCache`)) {
                var o = this[a];
                if (Array.isArray(o))
                    n[a] = o.map(function(e) {
                        return (e === void 0 ? `undefined` : k(e)) === `object` && e.toJSON ? e.toJSON(null, t) : e
                    });
                else if ((o === void 0 ? `undefined` : k(o)) === `object` && o.toJSON)
                    n[a] = o.toJSON(null, t);
                else if (a === `source`) {
                    var s = t.get(o.input);
                    s ?? (s = i,
                    t.set(o.input, i),
                    i++),
                    n[a] = {
                        end: o.end,
                        inputId: s,
                        start: o.start
                    }
                } else
                    n[a] = o
            }
        return r && (n.inputs = [].concat(t.keys()).map(function(e) {
            return e.toJSON()
        })),
        n
    }
    ,
    t.toProxy = function() {
        return this.proxyCache ||= new Proxy(this,this.getProxyProcessor()),
        this.proxyCache
    }
    ,
    t.toString = function(e) {
        e === void 0 && (e = di),
        e.stringify && (e = e.stringify);
        var t = ``;
        return e(this, function(e) {
            t += e
        }),
        t
    }
    ,
    t.warn = function(e, t, n) {
        var r = {
            node: this
        };
        for (var i in n)
            r[i] = n[i];
        return e.warn(t, r)
    }
    ,
    E(e, [{
        key: `proxyOf`,
        get: function() {
            return this
        }
    }]),
    e
}
)()
  , mi = pi;
pi.default = pi;
var hi = (function(e) {
    rn(t, e);
    function t(t) {
        var n;
        return t && t.value !== void 0 && typeof t.value != `string` && (t = D({}, t, {
            value: String(t.value)
        })),
        n = e.call(this, t) || this,
        n.type = `decl`,
        n
    }
    return E(t, [{
        key: `variable`,
        get: function() {
            return this.prop.startsWith(`--`) || this.prop[0] === `$`
        }
    }]),
    t
}
)(mi)
  , gi = hi;
hi.default = hi;
var _i = `useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict`
  , vi = {
    nanoid: function(e) {
        e === void 0 && (e = 21);
        for (var t = ``, n = e; n--; )
            t += _i[Math.random() * 64 | 0];
        return t
    }
}
  , yi = Jr.SourceMapConsumer
  , bi = Jr.SourceMapGenerator
  , xi = Jr.existsSync
  , Si = Jr.readFileSync
  , Ci = Jr.dirname
  , wi = Jr.join;
function Ti(e) {
    return Buffer ? Buffer.from(e, `base64`).toString() : window.atob(e)
}
var Ei = (function() {
    function e(e, t) {
        if (t.map !== !1) {
            this.loadAnnotation(e),
            this.inline = this.startWith(this.annotation, `data:`);
            var n = t.map ? t.map.prev : void 0
              , r = this.loadMap(t.from, n);
            !this.mapFile && t.from && (this.mapFile = t.from),
            this.mapFile && (this.root = Ci(this.mapFile)),
            r && (this.text = r)
        }
    }
    var t = e.prototype;
    return t.consumer = function() {
        return this.consumerCache ||= new yi(this.text),
        this.consumerCache
    }
    ,
    t.decodeInline = function(e) {
        var t = /^data:application\/json;charset=utf-?8;base64,/
          , n = /^data:application\/json;base64,/;
        if (/^data:application\/json;charset=utf-?8,/.test(e) || /^data:application\/json,/.test(e))
            return decodeURIComponent(e.substr(RegExp.lastMatch.length));
        if (t.test(e) || n.test(e))
            return Ti(e.substr(RegExp.lastMatch.length));
        var r = e.match(/data:application\/json;([^,]+),/)[1];
        throw Error(`Unsupported source map encoding ` + r)
    }
    ,
    t.getAnnotationURL = function(e) {
        return e.replace(/^\/\*\s*# sourceMappingURL=/, ``).trim()
    }
    ,
    t.isMap = function(e) {
        return (e === void 0 ? `undefined` : k(e)) === `object` ? typeof e.mappings == `string` || typeof e._mappings == `string` || Array.isArray(e.sections) : !1
    }
    ,
    t.loadAnnotation = function(e) {
        var t = e.match(/\/\*\s*# sourceMappingURL=/gm);
        if (t) {
            var n = e.lastIndexOf(t.pop())
              , r = e.indexOf(`*/`, n);
            n > -1 && r > -1 && (this.annotation = this.getAnnotationURL(e.substring(n, r)))
        }
    }
    ,
    t.loadFile = function(e) {
        if (this.root = Ci(e),
        xi(e))
            return this.mapFile = e,
            Si(e, `utf-8`).toString().trim()
    }
    ,
    t.loadMap = function(e, t) {
        if (t === !1)
            return !1;
        if (t) {
            if (typeof t == `string`)
                return t;
            if (typeof t == `function`) {
                var n = t(e);
                if (n) {
                    var r = this.loadFile(n);
                    if (!r)
                        throw Error(`Unable to load previous source map: ` + n.toString());
                    return r
                }
            } else if (O(t, yi))
                return bi.fromSourceMap(t).toString();
            else if (O(t, bi))
                return t.toString();
            else if (this.isMap(t))
                return JSON.stringify(t);
            else
                throw Error(`Unsupported previous source map format: ` + t.toString())
        } else if (this.inline)
            return this.decodeInline(this.annotation);
        else if (this.annotation) {
            var i = this.annotation;
            return e && (i = wi(Ci(e), i)),
            this.loadFile(i)
        }
    }
    ,
    t.startWith = function(e, t) {
        return e ? e.substr(0, t.length) === t : !1
    }
    ,
    t.withContent = function() {
        return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
    }
    ,
    e
}
)()
  , Di = Ei;
Ei.default = Ei;
var Oi = Jr.SourceMapConsumer
  , ki = Jr.SourceMapGenerator
  , Ai = Jr.fileURLToPath
  , ji = Jr.pathToFileURL
  , Mi = Jr.isAbsolute
  , Ni = Jr.resolve
  , Pi = vi.nanoid
  , Fi = Jr
  , Ii = Qr
  , Li = Di
  , Ri = Symbol(`fromOffsetCache`)
  , zi = !!(Oi && ki)
  , Bi = !!(Ni && Mi)
  , Vi = (function() {
    function e(e, t) {
        if (t === void 0 && (t = {}),
        e == null || (e === void 0 ? `undefined` : k(e)) === `object` && !e.toString)
            throw Error(`PostCSS received ` + e + ` instead of CSS string`);
        if (this.css = e.toString(),
        this.css[0] === `﻿` || this.css[0] === `￾` ? (this.hasBOM = !0,
        this.css = this.css.slice(1)) : this.hasBOM = !1,
        t.from && (!Bi || /^\w+:\/\//.test(t.from) || Mi(t.from) ? this.file = t.from : this.file = Ni(t.from)),
        Bi && zi) {
            var n = new Li(this.css,t);
            if (n.text) {
                this.map = n;
                var r = n.consumer().file;
                !this.file && r && (this.file = this.mapResolve(r))
            }
        }
        this.file || (this.id = `<input css ` + Pi(6) + `>`),
        this.map && (this.map.file = this.from)
    }
    var t = e.prototype;
    return t.error = function(e, t, n, r) {
        r === void 0 && (r = {});
        var i, a, o;
        if (t && (t === void 0 ? `undefined` : k(t)) === `object`) {
            var s = t
              , c = n;
            if (typeof s.offset == `number`) {
                var l = this.fromOffset(s.offset);
                t = l.line,
                n = l.col
            } else
                t = s.line,
                n = s.column;
            if (typeof c.offset == `number`) {
                var u = this.fromOffset(c.offset);
                a = u.line,
                o = u.col
            } else
                a = c.line,
                o = c.column
        } else if (!n) {
            var d = this.fromOffset(t);
            t = d.line,
            n = d.col
        }
        var f = this.origin(t, n, a, o);
        return i = f ? new Ii(e,f.endLine === void 0 ? f.line : {
            column: f.column,
            line: f.line
        },f.endLine === void 0 ? f.column : {
            column: f.endColumn,
            line: f.endLine
        },f.source,f.file,r.plugin) : new Ii(e,a === void 0 ? t : {
            column: n,
            line: t
        },a === void 0 ? n : {
            column: o,
            line: a
        },this.css,this.file,r.plugin),
        i.input = {
            column: n,
            endColumn: o,
            endLine: a,
            line: t,
            source: this.css
        },
        this.file && (ji && (i.input.url = ji(this.file).toString()),
        i.input.file = this.file),
        i
    }
    ,
    t.fromOffset = function(e) {
        var t, n;
        if (this[Ri])
            n = this[Ri];
        else {
            var r = this.css.split(`
`);
            n = Array(r.length);
            for (var i = 0, a = 0, o = r.length; a < o; a++)
                n[a] = i,
                i += r[a].length + 1;
            this[Ri] = n
        }
        t = n[n.length - 1];
        var s = 0;
        if (e >= t)
            s = n.length - 1;
        else
            for (var c = n.length - 2, l; s < c; )
                if (l = s + (c - s >> 1),
                e < n[l])
                    c = l - 1;
                else if (e >= n[l + 1])
                    s = l + 1;
                else {
                    s = l;
                    break
                }
        return {
            col: e - n[s] + 1,
            line: s + 1
        }
    }
    ,
    t.mapResolve = function(e) {
        return /^\w+:\/\//.test(e) ? e : Ni(this.map.consumer().sourceRoot || this.map.root || `.`, e)
    }
    ,
    t.origin = function(e, t, n, r) {
        if (!this.map)
            return !1;
        var i = this.map.consumer()
          , a = i.originalPositionFor({
            column: t,
            line: e
        });
        if (!a.source)
            return !1;
        var o;
        typeof n == `number` && (o = i.originalPositionFor({
            column: r,
            line: n
        }));
        var s = Mi(a.source) ? ji(a.source) : new URL(a.source,this.map.consumer().sourceRoot || ji(this.map.mapFile))
          , c = {
            column: a.column,
            endColumn: o && o.column,
            endLine: o && o.line,
            line: a.line,
            url: s.toString()
        };
        if (s.protocol === `file:`)
            if (Ai)
                c.file = Ai(s);
            else
                throw Error(`file: protocol is not available in this PostCSS build`);
        var l = i.sourceContentFor(a.source);
        return l && (c.source = l),
        c
    }
    ,
    t.toJSON = function() {
        for (var e = {}, t = 0, n = [`hasBOM`, `css`, `file`, `id`]; t < n.length; t++) {
            var r = n[t];
            this[r] != null && (e[r] = this[r])
        }
        return this.map && (e.map = D({}, this.map),
        e.map.consumerCache && (e.map.consumerCache = void 0)),
        e
    }
    ,
    E(e, [{
        key: `from`,
        get: function() {
            return this.file || this.id
        }
    }]),
    e
}
)()
  , Hi = Vi;
Vi.default = Vi,
Fi && Fi.registerInput && Fi.registerInput(Vi);
var Ui = Jr.SourceMapConsumer
  , Wi = Jr.SourceMapGenerator
  , Gi = Jr.dirname
  , Ki = Jr.relative
  , qi = Jr.resolve
  , Ji = Jr.sep
  , Yi = Jr.pathToFileURL
  , Xi = Hi
  , Zi = !!(Ui && Wi)
  , Qi = !!(Gi && qi && Ki && Ji)
  , $i = (function() {
    function e(e, t, n, r) {
        this.stringify = e,
        this.mapOpts = n.map || {},
        this.root = t,
        this.opts = n,
        this.css = r,
        this.originalCSS = r,
        this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute,
        this.memoizedFileURLs = new Map,
        this.memoizedPaths = new Map,
        this.memoizedURLs = new Map
    }
    var t = e.prototype;
    return t.addAnnotation = function() {
        var e = this.isInline() ? `data:application/json;base64,` + this.toBase64(this.map.toString()) : typeof this.mapOpts.annotation == `string` ? this.mapOpts.annotation : typeof this.mapOpts.annotation == `function` ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + `.map`
          , t = `
`;
        this.css.includes(`\r
`) && (t = `\r
`),
        this.css += t + `/*# sourceMappingURL=` + e + ` */`
    }
    ,
    t.applyPrevMaps = function() {
        for (var e = A(this.previous()), t; !(t = e()).done; ) {
            var n = t.value
              , r = this.toUrl(this.path(n.file))
              , i = n.root || Gi(n.file)
              , a = void 0;
            this.mapOpts.sourcesContent === !1 ? (a = new Ui(n.text),
            a.sourcesContent &&= null) : a = n.consumer(),
            this.map.applySourceMap(a, r, this.toUrl(this.path(i)))
        }
    }
    ,
    t.clearAnnotation = function() {
        if (this.mapOpts.annotation !== !1)
            if (this.root)
                for (var e, t = this.root.nodes.length - 1; t >= 0; t--)
                    e = this.root.nodes[t],
                    e.type === `comment` && e.text.indexOf(`# sourceMappingURL=`) === 0 && this.root.removeChild(t);
            else
                this.css &&= this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ``)
    }
    ,
    t.generate = function() {
        if (this.clearAnnotation(),
        Qi && Zi && this.isMap())
            return this.generateMap();
        var e = ``;
        return this.stringify(this.root, function(t) {
            e += t
        }),
        [e]
    }
    ,
    t.generateMap = function() {
        if (this.root)
            this.generateString();
        else if (this.previous().length === 1) {
            var e = this.previous()[0].consumer();
            e.file = this.outputFile(),
            this.map = Wi.fromSourceMap(e, {
                ignoreInvalidMapping: !0
            })
        } else
            this.map = new Wi({
                file: this.outputFile(),
                ignoreInvalidMapping: !0
            }),
            this.map.addMapping({
                generated: {
                    column: 0,
                    line: 1
                },
                original: {
                    column: 0,
                    line: 1
                },
                source: this.opts.from ? this.toUrl(this.path(this.opts.from)) : `<no source>`
            });
        return this.isSourcesContent() && this.setSourcesContent(),
        this.root && this.previous().length > 0 && this.applyPrevMaps(),
        this.isAnnotation() && this.addAnnotation(),
        this.isInline() ? [this.css] : [this.css, this.map]
    }
    ,
    t.generateString = function() {
        var e = this;
        this.css = ``,
        this.map = new Wi({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
        });
        var t = 1, n = 1, r = `<no source>`, i = {
            generated: {
                column: 0,
                line: 0
            },
            original: {
                column: 0,
                line: 0
            },
            source: ``
        }, a, o;
        this.stringify(this.root, function(s, c, l) {
            if (e.css += s,
            c && l !== `end` && (i.generated.line = t,
            i.generated.column = n - 1,
            c.source && c.source.start ? (i.source = e.sourcePath(c),
            i.original.line = c.source.start.line,
            i.original.column = c.source.start.column - 1,
            e.map.addMapping(i)) : (i.source = r,
            i.original.line = 1,
            i.original.column = 0,
            e.map.addMapping(i))),
            a = s.match(/\n/g),
            a ? (t += a.length,
            o = s.lastIndexOf(`
`),
            n = s.length - o) : n += s.length,
            c && l !== `start`) {
                var u = c.parent || {
                    raws: {}
                };
                (!(c.type === `decl` || c.type === `atrule` && !c.nodes) || c !== u.last || u.raws.semicolon) && (c.source && c.source.end ? (i.source = e.sourcePath(c),
                i.original.line = c.source.end.line,
                i.original.column = c.source.end.column - 1,
                i.generated.line = t,
                i.generated.column = n - 2,
                e.map.addMapping(i)) : (i.source = r,
                i.original.line = 1,
                i.original.column = 0,
                i.generated.line = t,
                i.generated.column = n - 1,
                e.map.addMapping(i)))
            }
        })
    }
    ,
    t.isAnnotation = function() {
        return this.isInline() ? !0 : this.mapOpts.annotation === void 0 ? this.previous().length ? this.previous().some(function(e) {
            return e.annotation
        }) : !0 : this.mapOpts.annotation
    }
    ,
    t.isInline = function() {
        if (this.mapOpts.inline !== void 0)
            return this.mapOpts.inline;
        var e = this.mapOpts.annotation;
        return e !== void 0 && e !== !0 ? !1 : this.previous().length ? this.previous().some(function(e) {
            return e.inline
        }) : !0
    }
    ,
    t.isMap = function() {
        return this.opts.map === void 0 ? this.previous().length > 0 : !!this.opts.map
    }
    ,
    t.isSourcesContent = function() {
        return this.mapOpts.sourcesContent === void 0 ? this.previous().length ? this.previous().some(function(e) {
            return e.withContent()
        }) : !0 : this.mapOpts.sourcesContent
    }
    ,
    t.outputFile = function() {
        return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : `to.css`
    }
    ,
    t.path = function(e) {
        if (this.mapOpts.absolute || e.charCodeAt(0) === 60 || /^\w+:\/\//.test(e))
            return e;
        var t = this.memoizedPaths.get(e);
        if (t)
            return t;
        var n = this.opts.to ? Gi(this.opts.to) : `.`;
        typeof this.mapOpts.annotation == `string` && (n = Gi(qi(n, this.mapOpts.annotation)));
        var r = Ki(n, e);
        return this.memoizedPaths.set(e, r),
        r
    }
    ,
    t.previous = function() {
        var e = this;
        if (!this.previousMaps)
            if (this.previousMaps = [],
            this.root)
                this.root.walk(function(t) {
                    if (t.source && t.source.input.map) {
                        var n = t.source.input.map;
                        e.previousMaps.includes(n) || e.previousMaps.push(n)
                    }
                });
            else {
                var t = new Xi(this.originalCSS,this.opts);
                t.map && this.previousMaps.push(t.map)
            }
        return this.previousMaps
    }
    ,
    t.setSourcesContent = function() {
        var e = this
          , t = {};
        if (this.root)
            this.root.walk(function(n) {
                if (n.source) {
                    var r = n.source.input.from;
                    if (r && !t[r]) {
                        t[r] = !0;
                        var i = e.usesFileUrls ? e.toFileUrl(r) : e.toUrl(e.path(r));
                        e.map.setSourceContent(i, n.source.input.css)
                    }
                }
            });
        else if (this.css) {
            var n = this.opts.from ? this.toUrl(this.path(this.opts.from)) : `<no source>`;
            this.map.setSourceContent(n, this.css)
        }
    }
    ,
    t.sourcePath = function(e) {
        return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(e.source.input.from) : this.toUrl(this.path(e.source.input.from))
    }
    ,
    t.toBase64 = function(e) {
        return Buffer ? Buffer.from(e).toString(`base64`) : window.btoa(unescape(encodeURIComponent(e)))
    }
    ,
    t.toFileUrl = function(e) {
        var t = this.memoizedFileURLs.get(e);
        if (t)
            return t;
        if (Yi) {
            var n = Yi(e).toString();
            return this.memoizedFileURLs.set(e, n),
            n
        } else
            throw Error("`map.absolute` option is not available in this PostCSS build")
    }
    ,
    t.toUrl = function(e) {
        var t = this.memoizedURLs.get(e);
        if (t)
            return t;
        Ji === `\\` && (e = e.replace(/\\/g, `/`));
        var n = encodeURI(e).replace(/[#?]/g, encodeURIComponent);
        return this.memoizedURLs.set(e, n),
        n
    }
    ,
    e
}
)()
  , ea = (function(e) {
    rn(t, e);
    function t(t) {
        var n = e.call(this, t) || this;
        return n.type = `comment`,
        n
    }
    return t
}
)(mi)
  , ta = ea;
ea.default = ea;
var na = $r.isClean, ra = $r.my, ia = gi, aa = ta, oa = mi, sa, ca, la, ua;
function da(e) {
    return e.map(function(e) {
        return e.nodes &&= da(e.nodes),
        delete e.source,
        e
    })
}
function fa(e) {
    if (e[na] = !1,
    e.proxyOf.nodes)
        for (var t = A(e.proxyOf.nodes), n; !(n = t()).done; ) {
            var r = n.value;
            fa(r)
        }
}
var pa = (function(e) {
    rn(t, e);
    function t() {
        return e.apply(this, arguments) || this
    }
    var n = t.prototype;
    return n.append = function() {
        for (var e = A([...arguments]), t; !(t = e()).done; )
            for (var n = t.value, r = A(this.normalize(n, this.last)), i; !(i = r()).done; ) {
                var a = i.value;
                this.proxyOf.nodes.push(a)
            }
        return this.markDirty(),
        this
    }
    ,
    n.cleanRaws = function(t) {
        if (e.prototype.cleanRaws.call(this, t),
        this.nodes)
            for (var n = A(this.nodes), r; !(r = n()).done; )
                r.value.cleanRaws(t)
    }
    ,
    n.each = function(e) {
        if (this.proxyOf.nodes) {
            for (var t = this.getIterator(), n, r; this.indexes[t] < this.proxyOf.nodes.length && (n = this.indexes[t],
            r = e(this.proxyOf.nodes[n], n),
            r !== !1); )
                this.indexes[t] += 1;
            return delete this.indexes[t],
            r
        }
    }
    ,
    n.every = function(e) {
        return this.nodes.every(e)
    }
    ,
    n.getIterator = function() {
        this.lastEach ||= 0,
        this.indexes ||= {},
        this.lastEach += 1;
        var e = this.lastEach;
        return this.indexes[e] = 0,
        e
    }
    ,
    n.getProxyProcessor = function() {
        return {
            get: function(e, t) {
                return t === `proxyOf` ? e : e[t] ? t === `each` || typeof t == `string` && t.startsWith(`walk`) ? function() {
                    var n = [...arguments], r;
                    return (r = e)[t].apply(r, [].concat(n.map(function(e) {
                        return typeof e == `function` ? function(t, n) {
                            return e(t.toProxy(), n)
                        }
                        : e
                    })))
                }
                : t === `every` || t === `some` ? function(n) {
                    return e[t](function(e) {
                        var t = [...arguments].slice(1);
                        return n.apply(void 0, [e.toProxy()].concat(t))
                    })
                }
                : t === `root` ? function() {
                    return e.root().toProxy()
                }
                : t === `nodes` ? e.nodes.map(function(e) {
                    return e.toProxy()
                }) : t === `first` || t === `last` ? e[t].toProxy() : e[t] : e[t]
            },
            set: function(e, t, n) {
                return e[t] === n ? !0 : (e[t] = n,
                (t === `name` || t === `params` || t === `selector`) && e.markDirty(),
                !0)
            }
        }
    }
    ,
    n.index = function(e) {
        return typeof e == `number` ? e : (e.proxyOf && (e = e.proxyOf),
        this.proxyOf.nodes.indexOf(e))
    }
    ,
    n.insertAfter = function(e, t) {
        var n = this.index(e)
          , r = this.normalize(t, this.proxyOf.nodes[n]).reverse();
        n = this.index(e);
        for (var i = A(r), a; !(a = i()).done; ) {
            var o = a.value;
            this.proxyOf.nodes.splice(n + 1, 0, o)
        }
        var s;
        for (var c in this.indexes)
            s = this.indexes[c],
            n < s && (this.indexes[c] = s + r.length);
        return this.markDirty(),
        this
    }
    ,
    n.insertBefore = function(e, t) {
        var n = this.index(e)
          , r = n === 0 ? `prepend` : !1
          , i = this.normalize(t, this.proxyOf.nodes[n], r).reverse();
        n = this.index(e);
        for (var a = A(i), o; !(o = a()).done; ) {
            var s = o.value;
            this.proxyOf.nodes.splice(n, 0, s)
        }
        var c;
        for (var l in this.indexes)
            c = this.indexes[l],
            n <= c && (this.indexes[l] = c + i.length);
        return this.markDirty(),
        this
    }
    ,
    n.normalize = function(e, n) {
        var r = this;
        if (typeof e == `string`)
            e = da(sa(e).nodes);
        else if (e === void 0)
            e = [];
        else if (Array.isArray(e)) {
            e = e.slice(0);
            for (var i = A(e), a; !(a = i()).done; ) {
                var o = a.value;
                o.parent && o.parent.removeChild(o, `ignore`)
            }
        } else if (e.type === `root` && this.type !== `document`) {
            e = e.nodes.slice(0);
            for (var s = A(e), c; !(c = s()).done; ) {
                var l = c.value;
                l.parent && l.parent.removeChild(l, `ignore`)
            }
        } else if (e.type)
            e = [e];
        else if (e.prop) {
            if (e.value === void 0)
                throw Error(`Value field is missed in node creation`);
            typeof e.value != `string` && (e.value = String(e.value)),
            e = [new ia(e)]
        } else if (e.selector)
            e = [new ca(e)];
        else if (e.name)
            e = [new la(e)];
        else if (e.text)
            e = [new aa(e)];
        else
            throw Error(`Unknown node type in node creation`);
        return e.map(function(e) {
            return e[ra] || t.rebuild(e),
            e = e.proxyOf,
            e.parent && e.parent.removeChild(e),
            e[na] && fa(e),
            e.raws.before === void 0 && n && n.raws.before !== void 0 && (e.raws.before = n.raws.before.replace(/\S/g, ``)),
            e.parent = r.proxyOf,
            e
        })
    }
    ,
    n.prepend = function() {
        var e = [...arguments];
        e = e.reverse();
        for (var t = A(e), n; !(n = t()).done; ) {
            for (var r = n.value, i = this.normalize(r, this.first, `prepend`).reverse(), a = A(i), o; !(o = a()).done; ) {
                var s = o.value;
                this.proxyOf.nodes.unshift(s)
            }
            for (var c in this.indexes)
                this.indexes[c] = this.indexes[c] + i.length
        }
        return this.markDirty(),
        this
    }
    ,
    n.push = function(e) {
        return e.parent = this,
        this.proxyOf.nodes.push(e),
        this
    }
    ,
    n.removeAll = function() {
        for (var e = A(this.proxyOf.nodes), t; !(t = e()).done; ) {
            var n = t.value;
            n.parent = void 0
        }
        return this.proxyOf.nodes = [],
        this.markDirty(),
        this
    }
    ,
    n.removeChild = function(e) {
        e = this.index(e),
        this.proxyOf.nodes[e].parent = void 0,
        this.proxyOf.nodes.splice(e, 1);
        var t;
        for (var n in this.indexes)
            t = this.indexes[n],
            t >= e && (this.indexes[n] = t - 1);
        return this.markDirty(),
        this
    }
    ,
    n.replaceValues = function(e, t, n) {
        return n || (n = t,
        t = {}),
        this.walkDecls(function(r) {
            t.props && !t.props.includes(r.prop) || t.fast && !r.value.includes(t.fast) || (r.value = r.value.replace(e, n))
        }),
        this.markDirty(),
        this
    }
    ,
    n.some = function(e) {
        return this.nodes.some(e)
    }
    ,
    n.walk = function(e) {
        return this.each(function(t, n) {
            var r;
            try {
                r = e(t, n)
            } catch (e) {
                throw t.addToError(e)
            }
            return r !== !1 && t.walk && (r = t.walk(e)),
            r
        })
    }
    ,
    n.walkAtRules = function(e, t) {
        return t ? O(e, RegExp) ? this.walk(function(n, r) {
            if (n.type === `atrule` && e.test(n.name))
                return t(n, r)
        }) : this.walk(function(n, r) {
            if (n.type === `atrule` && n.name === e)
                return t(n, r)
        }) : (t = e,
        this.walk(function(e, n) {
            if (e.type === `atrule`)
                return t(e, n)
        }))
    }
    ,
    n.walkComments = function(e) {
        return this.walk(function(t, n) {
            if (t.type === `comment`)
                return e(t, n)
        })
    }
    ,
    n.walkDecls = function(e, t) {
        return t ? O(e, RegExp) ? this.walk(function(n, r) {
            if (n.type === `decl` && e.test(n.prop))
                return t(n, r)
        }) : this.walk(function(n, r) {
            if (n.type === `decl` && n.prop === e)
                return t(n, r)
        }) : (t = e,
        this.walk(function(e, n) {
            if (e.type === `decl`)
                return t(e, n)
        }))
    }
    ,
    n.walkRules = function(e, t) {
        return t ? O(e, RegExp) ? this.walk(function(n, r) {
            if (n.type === `rule` && e.test(n.selector))
                return t(n, r)
        }) : this.walk(function(n, r) {
            if (n.type === `rule` && n.selector === e)
                return t(n, r)
        }) : (t = e,
        this.walk(function(e, n) {
            if (e.type === `rule`)
                return t(e, n)
        }))
    }
    ,
    E(t, [{
        key: `first`,
        get: function() {
            if (this.proxyOf.nodes)
                return this.proxyOf.nodes[0]
        }
    }, {
        key: `last`,
        get: function() {
            if (this.proxyOf.nodes)
                return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
    }]),
    t
}
)(oa);
pa.registerParse = function(e) {
    sa = e
}
,
pa.registerRule = function(e) {
    ca = e
}
,
pa.registerAtRule = function(e) {
    la = e
}
,
pa.registerRoot = function(e) {
    ua = e
}
;
var ma = pa;
pa.default = pa,
pa.rebuild = function(e) {
    e.type === `atrule` ? Object.setPrototypeOf(e, la.prototype) : e.type === `rule` ? Object.setPrototypeOf(e, ca.prototype) : e.type === `decl` ? Object.setPrototypeOf(e, ia.prototype) : e.type === `comment` ? Object.setPrototypeOf(e, aa.prototype) : e.type === `root` && Object.setPrototypeOf(e, ua.prototype),
    e[ra] = !0,
    e.nodes && e.nodes.forEach(function(e) {
        pa.rebuild(e)
    })
}
;
var ha = ma, ga, _a, va = (function(e) {
    rn(t, e);
    function t(t) {
        var n = e.call(this, D({
            type: `document`
        }, t)) || this;
        return n.nodes ||= [],
        n
    }
    var n = t.prototype;
    return n.toResult = function(e) {
        return e === void 0 && (e = {}),
        new ga(new _a,this,e).stringify()
    }
    ,
    t
}
)(ha);
va.registerLazyResult = function(e) {
    ga = e
}
,
va.registerProcessor = function(e) {
    _a = e
}
;
var ya = va;
va.default = va;
var ba = (function() {
    function e(e, t) {
        if (t === void 0 && (t = {}),
        this.type = `warning`,
        this.text = e,
        t.node && t.node.source) {
            var n = t.node.rangeBy(t);
            this.line = n.start.line,
            this.column = n.start.column,
            this.endLine = n.end.line,
            this.endColumn = n.end.column
        }
        for (var r in t)
            this[r] = t[r]
    }
    var t = e.prototype;
    return t.toString = function() {
        return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
        }).message : this.plugin ? this.plugin + `: ` + this.text : this.text
    }
    ,
    e
}
)()
  , xa = ba;
ba.default = ba;
var Sa = xa
  , Ca = (function() {
    function e(e, t, n) {
        this.processor = e,
        this.messages = [],
        this.root = t,
        this.opts = n,
        this.css = void 0,
        this.map = void 0
    }
    var t = e.prototype;
    return t.toString = function() {
        return this.css
    }
    ,
    t.warn = function(e, t) {
        t === void 0 && (t = {}),
        t.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (t.plugin = this.lastPlugin.postcssPlugin);
        var n = new Sa(e,t);
        return this.messages.push(n),
        n
    }
    ,
    t.warnings = function() {
        return this.messages.filter(function(e) {
            return e.type === `warning`
        })
    }
    ,
    E(e, [{
        key: `content`,
        get: function() {
            return this.css
        }
    }]),
    e
}
)()
  , wa = Ca;
Ca.default = Ca;
var Ta = 39
  , Ea = 34
  , Da = 92
  , Oa = 47
  , ka = 10
  , Aa = 32
  , ja = 12
  , Ma = 9
  , Na = 13
  , Pa = 91
  , Fa = 93
  , Ia = 40
  , La = 41
  , Ra = 123
  , za = 125
  , Ba = 59
  , Va = 42
  , Ha = 58
  , Ua = 64
  , Wa = /[\t\n\f\r "#'()/;[\\\]{}]/g
  , Ga = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g
  , Ka = /.[\r\n"'(/\\]/
  , qa = /[\da-f]/i
  , Ja = function(e, t) {
    t === void 0 && (t = {});
    var n = e.css.valueOf(), r = t.ignoreErrors, i, a, o, s, c, l, u, d, f, p, m = n.length, h = 0, g = [], _ = [];
    function v() {
        return h
    }
    function y(t) {
        throw e.error(`Unclosed ` + t, h)
    }
    function b() {
        return _.length === 0 && h >= m
    }
    function x(e) {
        if (_.length)
            return _.pop();
        if (!(h >= m)) {
            var t = e ? e.ignoreUnclosed : !1;
            switch (i = n.charCodeAt(h),
            i) {
            case ka:
            case Aa:
            case Ma:
            case Na:
            case ja:
                a = h;
                do
                    a += 1,
                    i = n.charCodeAt(a);
                while (i === Aa || i === ka || i === Ma || i === Na || i === ja);
                p = [`space`, n.slice(h, a)],
                h = a - 1;
                break;
            case Pa:
            case Fa:
            case Ra:
            case za:
            case Ha:
            case Ba:
            case La:
                var v = String.fromCharCode(i);
                p = [v, v, h];
                break;
            case Ia:
                if (d = g.length ? g.pop()[1] : ``,
                f = n.charCodeAt(h + 1),
                d === `url` && f !== Ta && f !== Ea && f !== Aa && f !== ka && f !== Ma && f !== ja && f !== Na) {
                    a = h;
                    do {
                        if (l = !1,
                        a = n.indexOf(`)`, a + 1),
                        a === -1)
                            if (r || t) {
                                a = h;
                                break
                            } else
                                y(`bracket`);
                        for (u = a; n.charCodeAt(u - 1) === Da; )
                            --u,
                            l = !l
                    } while (l);
                    p = [`brackets`, n.slice(h, a + 1), h, a],
                    h = a
                } else
                    a = n.indexOf(`)`, h + 1),
                    s = n.slice(h, a + 1),
                    a === -1 || Ka.test(s) ? p = [`(`, `(`, h] : (p = [`brackets`, s, h, a],
                    h = a);
                break;
            case Ta:
            case Ea:
                o = i === Ta ? `'` : `"`,
                a = h;
                do {
                    if (l = !1,
                    a = n.indexOf(o, a + 1),
                    a === -1)
                        if (r || t) {
                            a = h + 1;
                            break
                        } else
                            y(`string`);
                    for (u = a; n.charCodeAt(u - 1) === Da; )
                        --u,
                        l = !l
                } while (l);
                p = [`string`, n.slice(h, a + 1), h, a],
                h = a;
                break;
            case Ua:
                Wa.lastIndex = h + 1,
                Wa.test(n),
                a = Wa.lastIndex === 0 ? n.length - 1 : Wa.lastIndex - 2,
                p = [`at-word`, n.slice(h, a + 1), h, a],
                h = a;
                break;
            case Da:
                for (a = h,
                c = !0; n.charCodeAt(a + 1) === Da; )
                    a += 1,
                    c = !c;
                if (i = n.charCodeAt(a + 1),
                c && i !== Oa && i !== Aa && i !== ka && i !== Ma && i !== Na && i !== ja && (a += 1,
                qa.test(n.charAt(a)))) {
                    for (; qa.test(n.charAt(a + 1)); )
                        a += 1;
                    n.charCodeAt(a + 1) === Aa && (a += 1)
                }
                p = [`word`, n.slice(h, a + 1), h, a],
                h = a;
                break;
            default:
                i === Oa && n.charCodeAt(h + 1) === Va ? (a = n.indexOf(`*/`, h + 2) + 1,
                a === 0 && (r || t ? a = n.length : y(`comment`)),
                p = [`comment`, n.slice(h, a + 1), h, a],
                h = a) : (Ga.lastIndex = h + 1,
                Ga.test(n),
                a = Ga.lastIndex === 0 ? n.length - 1 : Ga.lastIndex - 2,
                p = [`word`, n.slice(h, a + 1), h, a],
                g.push(p),
                h = a);
                break
            }
            return h++,
            p
        }
    }
    function S(e) {
        _.push(e)
    }
    return {
        back: S,
        endOfFile: b,
        nextToken: x,
        position: v
    }
}
  , Ya = ma
  , Xa = (function(e) {
    rn(t, e);
    function t(t) {
        var n = e.call(this, t) || this;
        return n.type = `atrule`,
        n
    }
    var n = t.prototype;
    return n.append = function() {
        var t = [...arguments], n;
        return this.proxyOf.nodes || (this.nodes = []),
        (n = e.prototype.append).call.apply(n, [this].concat(t))
    }
    ,
    n.prepend = function() {
        var t = [...arguments], n;
        return this.proxyOf.nodes || (this.nodes = []),
        (n = e.prototype.prepend).call.apply(n, [this].concat(t))
    }
    ,
    t
}
)(Ya)
  , Za = Xa;
Xa.default = Xa,
Ya.registerAtRule(Xa);
var Qa = ma, $a, eo, to = (function(e) {
    rn(t, e);
    function t(t) {
        var n = e.call(this, t) || this;
        return n.type = `root`,
        n.nodes ||= [],
        n
    }
    var n = t.prototype;
    return n.normalize = function(t, n, r) {
        var i = e.prototype.normalize.call(this, t);
        if (n) {
            if (r === `prepend`)
                this.nodes.length > 1 ? n.raws.before = this.nodes[1].raws.before : delete n.raws.before;
            else if (this.first !== n)
                for (var a = A(i), o; !(o = a()).done; ) {
                    var s = o.value;
                    s.raws.before = n.raws.before
                }
        }
        return i
    }
    ,
    n.removeChild = function(t, n) {
        var r = this.index(t);
        return !n && r === 0 && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[r].raws.before),
        e.prototype.removeChild.call(this, t)
    }
    ,
    n.toResult = function(e) {
        return e === void 0 && (e = {}),
        new $a(new eo,this,e).stringify()
    }
    ,
    t
}
)(Qa);
to.registerLazyResult = function(e) {
    $a = e
}
,
to.registerProcessor = function(e) {
    eo = e
}
;
var no = to;
to.default = to,
Qa.registerRoot(to);
var ro = {
    comma: function(e) {
        return ro.split(e, [`,`], !0)
    },
    space: function(e) {
        return ro.split(e, [` `, `
`, `	`])
    },
    split: function(e, t, n) {
        for (var r = [], i = ``, a = !1, o = 0, s = !1, c = ``, l = !1, u = A(e), d; !(d = u()).done; ) {
            var f = d.value;
            l ? l = !1 : f === `\\` ? l = !0 : s ? f === c && (s = !1) : f === `"` || f === `'` ? (s = !0,
            c = f) : f === `(` ? o += 1 : f === `)` ? o > 0 && --o : o === 0 && t.includes(f) && (a = !0),
            a ? (i !== `` && r.push(i.trim()),
            i = ``,
            a = !1) : i += f
        }
        return (n || i !== ``) && r.push(i.trim()),
        r
    }
}
  , io = ro;
ro.default = ro;
var ao = ma
  , oo = io
  , so = (function(e) {
    rn(t, e);
    function t(t) {
        var n = e.call(this, t) || this;
        return n.type = `rule`,
        n.nodes ||= [],
        n
    }
    return E(t, [{
        key: `selectors`,
        get: function() {
            return oo.comma(this.selector)
        },
        set: function(e) {
            var t = this.selector ? this.selector.match(/,\s*/) : null
              , n = t ? t[0] : `,` + this.raw(`between`, `beforeOpen`);
            this.selector = e.join(n)
        }
    }]),
    t
}
)(ao)
  , co = so;
so.default = so,
ao.registerRule(so);
var lo = gi
  , uo = Ja
  , fo = ta
  , po = Za
  , mo = no
  , ho = co
  , go = {
    empty: !0,
    space: !0
};
function _o(e) {
    for (var t = e.length - 1; t >= 0; t--) {
        var n = e[t]
          , r = n[3] || n[2];
        if (r)
            return r
    }
}
var vo = (function() {
    function e(e) {
        this.input = e,
        this.root = new mo,
        this.current = this.root,
        this.spaces = ``,
        this.semicolon = !1,
        this.createTokenizer(),
        this.root.source = {
            input: e,
            start: {
                column: 1,
                line: 1,
                offset: 0
            }
        }
    }
    var t = e.prototype;
    return t.atrule = function(e) {
        var t = new po;
        t.name = e[1].slice(1),
        t.name === `` && this.unnamedAtrule(t, e),
        this.init(t, e[2]);
        for (var n, r, i, a = !1, o = !1, s = [], c = []; !this.tokenizer.endOfFile(); ) {
            if (e = this.tokenizer.nextToken(),
            n = e[0],
            n === `(` || n === `[` ? c.push(n === `(` ? `)` : `]`) : n === `{` && c.length > 0 ? c.push(`}`) : n === c[c.length - 1] && c.pop(),
            c.length === 0)
                if (n === `;`) {
                    t.source.end = this.getPosition(e[2]),
                    t.source.end.offset++,
                    this.semicolon = !0;
                    break
                } else if (n === `{`) {
                    o = !0;
                    break
                } else if (n === `}`) {
                    if (s.length > 0) {
                        for (i = s.length - 1,
                        r = s[i]; r && r[0] === `space`; )
                            r = s[--i];
                        r && (t.source.end = this.getPosition(r[3] || r[2]),
                        t.source.end.offset++)
                    }
                    this.end(e);
                    break
                } else
                    s.push(e);
            else
                s.push(e);
            if (this.tokenizer.endOfFile()) {
                a = !0;
                break
            }
        }
        t.raws.between = this.spacesAndCommentsFromEnd(s),
        s.length ? (t.raws.afterName = this.spacesAndCommentsFromStart(s),
        this.raw(t, `params`, s),
        a && (e = s[s.length - 1],
        t.source.end = this.getPosition(e[3] || e[2]),
        t.source.end.offset++,
        this.spaces = t.raws.between,
        t.raws.between = ``)) : (t.raws.afterName = ``,
        t.params = ``),
        o && (t.nodes = [],
        this.current = t)
    }
    ,
    t.checkMissedSemicolon = function(e) {
        var t = this.colon(e);
        if (t !== !1) {
            for (var n = 0, r, i = t - 1; i >= 0 && (r = e[i],
            !(r[0] !== `space` && (n += 1,
            n === 2))); i--)
                ;
            throw this.input.error(`Missed semicolon`, r[0] === `word` ? r[3] + 1 : r[2])
        }
    }
    ,
    t.colon = function(e) {
        for (var t = 0, n, r, i, a = A(e.entries()), o; !(o = a()).done; ) {
            var s = o.value
              , c = s[0];
            if (n = s[1],
            r = n[0],
            r === `(` && (t += 1),
            r === `)` && --t,
            t === 0 && r === `:`)
                if (!i)
                    this.doubleColon(n);
                else if (i[0] === `word` && i[1] === `progid`)
                    continue;
                else
                    return c;
            i = n
        }
        return !1
    }
    ,
    t.comment = function(e) {
        var t = new fo;
        this.init(t, e[2]),
        t.source.end = this.getPosition(e[3] || e[2]),
        t.source.end.offset++;
        var n = e[1].slice(2, -2);
        if (/^\s*$/.test(n))
            t.text = ``,
            t.raws.left = n,
            t.raws.right = ``;
        else {
            var r = n.match(/^(\s*)([^]*\S)(\s*)$/);
            t.text = r[2],
            t.raws.left = r[1],
            t.raws.right = r[3]
        }
    }
    ,
    t.createTokenizer = function() {
        this.tokenizer = uo(this.input)
    }
    ,
    t.decl = function(e, t) {
        var n = new lo;
        this.init(n, e[0][2]);
        var r = e[e.length - 1];
        for (r[0] === `;` && (this.semicolon = !0,
        e.pop()),
        n.source.end = this.getPosition(r[3] || r[2] || _o(e)),
        n.source.end.offset++; e[0][0] !== `word`; )
            e.length === 1 && this.unknownWord(e),
            n.raws.before += e.shift()[1];
        for (n.source.start = this.getPosition(e[0][2]),
        n.prop = ``; e.length; ) {
            var i = e[0][0];
            if (i === `:` || i === `space` || i === `comment`)
                break;
            n.prop += e.shift()[1]
        }
        n.raws.between = ``;
        for (var a; e.length; )
            if (a = e.shift(),
            a[0] === `:`) {
                n.raws.between += a[1];
                break
            } else
                a[0] === `word` && /\w/.test(a[1]) && this.unknownWord([a]),
                n.raws.between += a[1];
        (n.prop[0] === `_` || n.prop[0] === `*`) && (n.raws.before += n.prop[0],
        n.prop = n.prop.slice(1));
        for (var o = [], s; e.length && (s = e[0][0],
        !(s !== `space` && s !== `comment`)); )
            o.push(e.shift());
        this.precheckMissedSemicolon(e);
        for (var c = e.length - 1; c >= 0; c--) {
            if (a = e[c],
            a[1].toLowerCase() === `!important`) {
                n.important = !0;
                var l = this.stringFrom(e, c);
                l = this.spacesFromEnd(e) + l,
                l !== ` !important` && (n.raws.important = l);
                break
            } else if (a[1].toLowerCase() === `important`) {
                for (var u = e.slice(0), d = ``, f = c; f > 0; f--) {
                    var p = u[f][0];
                    if (d.trim().indexOf(`!`) === 0 && p !== `space`)
                        break;
                    d = u.pop()[1] + d
                }
                d.trim().indexOf(`!`) === 0 && (n.important = !0,
                n.raws.important = d,
                e = u)
            }
            if (a[0] !== `space` && a[0] !== `comment`)
                break
        }
        e.some(function(e) {
            return e[0] !== `space` && e[0] !== `comment`
        }) && (n.raws.between += o.map(function(e) {
            return e[1]
        }).join(``),
        o = []),
        this.raw(n, `value`, o.concat(e), t),
        n.value.includes(`:`) && !t && this.checkMissedSemicolon(e)
    }
    ,
    t.doubleColon = function(e) {
        throw this.input.error(`Double colon`, {
            offset: e[2]
        }, {
            offset: e[2] + e[1].length
        })
    }
    ,
    t.emptyRule = function(e) {
        var t = new ho;
        this.init(t, e[2]),
        t.selector = ``,
        t.raws.between = ``,
        this.current = t
    }
    ,
    t.end = function(e) {
        this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon),
        this.semicolon = !1,
        this.current.raws.after = (this.current.raws.after || ``) + this.spaces,
        this.spaces = ``,
        this.current.parent ? (this.current.source.end = this.getPosition(e[2]),
        this.current.source.end.offset++,
        this.current = this.current.parent) : this.unexpectedClose(e)
    }
    ,
    t.endFile = function() {
        this.current.parent && this.unclosedBlock(),
        this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon),
        this.current.raws.after = (this.current.raws.after || ``) + this.spaces,
        this.root.source.end = this.getPosition(this.tokenizer.position())
    }
    ,
    t.freeSemicolon = function(e) {
        if (this.spaces += e[1],
        this.current.nodes) {
            var t = this.current.nodes[this.current.nodes.length - 1];
            t && t.type === `rule` && !t.raws.ownSemicolon && (t.raws.ownSemicolon = this.spaces,
            this.spaces = ``)
        }
    }
    ,
    t.getPosition = function(e) {
        var t = this.input.fromOffset(e);
        return {
            column: t.col,
            line: t.line,
            offset: e
        }
    }
    ,
    t.init = function(e, t) {
        this.current.push(e),
        e.source = {
            input: this.input,
            start: this.getPosition(t)
        },
        e.raws.before = this.spaces,
        this.spaces = ``,
        e.type !== `comment` && (this.semicolon = !1)
    }
    ,
    t.other = function(e) {
        for (var t = !1, n = null, r = !1, i = null, a = [], o = e[1].startsWith(`--`), s = [], c = e; c; ) {
            if (n = c[0],
            s.push(c),
            n === `(` || n === `[`)
                i ||= c,
                a.push(n === `(` ? `)` : `]`);
            else if (o && r && n === `{`)
                i ||= c,
                a.push(`}`);
            else if (a.length === 0)
                if (n === `;`)
                    if (r) {
                        this.decl(s, o);
                        return
                    } else
                        break;
                else if (n === `{`) {
                    this.rule(s);
                    return
                } else if (n === `}`) {
                    this.tokenizer.back(s.pop()),
                    t = !0;
                    break
                } else
                    n === `:` && (r = !0);
            else
                n === a[a.length - 1] && (a.pop(),
                a.length === 0 && (i = null));
            c = this.tokenizer.nextToken()
        }
        if (this.tokenizer.endOfFile() && (t = !0),
        a.length > 0 && this.unclosedBracket(i),
        t && r) {
            if (!o)
                for (; s.length && (c = s[s.length - 1][0],
                !(c !== `space` && c !== `comment`)); )
                    this.tokenizer.back(s.pop());
            this.decl(s, o)
        } else
            this.unknownWord(s)
    }
    ,
    t.parse = function() {
        for (var e; !this.tokenizer.endOfFile(); )
            switch (e = this.tokenizer.nextToken(),
            e[0]) {
            case `space`:
                this.spaces += e[1];
                break;
            case `;`:
                this.freeSemicolon(e);
                break;
            case `}`:
                this.end(e);
                break;
            case `comment`:
                this.comment(e);
                break;
            case `at-word`:
                this.atrule(e);
                break;
            case `{`:
                this.emptyRule(e);
                break;
            default:
                this.other(e);
                break
            }
        this.endFile()
    }
    ,
    t.precheckMissedSemicolon = function() {}
    ,
    t.raw = function(e, t, n, r) {
        for (var i, a, o = n.length, s = ``, c = !0, l, u, d = 0; d < o; d += 1)
            i = n[d],
            a = i[0],
            a === `space` && d === o - 1 && !r ? c = !1 : a === `comment` ? (u = n[d - 1] ? n[d - 1][0] : `empty`,
            l = n[d + 1] ? n[d + 1][0] : `empty`,
            !go[u] && !go[l] ? s.slice(-1) === `,` ? c = !1 : s += i[1] : c = !1) : s += i[1];
        if (!c) {
            var f = n.reduce(function(e, t) {
                return e + t[1]
            }, ``);
            e.raws[t] = {
                raw: f,
                value: s
            }
        }
        e[t] = s
    }
    ,
    t.rule = function(e) {
        e.pop();
        var t = new ho;
        this.init(t, e[0][2]),
        t.raws.between = this.spacesAndCommentsFromEnd(e),
        this.raw(t, `selector`, e),
        this.current = t
    }
    ,
    t.spacesAndCommentsFromEnd = function(e) {
        for (var t, n = ``; e.length && (t = e[e.length - 1][0],
        !(t !== `space` && t !== `comment`)); )
            n = e.pop()[1] + n;
        return n
    }
    ,
    t.spacesAndCommentsFromStart = function(e) {
        for (var t, n = ``; e.length && (t = e[0][0],
        !(t !== `space` && t !== `comment`)); )
            n += e.shift()[1];
        return n
    }
    ,
    t.spacesFromEnd = function(e) {
        for (var t, n = ``; e.length && (t = e[e.length - 1][0],
        t === `space`); )
            n = e.pop()[1] + n;
        return n
    }
    ,
    t.stringFrom = function(e, t) {
        for (var n = ``, r = t; r < e.length; r++)
            n += e[r][1];
        return e.splice(t, e.length - t),
        n
    }
    ,
    t.unclosedBlock = function() {
        var e = this.current.source.start;
        throw this.input.error(`Unclosed block`, e.line, e.column)
    }
    ,
    t.unclosedBracket = function(e) {
        throw this.input.error(`Unclosed bracket`, {
            offset: e[2]
        }, {
            offset: e[2] + 1
        })
    }
    ,
    t.unexpectedClose = function(e) {
        throw this.input.error(`Unexpected }`, {
            offset: e[2]
        }, {
            offset: e[2] + 1
        })
    }
    ,
    t.unknownWord = function(e) {
        throw this.input.error(`Unknown word`, {
            offset: e[0][2]
        }, {
            offset: e[0][2] + e[0][1].length
        })
    }
    ,
    t.unnamedAtrule = function(e, t) {
        throw this.input.error(`At-rule without name`, {
            offset: t[2]
        }, {
            offset: t[2] + t[1].length
        })
    }
    ,
    e
}
)()
  , yo = ma
  , bo = vo
  , xo = Hi;
function So(e, t) {
    var n = new bo(new xo(e,t));
    try {
        n.parse()
    } catch (e) {
        throw e
    }
    return n.root
}
var Co = So;
So.default = So,
yo.registerParse(So);
var wo = $r.isClean
  , To = $r.my
  , Eo = $i
  , Do = oi
  , Oo = ma
  , ko = ya
  , Ao = wa
  , jo = Co
  , Mo = no
  , No = {
    atrule: `AtRule`,
    comment: `Comment`,
    decl: `Declaration`,
    document: `Document`,
    root: `Root`,
    rule: `Rule`
}
  , Po = {
    AtRule: !0,
    AtRuleExit: !0,
    Comment: !0,
    CommentExit: !0,
    Declaration: !0,
    DeclarationExit: !0,
    Document: !0,
    DocumentExit: !0,
    Once: !0,
    OnceExit: !0,
    postcssPlugin: !0,
    prepare: !0,
    Root: !0,
    RootExit: !0,
    Rule: !0,
    RuleExit: !0
}
  , Fo = {
    Once: !0,
    postcssPlugin: !0,
    prepare: !0
}
  , Io = 0;
function Lo(e) {
    return (e === void 0 ? `undefined` : k(e)) === `object` && typeof e.then == `function`
}
function Ro(e) {
    var t = !1
      , n = No[e.type];
    return e.type === `decl` ? t = e.prop.toLowerCase() : e.type === `atrule` && (t = e.name.toLowerCase()),
    t && e.append ? [n, n + `-` + t, Io, n + `Exit`, n + `Exit-` + t] : t ? [n, n + `-` + t, n + `Exit`, n + `Exit-` + t] : e.append ? [n, Io, n + `Exit`] : [n, n + `Exit`]
}
function zo(e) {
    return {
        eventIndex: 0,
        events: e.type === `document` ? [`Document`, Io, `DocumentExit`] : e.type === `root` ? [`Root`, Io, `RootExit`] : Ro(e),
        iterator: 0,
        node: e,
        visitorIndex: 0,
        visitors: []
    }
}
function Bo(e) {
    return e[wo] = !1,
    e.nodes && e.nodes.forEach(function(e) {
        return Bo(e)
    }),
    e
}
var Vo = {}
  , Ho = (function() {
    function e(t, n, r) {
        var i = this;
        this.stringified = !1,
        this.processed = !1;
        var a;
        if ((n === void 0 ? `undefined` : k(n)) === `object` && n !== null && (n.type === `root` || n.type === `document`))
            a = Bo(n);
        else if (O(n, e) || O(n, Ao))
            a = Bo(n.root),
            n.map && (r.map === void 0 && (r.map = {}),
            r.map.inline || (r.map.inline = !1),
            r.map.prev = n.map);
        else {
            var o = jo;
            r.syntax && (o = r.syntax.parse),
            r.parser && (o = r.parser),
            o.parse && (o = o.parse);
            try {
                a = o(n, r)
            } catch (e) {
                this.processed = !0,
                this.error = e
            }
            a && !a[To] && Oo.rebuild(a)
        }
        this.result = new Ao(t,a,r),
        this.helpers = D({}, Vo, {
            postcss: Vo,
            result: this.result
        }),
        this.plugins = this.processor.plugins.map(function(e) {
            return (e === void 0 ? `undefined` : k(e)) === `object` && e.prepare ? D({}, e, e.prepare(i.result)) : e
        })
    }
    var t = e.prototype;
    return t.async = function() {
        return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing ||= this.runAsync(),
        this.processing)
    }
    ,
    t.catch = function(e) {
        return this.async().catch(e)
    }
    ,
    t.finally = function(e) {
        return this.async().then(e, e)
    }
    ,
    t.getAsyncError = function() {
        throw Error(`Use process(css).then(cb) to work with async plugins`)
    }
    ,
    t.handleError = function(e, t) {
        var n = this.result.lastPlugin;
        try {
            t && t.addToError(e),
            this.error = e,
            e.name === `CssSyntaxError` && !e.plugin ? (e.plugin = n.postcssPlugin,
            e.setMessage()) : n.postcssVersion
        } catch {}
        return e
    }
    ,
    t.prepareVisitors = function() {
        var e = this;
        this.listeners = {};
        for (var t = function(t, n, r) {
            e.listeners[n] || (e.listeners[n] = []),
            e.listeners[n].push([t, r])
        }, n = A(this.plugins), r; !(r = n()).done; ) {
            var i = r.value;
            if ((i === void 0 ? `undefined` : k(i)) === `object`)
                for (var a in i) {
                    if (!Po[a] && /^[A-Z]/.test(a))
                        throw Error(`Unknown event ` + a + ` in ` + i.postcssPlugin + `. Try to update PostCSS (` + this.processor.version + ` now).`);
                    if (!Fo[a])
                        if (k(i[a]) === `object`)
                            for (var o in i[a])
                                o === `*` ? t(i, a, i[a][o]) : t(i, a + `-` + o.toLowerCase(), i[a][o]);
                        else
                            typeof i[a] == `function` && t(i, a, i[a])
                }
        }
        this.hasListener = Object.keys(this.listeners).length > 0
    }
    ,
    t.runAsync = function() {
        var e = this;
        return $t(function() {
            var t, n, r, i, a, o, s, c, l, u, d, f;
            return dn(this, function(p) {
                switch (p.label) {
                case 0:
                    e.plugin = 0,
                    t = 0,
                    p.label = 1;
                case 1:
                    if (!(t < e.plugins.length))
                        return [3, 6];
                    if (n = e.plugins[t],
                    r = e.runOnRoot(n),
                    !Lo(r))
                        return [3, 5];
                    p.label = 2;
                case 2:
                    return p.trys.push([2, 4, , 5]),
                    [4, r];
                case 3:
                    return p.sent(),
                    [3, 5];
                case 4:
                    throw i = p.sent(),
                    e.handleError(i);
                case 5:
                    return t++,
                    [3, 1];
                case 6:
                    if (e.prepareVisitors(),
                    !e.hasListener)
                        return [3, 18];
                    a = e.result.root,
                    p.label = 7;
                case 7:
                    if (a[wo])
                        return [3, 14];
                    a[wo] = !0,
                    o = [zo(a)],
                    p.label = 8;
                case 8:
                    if (!(o.length > 0))
                        return [3, 13];
                    if (s = e.visitTick(o),
                    !Lo(s))
                        return [3, 12];
                    p.label = 9;
                case 9:
                    return p.trys.push([9, 11, , 12]),
                    [4, s];
                case 10:
                    return p.sent(),
                    [3, 12];
                case 11:
                    throw c = p.sent(),
                    l = o[o.length - 1].node,
                    e.handleError(c, l);
                case 12:
                    return [3, 8];
                case 13:
                    return [3, 7];
                case 14:
                    if (!e.listeners.OnceExit)
                        return [3, 18];
                    u = function() {
                        var t, n, r, i, o;
                        return dn(this, function(s) {
                            switch (s.label) {
                            case 0:
                                t = f.value,
                                n = t[0],
                                r = t[1],
                                e.result.lastPlugin = n,
                                s.label = 1;
                            case 1:
                                return s.trys.push([1, 6, , 7]),
                                a.type === `document` ? (i = a.nodes.map(function(t) {
                                    return r(t, e.helpers)
                                }),
                                [4, Promise.all(i)]) : [3, 3];
                            case 2:
                                return s.sent(),
                                [3, 5];
                            case 3:
                                return [4, r(a, e.helpers)];
                            case 4:
                                s.sent(),
                                s.label = 5;
                            case 5:
                                return [3, 7];
                            case 6:
                                throw o = s.sent(),
                                e.handleError(o);
                            case 7:
                                return [2]
                            }
                        })
                    }
                    ,
                    d = A(e.listeners.OnceExit),
                    p.label = 15;
                case 15:
                    return (f = d()).done ? [3, 18] : [5, fn(u())];
                case 16:
                    p.sent(),
                    p.label = 17;
                case 17:
                    return [3, 15];
                case 18:
                    return e.processed = !0,
                    [2, e.stringify()]
                }
            })
        })()
    }
    ,
    t.runOnRoot = function(e) {
        var t = this;
        this.result.lastPlugin = e;
        try {
            if ((e === void 0 ? `undefined` : k(e)) === `object` && e.Once) {
                if (this.result.root.type === `document`) {
                    var n = this.result.root.nodes.map(function(n) {
                        return e.Once(n, t.helpers)
                    });
                    return Lo(n[0]) ? Promise.all(n) : n
                }
                return e.Once(this.result.root, this.helpers)
            } else if (typeof e == `function`)
                return e(this.result.root, this.result)
        } catch (e) {
            throw this.handleError(e)
        }
    }
    ,
    t.stringify = function() {
        if (this.error)
            throw this.error;
        if (this.stringified)
            return this.result;
        this.stringified = !0,
        this.sync();
        var e = this.result.opts
          , t = Do;
        e.syntax && (t = e.syntax.stringify),
        e.stringifier && (t = e.stringifier),
        t.stringify && (t = t.stringify);
        var n = new Eo(t,this.result.root,this.result.opts).generate();
        return this.result.css = n[0],
        this.result.map = n[1],
        this.result
    }
    ,
    t.sync = function() {
        if (this.error)
            throw this.error;
        if (this.processed)
            return this.result;
        if (this.processed = !0,
        this.processing)
            throw this.getAsyncError();
        for (var e = A(this.plugins), t; !(t = e()).done; ) {
            var n = t.value;
            if (Lo(this.runOnRoot(n)))
                throw this.getAsyncError()
        }
        if (this.prepareVisitors(),
        this.hasListener) {
            for (var r = this.result.root; !r[wo]; )
                r[wo] = !0,
                this.walkSync(r);
            if (this.listeners.OnceExit)
                if (r.type === `document`)
                    for (var i = A(r.nodes), a; !(a = i()).done; ) {
                        var o = a.value;
                        this.visitSync(this.listeners.OnceExit, o)
                    }
                else
                    this.visitSync(this.listeners.OnceExit, r)
        }
        return this.result
    }
    ,
    t.then = function(e, t) {
        return this.async().then(e, t)
    }
    ,
    t.toString = function() {
        return this.css
    }
    ,
    t.visitSync = function(e, t) {
        for (var n = A(e), r; !(r = n()).done; ) {
            var i = r.value
              , a = i[0]
              , o = i[1];
            this.result.lastPlugin = a;
            var s = void 0;
            try {
                s = o(t, this.helpers)
            } catch (e) {
                throw this.handleError(e, t.proxyOf)
            }
            if (t.type !== `root` && t.type !== `document` && !t.parent)
                return !0;
            if (Lo(s))
                throw this.getAsyncError()
        }
    }
    ,
    t.visitTick = function(e) {
        var t = e[e.length - 1]
          , n = t.node
          , r = t.visitors;
        if (n.type !== `root` && n.type !== `document` && !n.parent) {
            e.pop();
            return
        }
        if (r.length > 0 && t.visitorIndex < r.length) {
            var i = r[t.visitorIndex]
              , a = i[0]
              , o = i[1];
            t.visitorIndex += 1,
            t.visitorIndex === r.length && (t.visitors = [],
            t.visitorIndex = 0),
            this.result.lastPlugin = a;
            try {
                return o(n.toProxy(), this.helpers)
            } catch (e) {
                throw this.handleError(e, n)
            }
        }
        if (t.iterator !== 0) {
            for (var s = t.iterator, c; c = n.nodes[n.indexes[s]]; )
                if (n.indexes[s] += 1,
                !c[wo]) {
                    c[wo] = !0,
                    e.push(zo(c));
                    return
                }
            t.iterator = 0,
            delete n.indexes[s]
        }
        for (var l = t.events; t.eventIndex < l.length; ) {
            var u = l[t.eventIndex];
            if (t.eventIndex += 1,
            u === Io) {
                n.nodes && n.nodes.length && (n[wo] = !0,
                t.iterator = n.getIterator());
                return
            } else if (this.listeners[u]) {
                t.visitors = this.listeners[u];
                return
            }
        }
        e.pop()
    }
    ,
    t.walkSync = function(e) {
        var t = this;
        e[wo] = !0;
        for (var n = A(Ro(e)), r; !(r = n()).done; ) {
            var i = r.value;
            if (i === Io)
                e.nodes && e.each(function(e) {
                    e[wo] || t.walkSync(e)
                });
            else {
                var a = this.listeners[i];
                if (a && this.visitSync(a, e.toProxy()))
                    return
            }
        }
    }
    ,
    t.warnings = function() {
        return this.sync().warnings()
    }
    ,
    E(e, [{
        key: `content`,
        get: function() {
            return this.stringify().content
        }
    }, {
        key: `css`,
        get: function() {
            return this.stringify().css
        }
    }, {
        key: `map`,
        get: function() {
            return this.stringify().map
        }
    }, {
        key: `messages`,
        get: function() {
            return this.sync().messages
        }
    }, {
        key: `opts`,
        get: function() {
            return this.result.opts
        }
    }, {
        key: `processor`,
        get: function() {
            return this.result.processor
        }
    }, {
        key: `root`,
        get: function() {
            return this.sync().root
        }
    }, {
        key: Symbol.toStringTag,
        get: function() {
            return `LazyResult`
        }
    }]),
    e
}
)();
Ho.registerPostcss = function(e) {
    Vo = e
}
;
var Uo = Ho;
Ho.default = Ho,
Mo.registerLazyResult(Ho),
ko.registerLazyResult(Ho);
var Wo = $i
  , Go = oi
  , Ko = Co
  , qo = wa
  , Jo = (function() {
    function e(e, t, n) {
        t = t.toString(),
        this.stringified = !1,
        this._processor = e,
        this._css = t,
        this._opts = n,
        this._map = void 0;
        var r, i = Go;
        this.result = new qo(this._processor,r,this._opts),
        this.result.css = t;
        var a = this;
        Object.defineProperty(this.result, "root", {
            get: function() {
                return a.root
            }
        });
        var o = new Wo(i,r,this._opts,t);
        if (o.isMap()) {
            var s = o.generate()
              , c = s[0]
              , l = s[1];
            c && (this.result.css = c),
            l && (this.result.map = l)
        } else
            o.clearAnnotation(),
            this.result.css = o.css
    }
    var t = e.prototype;
    return t.async = function() {
        return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
    }
    ,
    t.catch = function(e) {
        return this.async().catch(e)
    }
    ,
    t.finally = function(e) {
        return this.async().then(e, e)
    }
    ,
    t.sync = function() {
        if (this.error)
            throw this.error;
        return this.result
    }
    ,
    t.then = function(e, t) {
        return this.async().then(e, t)
    }
    ,
    t.toString = function() {
        return this._css
    }
    ,
    t.warnings = function() {
        return []
    }
    ,
    E(e, [{
        key: `content`,
        get: function() {
            return this.result.css
        }
    }, {
        key: `css`,
        get: function() {
            return this.result.css
        }
    }, {
        key: `map`,
        get: function() {
            return this.result.map
        }
    }, {
        key: `messages`,
        get: function() {
            return []
        }
    }, {
        key: `opts`,
        get: function() {
            return this.result.opts
        }
    }, {
        key: `processor`,
        get: function() {
            return this.result.processor
        }
    }, {
        key: `root`,
        get: function() {
            if (this._root)
                return this._root;
            var e, t = Ko;
            try {
                e = t(this._css, this._opts)
            } catch (e) {
                this.error = e
            }
            if (this.error)
                throw this.error;
            return this._root = e,
            e
        }
    }, {
        key: Symbol.toStringTag,
        get: function() {
            return `NoWorkResult`
        }
    }]),
    e
}
)()
  , Yo = Jo;
Jo.default = Jo;
var Xo = Yo
  , Zo = Uo
  , Qo = ya
  , $o = no
  , es = (function() {
    function e(e) {
        e === void 0 && (e = []),
        this.version = `8.4.38`,
        this.plugins = this.normalize(e)
    }
    var t = e.prototype;
    return t.normalize = function(e) {
        for (var t = [], n = A(e), r; !(r = n()).done; ) {
            var i = r.value;
            if (i.postcss === !0 ? i = i() : i.postcss && (i = i.postcss),
            (i === void 0 ? `undefined` : k(i)) === `object` && Array.isArray(i.plugins))
                t = t.concat(i.plugins);
            else if ((i === void 0 ? `undefined` : k(i)) === `object` && i.postcssPlugin)
                t.push(i);
            else if (typeof i == `function`)
                t.push(i);
            else if (!((i === void 0 ? `undefined` : k(i)) === `object` && (i.parse || i.stringify)))
                throw Error(i + ` is not a PostCSS plugin`)
        }
        return t
    }
    ,
    t.process = function(e, t) {
        return t === void 0 && (t = {}),
        !this.plugins.length && !t.parser && !t.stringifier && !t.syntax ? new Xo(this,e,t) : new Zo(this,e,t)
    }
    ,
    t.use = function(e) {
        return this.plugins = this.plugins.concat(this.normalize([e])),
        this
    }
    ,
    e
}
)()
  , ts = es;
es.default = es,
$o.registerProcessor(es),
Qo.registerProcessor(es);
var ns = gi
  , rs = Di
  , is = ta
  , as = Za
  , os = Hi
  , ss = no
  , cs = co;
function ls(e, t) {
    if (Array.isArray(e))
        return e.map(function(e) {
            return ls(e)
        });
    var n = e.inputs
      , r = on(e, [`inputs`]);
    if (n) {
        t = [];
        for (var i = A(n), a; !(a = i()).done; ) {
            var o = a.value
              , s = D({}, o, {
                __proto__: os.prototype
            });
            s.map &&= D({}, s.map, {
                __proto__: rs.prototype
            }),
            t.push(s)
        }
    }
    if (r.nodes &&= e.nodes.map(function(e) {
        return ls(e, t)
    }),
    r.source) {
        var c = r.source
          , l = c.inputId;
        r.source = on(c, [`inputId`]),
        l != null && (r.source.input = t[l])
    }
    if (r.type === `root`)
        return new ss(r);
    if (r.type === `decl`)
        return new ns(r);
    if (r.type === `rule`)
        return new cs(r);
    if (r.type === `comment`)
        return new is(r);
    if (r.type === `atrule`)
        return new as(r);
    throw Error(`Unknown node type: ` + e.type)
}
var us = ls;
ls.default = ls;
var ds = Qr
  , fs = gi
  , ps = Uo
  , ms = ma
  , hs = ts
  , gs = oi
  , _s = us
  , vs = ya
  , ys = xa
  , bs = ta
  , xs = Za
  , Ss = wa
  , Cs = Hi
  , ws = Co
  , Ts = io
  , Es = co
  , Ds = no
  , Os = mi;
function P() {
    var e = [...arguments];
    return e.length === 1 && Array.isArray(e[0]) && (e = e[0]),
    new hs(e)
}
P.plugin = function(e, t) {
    var n = !1;
    function r() {
        var r = [...arguments];
        console && console.warn && !n && (n = !0,
        {}.LANG && {}.LANG.startsWith(`cn`));
        var i = t.apply(void 0, [].concat(r));
        return i.postcssPlugin = e,
        i.postcssVersion = new hs().version,
        i
    }
    var i;
    return Object.defineProperty(r, "postcss", {
        get: function() {
            return i ||= r(),
            i
        }
    }),
    r.process = function(e, t, n) {
        return P([r(n)]).process(e, t)
    }
    ,
    r
}
,
P.stringify = gs,
P.parse = ws,
P.fromJSON = _s,
P.list = Ts,
P.comment = function(e) {
    return new bs(e)
}
,
P.atRule = function(e) {
    return new xs(e)
}
,
P.decl = function(e) {
    return new fs(e)
}
,
P.rule = function(e) {
    return new Es(e)
}
,
P.root = function(e) {
    return new Ds(e)
}
,
P.document = function(e) {
    return new vs(e)
}
,
P.CssSyntaxError = ds,
P.Declaration = fs,
P.Container = ms,
P.Processor = hs,
P.Document = vs,
P.Comment = bs,
P.Warning = ys,
P.AtRule = xs,
P.Result = Ss,
P.Input = Cs,
P.Rule = Es,
P.Root = Ds,
P.Node = Os,
ps.registerPostcss(P);
var ks = P;
P.default = P;
var As = Ur(ks);
As.stringify,
As.fromJSON,
As.plugin,
As.parse,
As.list,
As.document,
As.comment,
As.atRule,
As.rule,
As.decl,
As.root,
As.CssSyntaxError,
As.Declaration,
As.Container,
As.Processor,
As.Document,
As.Comment,
As.Warning,
As.AtRule,
As.Result,
As.Input,
As.Rule,
As.Root,
As.Node;
var js = Object.defineProperty
  , Ms = function(e, t, n) {
    return t in e ? js(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
    }) : e[t] = n
}
  , Ns = function(e, t, n) {
    return Ms(e, (t === void 0 ? `undefined` : k(t)) === `symbol` ? t : t + ``, n)
};
function Ps(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, `default`) ? e.default : e
}
function Fs(e) {
    if (e.__esModule)
        return e;
    var t = e.default;
    if (typeof t == `function`) {
        var n = function e() {
            return O(this, e) ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments)
        };
        n.prototype = t.prototype
    } else
        n = {};
    return Object.defineProperty(n, "__esModule", {
        value: !0
    }),
    Object.keys(e).forEach(function(t) {
        var r = Object.getOwnPropertyDescriptor(e, t);
        Object.defineProperty(n, t, r.get ? r : {
            enumerable: !0,
            get: function() {
                return e[t]
            }
        })
    }),
    n
}
var Is = {
    exports: {}
}
  , F = String
  , Ls = function() {
    return {
        isColorSupported: !1,
        reset: F,
        bold: F,
        dim: F,
        italic: F,
        underline: F,
        inverse: F,
        hidden: F,
        strikethrough: F,
        black: F,
        red: F,
        green: F,
        yellow: F,
        blue: F,
        magenta: F,
        cyan: F,
        white: F,
        gray: F,
        bgBlack: F,
        bgRed: F,
        bgGreen: F,
        bgYellow: F,
        bgBlue: F,
        bgMagenta: F,
        bgCyan: F,
        bgWhite: F
    }
};
Is.exports = Ls(),
Is.exports.createColors = Ls;
var Rs = Is.exports
  , zs = Fs(Object.freeze(Object.defineProperty({
    __proto__: null,
    default: {}
}, Symbol.toStringTag, {
    value: `Module`
})))
  , Bs = Rs
  , Vs = zs
  , Hs = (function(e) {
    rn(t, e);
    function t(n, r, i, a, o, s) {
        var c = e.call(this, n) || this;
        return c.name = `CssSyntaxError`,
        c.reason = n,
        o && (c.file = o),
        a && (c.source = a),
        s && (c.plugin = s),
        r !== void 0 && i !== void 0 && (typeof r == `number` ? (c.line = r,
        c.column = i) : (c.line = r.line,
        c.column = r.column,
        c.endLine = i.line,
        c.endColumn = i.column)),
        c.setMessage(),
        Error.captureStackTrace && Error.captureStackTrace(c, t),
        c
    }
    var n = t.prototype;
    return n.setMessage = function() {
        this.message = this.plugin ? this.plugin + `: ` : ``,
        this.message += this.file ? this.file : `<css input>`,
        this.line !== void 0 && (this.message += `:` + this.line + `:` + this.column),
        this.message += `: ` + this.reason
    }
    ,
    n.showSourceCode = function(e) {
        var t = this;
        if (!this.source)
            return ``;
        var n = this.source;
        e ??= Bs.isColorSupported,
        Vs && e && (n = Vs(n));
        var r = n.split(/\r?\n/), i = Math.max(this.line - 3, 0), a = Math.min(this.line + 2, r.length), o = String(a).length, s, c;
        if (e) {
            var l = Bs.createColors(!0)
              , u = l.bold
              , d = l.gray
              , f = l.red;
            s = function(e) {
                return u(f(e))
            }
            ,
            c = function(e) {
                return d(e)
            }
        } else
            s = c = function(e) {
                return e
            }
            ;
        return r.slice(i, a).map(function(e, n) {
            var r = i + 1 + n
              , a = ` ` + (` ` + r).slice(-o) + ` | `;
            if (r === t.line) {
                var l = c(a.replace(/\d/g, ` `)) + e.slice(0, t.column - 1).replace(/[^\t]/g, ` `);
                return s(`>`) + c(a) + e + `
 ` + l + s(`^`)
            }
            return ` ` + c(a) + e
        }).join(`
`)
    }
    ,
    n.toString = function() {
        var e = this.showSourceCode();
        return e &&= `

` + e + `
`,
        this.name + `: ` + this.message + e
    }
    ,
    t
}
)(ln(Error))
  , Us = Hs;
Hs.default = Hs;
var Ws = {};
Ws.isClean = Symbol(`isClean`),
Ws.my = Symbol(`my`);
var Gs = {
    after: `
`,
    beforeClose: `
`,
    beforeComment: `
`,
    beforeDecl: `
`,
    beforeOpen: ` `,
    beforeRule: `
`,
    colon: `: `,
    commentLeft: ` `,
    commentRight: ` `,
    emptyBody: ``,
    indent: `    `,
    semicolon: !1
};
function Ks(e) {
    return e[0].toUpperCase() + e.slice(1)
}
var qs = (function() {
    function e(e) {
        this.builder = e
    }
    var t = e.prototype;
    return t.atrule = function(e, t) {
        var n = `@` + e.name
          , r = e.params ? this.rawValue(e, `params`) : ``;
        if (e.raws.afterName === void 0 ? r && (n += ` `) : n += e.raws.afterName,
        e.nodes)
            this.block(e, n + r);
        else {
            var i = (e.raws.between || ``) + (t ? `;` : ``);
            this.builder(n + r + i, e)
        }
    }
    ,
    t.beforeAfter = function(e, t) {
        for (var n = e.type === `decl` ? this.raw(e, null, `beforeDecl`) : e.type === `comment` ? this.raw(e, null, `beforeComment`) : t === `before` ? this.raw(e, null, `beforeRule`) : this.raw(e, null, `beforeClose`), r = e.parent, i = 0; r && r.type !== `root`; )
            i += 1,
            r = r.parent;
        if (n.includes(`
`)) {
            var a = this.raw(e, null, `indent`);
            if (a.length)
                for (var o = 0; o < i; o++)
                    n += a
        }
        return n
    }
    ,
    t.block = function(e, t) {
        var n = this.raw(e, `between`, `beforeOpen`);
        this.builder(t + n + `{`, e, `start`);
        var r;
        e.nodes && e.nodes.length ? (this.body(e),
        r = this.raw(e, `after`)) : r = this.raw(e, `after`, `emptyBody`),
        r && this.builder(r),
        this.builder(`}`, e, `end`)
    }
    ,
    t.body = function(e) {
        for (var t = e.nodes.length - 1; t > 0 && e.nodes[t].type === `comment`; )
            --t;
        for (var n = this.raw(e, `semicolon`), r = 0; r < e.nodes.length; r++) {
            var i = e.nodes[r]
              , a = this.raw(i, `before`);
            a && this.builder(a),
            this.stringify(i, t !== r || n)
        }
    }
    ,
    t.comment = function(e) {
        var t = this.raw(e, `left`, `commentLeft`)
          , n = this.raw(e, `right`, `commentRight`);
        this.builder(`/*` + t + e.text + n + `*/`, e)
    }
    ,
    t.decl = function(e, t) {
        var n = this.raw(e, `between`, `colon`)
          , r = e.prop + n + this.rawValue(e, `value`);
        e.important && (r += e.raws.important || ` !important`),
        t && (r += `;`),
        this.builder(r, e)
    }
    ,
    t.document = function(e) {
        this.body(e)
    }
    ,
    t.raw = function(e, t, n) {
        var r;
        if (n ||= t,
        t && (r = e.raws[t],
        r !== void 0))
            return r;
        var i = e.parent;
        if (n === `before` && (!i || i.type === `root` && i.first === e || i && i.type === `document`))
            return ``;
        if (!i)
            return Gs[n];
        var a = e.root();
        if (a.rawCache ||= {},
        a.rawCache[n] !== void 0)
            return a.rawCache[n];
        if (n === `before` || n === `after`)
            return this.beforeAfter(e, n);
        var o = `raw` + Ks(n);
        return this[o] ? r = this[o](a, e) : a.walk(function(e) {
            if (r = e.raws[t],
            r !== void 0)
                return !1
        }),
        r === void 0 && (r = Gs[n]),
        a.rawCache[n] = r,
        r
    }
    ,
    t.rawBeforeClose = function(e) {
        var t;
        return e.walk(function(e) {
            if (e.nodes && e.nodes.length > 0 && e.raws.after !== void 0)
                return t = e.raws.after,
                t.includes(`
`) && (t = t.replace(/[^\n]+$/, ``)),
                !1
        }),
        t &&= t.replace(/\S/g, ``),
        t
    }
    ,
    t.rawBeforeComment = function(e, t) {
        var n;
        return e.walkComments(function(e) {
            if (e.raws.before !== void 0)
                return n = e.raws.before,
                n.includes(`
`) && (n = n.replace(/[^\n]+$/, ``)),
                !1
        }),
        n === void 0 ? n = this.raw(t, null, `beforeDecl`) : n &&= n.replace(/\S/g, ``),
        n
    }
    ,
    t.rawBeforeDecl = function(e, t) {
        var n;
        return e.walkDecls(function(e) {
            if (e.raws.before !== void 0)
                return n = e.raws.before,
                n.includes(`
`) && (n = n.replace(/[^\n]+$/, ``)),
                !1
        }),
        n === void 0 ? n = this.raw(t, null, `beforeRule`) : n &&= n.replace(/\S/g, ``),
        n
    }
    ,
    t.rawBeforeOpen = function(e) {
        var t;
        return e.walk(function(e) {
            if (e.type !== `decl` && (t = e.raws.between,
            t !== void 0))
                return !1
        }),
        t
    }
    ,
    t.rawBeforeRule = function(e) {
        var t;
        return e.walk(function(n) {
            if (n.nodes && (n.parent !== e || e.first !== n) && n.raws.before !== void 0)
                return t = n.raws.before,
                t.includes(`
`) && (t = t.replace(/[^\n]+$/, ``)),
                !1
        }),
        t &&= t.replace(/\S/g, ``),
        t
    }
    ,
    t.rawColon = function(e) {
        var t;
        return e.walkDecls(function(e) {
            if (e.raws.between !== void 0)
                return t = e.raws.between.replace(/[^\s:]/g, ``),
                !1
        }),
        t
    }
    ,
    t.rawEmptyBody = function(e) {
        var t;
        return e.walk(function(e) {
            if (e.nodes && e.nodes.length === 0 && (t = e.raws.after,
            t !== void 0))
                return !1
        }),
        t
    }
    ,
    t.rawIndent = function(e) {
        if (e.raws.indent)
            return e.raws.indent;
        var t;
        return e.walk(function(n) {
            var r = n.parent;
            if (r && r !== e && r.parent && r.parent === e && n.raws.before !== void 0) {
                var i = n.raws.before.split(`
`);
                return t = i[i.length - 1],
                t = t.replace(/\S/g, ``),
                !1
            }
        }),
        t
    }
    ,
    t.rawSemicolon = function(e) {
        var t;
        return e.walk(function(e) {
            if (e.nodes && e.nodes.length && e.last.type === `decl` && (t = e.raws.semicolon,
            t !== void 0))
                return !1
        }),
        t
    }
    ,
    t.rawValue = function(e, t) {
        var n = e[t]
          , r = e.raws[t];
        return r && r.value === n ? r.raw : n
    }
    ,
    t.root = function(e) {
        this.body(e),
        e.raws.after && this.builder(e.raws.after)
    }
    ,
    t.rule = function(e) {
        this.block(e, this.rawValue(e, `selector`)),
        e.raws.ownSemicolon && this.builder(e.raws.ownSemicolon, e, `end`)
    }
    ,
    t.stringify = function(e, t) {
        if (!this[e.type])
            throw Error(`Unknown AST node type ` + e.type + `. Maybe you need to change PostCSS stringifier.`);
        this[e.type](e, t)
    }
    ,
    e
}
)()
  , Js = qs;
qs.default = qs;
var Ys = Js;
function Xs(e, t) {
    new Ys(t).stringify(e)
}
var Zs = Xs;
Xs.default = Xs;
var Qs = Ws.isClean
  , $s = Ws.my
  , ec = Us
  , tc = Js
  , nc = Zs;
function rc(e, t) {
    var n = new e.constructor;
    for (var r in e)
        if (Object.prototype.hasOwnProperty.call(e, r) && r !== `proxyCache`) {
            var i = e[r]
              , a = i === void 0 ? `undefined` : k(i);
            r === `parent` && a === `object` ? t && (n[r] = t) : r === `source` ? n[r] = i : Array.isArray(i) ? n[r] = i.map(function(e) {
                return rc(e, n)
            }) : (a === `object` && i !== null && (i = rc(i)),
            n[r] = i)
        }
    return n
}
var ic = (function() {
    function e(e) {
        for (var t in e === void 0 && (e = {}),
        this.raws = {},
        this[Qs] = !1,
        this[$s] = !0,
        e)
            if (t === `nodes`) {
                this.nodes = [];
                for (var n = A(e[t]), r; !(r = n()).done; ) {
                    var i = r.value;
                    typeof i.clone == `function` ? this.append(i.clone()) : this.append(i)
                }
            } else
                this[t] = e[t]
    }
    var t = e.prototype;
    return t.addToError = function(e) {
        if (e.postcssNode = this,
        e.stack && this.source && /\n\s{4}at /.test(e.stack)) {
            var t = this.source;
            e.stack = e.stack.replace(/\n\s{4}at /, `$&` + t.input.from + `:` + t.start.line + `:` + t.start.column + `$&`)
        }
        return e
    }
    ,
    t.after = function(e) {
        return this.parent.insertAfter(this, e),
        this
    }
    ,
    t.assign = function(e) {
        for (var t in e === void 0 && (e = {}),
        e)
            this[t] = e[t];
        return this
    }
    ,
    t.before = function(e) {
        return this.parent.insertBefore(this, e),
        this
    }
    ,
    t.cleanRaws = function(e) {
        delete this.raws.before,
        delete this.raws.after,
        e || delete this.raws.between
    }
    ,
    t.clone = function(e) {
        e === void 0 && (e = {});
        var t = rc(this);
        for (var n in e)
            t[n] = e[n];
        return t
    }
    ,
    t.cloneAfter = function(e) {
        e === void 0 && (e = {});
        var t = this.clone(e);
        return this.parent.insertAfter(this, t),
        t
    }
    ,
    t.cloneBefore = function(e) {
        e === void 0 && (e = {});
        var t = this.clone(e);
        return this.parent.insertBefore(this, t),
        t
    }
    ,
    t.error = function(e, t) {
        if (t === void 0 && (t = {}),
        this.source) {
            var n = this.rangeBy(t)
              , r = n.end
              , i = n.start;
            return this.source.input.error(e, {
                column: i.column,
                line: i.line
            }, {
                column: r.column,
                line: r.line
            }, t)
        }
        return new ec(e)
    }
    ,
    t.getProxyProcessor = function() {
        return {
            get: function(e, t) {
                return t === `proxyOf` ? e : t === `root` ? function() {
                    return e.root().toProxy()
                }
                : e[t]
            },
            set: function(e, t, n) {
                return e[t] === n ? !0 : (e[t] = n,
                (t === `prop` || t === `value` || t === `name` || t === `params` || t === `important` || t === `text`) && e.markDirty(),
                !0)
            }
        }
    }
    ,
    t.markDirty = function() {
        if (this[Qs]) {
            this[Qs] = !1;
            for (var e = this; e = e.parent; )
                e[Qs] = !1
        }
    }
    ,
    t.next = function() {
        if (this.parent) {
            var e = this.parent.index(this);
            return this.parent.nodes[e + 1]
        }
    }
    ,
    t.positionBy = function(e, t) {
        var n = this.source.start;
        if (e.index)
            n = this.positionInside(e.index, t);
        else if (e.word) {
            t = this.toString();
            var r = t.indexOf(e.word);
            r !== -1 && (n = this.positionInside(r, t))
        }
        return n
    }
    ,
    t.positionInside = function(e, t) {
        for (var n = t || this.toString(), r = this.source.start.column, i = this.source.start.line, a = 0; a < e; a++)
            n[a] === `
` ? (r = 1,
            i += 1) : r += 1;
        return {
            column: r,
            line: i
        }
    }
    ,
    t.prev = function() {
        if (this.parent) {
            var e = this.parent.index(this);
            return this.parent.nodes[e - 1]
        }
    }
    ,
    t.rangeBy = function(e) {
        var t = {
            column: this.source.start.column,
            line: this.source.start.line
        }
          , n = this.source.end ? {
            column: this.source.end.column + 1,
            line: this.source.end.line
        } : {
            column: t.column + 1,
            line: t.line
        };
        if (e.word) {
            var r = this.toString()
              , i = r.indexOf(e.word);
            i !== -1 && (t = this.positionInside(i, r),
            n = this.positionInside(i + e.word.length, r))
        } else
            e.start ? t = {
                column: e.start.column,
                line: e.start.line
            } : e.index && (t = this.positionInside(e.index)),
            e.end ? n = {
                column: e.end.column,
                line: e.end.line
            } : typeof e.endIndex == `number` ? n = this.positionInside(e.endIndex) : e.index && (n = this.positionInside(e.index + 1));
        return (n.line < t.line || n.line === t.line && n.column <= t.column) && (n = {
            column: t.column + 1,
            line: t.line
        }),
        {
            end: n,
            start: t
        }
    }
    ,
    t.raw = function(e, t) {
        return new tc().raw(this, e, t)
    }
    ,
    t.remove = function() {
        return this.parent && this.parent.removeChild(this),
        this.parent = void 0,
        this
    }
    ,
    t.replaceWith = function() {
        var e = [...arguments];
        if (this.parent) {
            for (var t = this, n = !1, r = A(e), i; !(i = r()).done; ) {
                var a = i.value;
                a === this ? n = !0 : n ? (this.parent.insertAfter(t, a),
                t = a) : this.parent.insertBefore(t, a)
            }
            n || this.remove()
        }
        return this
    }
    ,
    t.root = function() {
        for (var e = this; e.parent && e.parent.type !== `document`; )
            e = e.parent;
        return e
    }
    ,
    t.toJSON = function(e, t) {
        var n = {}
          , r = t == null;
        t ||= new Map;
        var i = 0;
        for (var a in this)
            if (Object.prototype.hasOwnProperty.call(this, a) && !(a === `parent` || a === `proxyCache`)) {
                var o = this[a];
                if (Array.isArray(o))
                    n[a] = o.map(function(e) {
                        return (e === void 0 ? `undefined` : k(e)) === `object` && e.toJSON ? e.toJSON(null, t) : e
                    });
                else if ((o === void 0 ? `undefined` : k(o)) === `object` && o.toJSON)
                    n[a] = o.toJSON(null, t);
                else if (a === `source`) {
                    var s = t.get(o.input);
                    s ?? (s = i,
                    t.set(o.input, i),
                    i++),
                    n[a] = {
                        end: o.end,
                        inputId: s,
                        start: o.start
                    }
                } else
                    n[a] = o
            }
        return r && (n.inputs = [].concat(t.keys()).map(function(e) {
            return e.toJSON()
        })),
        n
    }
    ,
    t.toProxy = function() {
        return this.proxyCache ||= new Proxy(this,this.getProxyProcessor()),
        this.proxyCache
    }
    ,
    t.toString = function(e) {
        e === void 0 && (e = nc),
        e.stringify && (e = e.stringify);
        var t = ``;
        return e(this, function(e) {
            t += e
        }),
        t
    }
    ,
    t.warn = function(e, t, n) {
        var r = {
            node: this
        };
        for (var i in n)
            r[i] = n[i];
        return e.warn(t, r)
    }
    ,
    E(e, [{
        key: `proxyOf`,
        get: function() {
            return this
        }
    }]),
    e
}
)()
  , ac = ic;
ic.default = ic;
var oc = (function(e) {
    rn(t, e);
    function t(t) {
        var n;
        return t && t.value !== void 0 && typeof t.value != `string` && (t = D({}, t, {
            value: String(t.value)
        })),
        n = e.call(this, t) || this,
        n.type = `decl`,
        n
    }
    return E(t, [{
        key: `variable`,
        get: function() {
            return this.prop.startsWith(`--`) || this.prop[0] === `$`
        }
    }]),
    t
}
)(ac)
  , sc = oc;
oc.default = oc;
var cc = `useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict`
  , lc = {
    nanoid: function(e) {
        e === void 0 && (e = 21);
        for (var t = ``, n = e; n--; )
            t += cc[Math.random() * 64 | 0];
        return t
    }
}
  , uc = zs.SourceMapConsumer
  , dc = zs.SourceMapGenerator
  , fc = zs.existsSync
  , pc = zs.readFileSync
  , mc = zs.dirname
  , hc = zs.join;
function gc(e) {
    return Buffer ? Buffer.from(e, `base64`).toString() : window.atob(e)
}
var _c = (function() {
    function e(e, t) {
        if (t.map !== !1) {
            this.loadAnnotation(e),
            this.inline = this.startWith(this.annotation, `data:`);
            var n = t.map ? t.map.prev : void 0
              , r = this.loadMap(t.from, n);
            !this.mapFile && t.from && (this.mapFile = t.from),
            this.mapFile && (this.root = mc(this.mapFile)),
            r && (this.text = r)
        }
    }
    var t = e.prototype;
    return t.consumer = function() {
        return this.consumerCache ||= new uc(this.text),
        this.consumerCache
    }
    ,
    t.decodeInline = function(e) {
        var t = /^data:application\/json;charset=utf-?8;base64,/
          , n = /^data:application\/json;base64,/;
        if (/^data:application\/json;charset=utf-?8,/.test(e) || /^data:application\/json,/.test(e))
            return decodeURIComponent(e.substr(RegExp.lastMatch.length));
        if (t.test(e) || n.test(e))
            return gc(e.substr(RegExp.lastMatch.length));
        var r = e.match(/data:application\/json;([^,]+),/)[1];
        throw Error(`Unsupported source map encoding ` + r)
    }
    ,
    t.getAnnotationURL = function(e) {
        return e.replace(/^\/\*\s*# sourceMappingURL=/, ``).trim()
    }
    ,
    t.isMap = function(e) {
        return (e === void 0 ? `undefined` : k(e)) === `object` ? typeof e.mappings == `string` || typeof e._mappings == `string` || Array.isArray(e.sections) : !1
    }
    ,
    t.loadAnnotation = function(e) {
        var t = e.match(/\/\*\s*# sourceMappingURL=/gm);
        if (t) {
            var n = e.lastIndexOf(t.pop())
              , r = e.indexOf(`*/`, n);
            n > -1 && r > -1 && (this.annotation = this.getAnnotationURL(e.substring(n, r)))
        }
    }
    ,
    t.loadFile = function(e) {
        if (this.root = mc(e),
        fc(e))
            return this.mapFile = e,
            pc(e, `utf-8`).toString().trim()
    }
    ,
    t.loadMap = function(e, t) {
        if (t === !1)
            return !1;
        if (t) {
            if (typeof t == `string`)
                return t;
            if (typeof t == `function`) {
                var n = t(e);
                if (n) {
                    var r = this.loadFile(n);
                    if (!r)
                        throw Error(`Unable to load previous source map: ` + n.toString());
                    return r
                }
            } else if (O(t, uc))
                return dc.fromSourceMap(t).toString();
            else if (O(t, dc))
                return t.toString();
            else if (this.isMap(t))
                return JSON.stringify(t);
            else
                throw Error(`Unsupported previous source map format: ` + t.toString())
        } else if (this.inline)
            return this.decodeInline(this.annotation);
        else if (this.annotation) {
            var i = this.annotation;
            return e && (i = hc(mc(e), i)),
            this.loadFile(i)
        }
    }
    ,
    t.startWith = function(e, t) {
        return e ? e.substr(0, t.length) === t : !1
    }
    ,
    t.withContent = function() {
        return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
    }
    ,
    e
}
)()
  , vc = _c;
_c.default = _c;
var yc = zs.SourceMapConsumer
  , bc = zs.SourceMapGenerator
  , xc = zs.fileURLToPath
  , Sc = zs.pathToFileURL
  , Cc = zs.isAbsolute
  , wc = zs.resolve
  , Tc = lc.nanoid
  , Ec = zs
  , Dc = Us
  , Oc = vc
  , kc = Symbol(`fromOffsetCache`)
  , Ac = !!(yc && bc)
  , jc = !!(wc && Cc)
  , Mc = (function() {
    function e(e, t) {
        if (t === void 0 && (t = {}),
        e == null || (e === void 0 ? `undefined` : k(e)) === `object` && !e.toString)
            throw Error(`PostCSS received ` + e + ` instead of CSS string`);
        if (this.css = e.toString(),
        this.css[0] === `﻿` || this.css[0] === `￾` ? (this.hasBOM = !0,
        this.css = this.css.slice(1)) : this.hasBOM = !1,
        t.from && (!jc || /^\w+:\/\//.test(t.from) || Cc(t.from) ? this.file = t.from : this.file = wc(t.from)),
        jc && Ac) {
            var n = new Oc(this.css,t);
            if (n.text) {
                this.map = n;
                var r = n.consumer().file;
                !this.file && r && (this.file = this.mapResolve(r))
            }
        }
        this.file || (this.id = `<input css ` + Tc(6) + `>`),
        this.map && (this.map.file = this.from)
    }
    var t = e.prototype;
    return t.error = function(e, t, n, r) {
        r === void 0 && (r = {});
        var i, a, o;
        if (t && (t === void 0 ? `undefined` : k(t)) === `object`) {
            var s = t
              , c = n;
            if (typeof s.offset == `number`) {
                var l = this.fromOffset(s.offset);
                t = l.line,
                n = l.col
            } else
                t = s.line,
                n = s.column;
            if (typeof c.offset == `number`) {
                var u = this.fromOffset(c.offset);
                a = u.line,
                o = u.col
            } else
                a = c.line,
                o = c.column
        } else if (!n) {
            var d = this.fromOffset(t);
            t = d.line,
            n = d.col
        }
        var f = this.origin(t, n, a, o);
        return i = f ? new Dc(e,f.endLine === void 0 ? f.line : {
            column: f.column,
            line: f.line
        },f.endLine === void 0 ? f.column : {
            column: f.endColumn,
            line: f.endLine
        },f.source,f.file,r.plugin) : new Dc(e,a === void 0 ? t : {
            column: n,
            line: t
        },a === void 0 ? n : {
            column: o,
            line: a
        },this.css,this.file,r.plugin),
        i.input = {
            column: n,
            endColumn: o,
            endLine: a,
            line: t,
            source: this.css
        },
        this.file && (Sc && (i.input.url = Sc(this.file).toString()),
        i.input.file = this.file),
        i
    }
    ,
    t.fromOffset = function(e) {
        var t, n;
        if (this[kc])
            n = this[kc];
        else {
            var r = this.css.split(`
`);
            n = Array(r.length);
            for (var i = 0, a = 0, o = r.length; a < o; a++)
                n[a] = i,
                i += r[a].length + 1;
            this[kc] = n
        }
        t = n[n.length - 1];
        var s = 0;
        if (e >= t)
            s = n.length - 1;
        else
            for (var c = n.length - 2, l; s < c; )
                if (l = s + (c - s >> 1),
                e < n[l])
                    c = l - 1;
                else if (e >= n[l + 1])
                    s = l + 1;
                else {
                    s = l;
                    break
                }
        return {
            col: e - n[s] + 1,
            line: s + 1
        }
    }
    ,
    t.mapResolve = function(e) {
        return /^\w+:\/\//.test(e) ? e : wc(this.map.consumer().sourceRoot || this.map.root || `.`, e)
    }
    ,
    t.origin = function(e, t, n, r) {
        if (!this.map)
            return !1;
        var i = this.map.consumer()
          , a = i.originalPositionFor({
            column: t,
            line: e
        });
        if (!a.source)
            return !1;
        var o;
        typeof n == `number` && (o = i.originalPositionFor({
            column: r,
            line: n
        }));
        var s = Cc(a.source) ? Sc(a.source) : new URL(a.source,this.map.consumer().sourceRoot || Sc(this.map.mapFile))
          , c = {
            column: a.column,
            endColumn: o && o.column,
            endLine: o && o.line,
            line: a.line,
            url: s.toString()
        };
        if (s.protocol === `file:`)
            if (xc)
                c.file = xc(s);
            else
                throw Error(`file: protocol is not available in this PostCSS build`);
        var l = i.sourceContentFor(a.source);
        return l && (c.source = l),
        c
    }
    ,
    t.toJSON = function() {
        for (var e = {}, t = 0, n = [`hasBOM`, `css`, `file`, `id`]; t < n.length; t++) {
            var r = n[t];
            this[r] != null && (e[r] = this[r])
        }
        return this.map && (e.map = D({}, this.map),
        e.map.consumerCache && (e.map.consumerCache = void 0)),
        e
    }
    ,
    E(e, [{
        key: `from`,
        get: function() {
            return this.file || this.id
        }
    }]),
    e
}
)()
  , Nc = Mc;
Mc.default = Mc,
Ec && Ec.registerInput && Ec.registerInput(Mc);
var Pc = zs.SourceMapConsumer
  , Fc = zs.SourceMapGenerator
  , Ic = zs.dirname
  , Lc = zs.relative
  , Rc = zs.resolve
  , zc = zs.sep
  , Bc = zs.pathToFileURL
  , Vc = Nc
  , Hc = !!(Pc && Fc)
  , Uc = !!(Ic && Rc && Lc && zc)
  , Wc = (function() {
    function e(e, t, n, r) {
        this.stringify = e,
        this.mapOpts = n.map || {},
        this.root = t,
        this.opts = n,
        this.css = r,
        this.originalCSS = r,
        this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute,
        this.memoizedFileURLs = new Map,
        this.memoizedPaths = new Map,
        this.memoizedURLs = new Map
    }
    var t = e.prototype;
    return t.addAnnotation = function() {
        var e = this.isInline() ? `data:application/json;base64,` + this.toBase64(this.map.toString()) : typeof this.mapOpts.annotation == `string` ? this.mapOpts.annotation : typeof this.mapOpts.annotation == `function` ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + `.map`
          , t = `
`;
        this.css.includes(`\r
`) && (t = `\r
`),
        this.css += t + `/*# sourceMappingURL=` + e + ` */`
    }
    ,
    t.applyPrevMaps = function() {
        for (var e = A(this.previous()), t; !(t = e()).done; ) {
            var n = t.value
              , r = this.toUrl(this.path(n.file))
              , i = n.root || Ic(n.file)
              , a = void 0;
            this.mapOpts.sourcesContent === !1 ? (a = new Pc(n.text),
            a.sourcesContent &&= null) : a = n.consumer(),
            this.map.applySourceMap(a, r, this.toUrl(this.path(i)))
        }
    }
    ,
    t.clearAnnotation = function() {
        if (this.mapOpts.annotation !== !1)
            if (this.root)
                for (var e, t = this.root.nodes.length - 1; t >= 0; t--)
                    e = this.root.nodes[t],
                    e.type === `comment` && e.text.indexOf(`# sourceMappingURL=`) === 0 && this.root.removeChild(t);
            else
                this.css &&= this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ``)
    }
    ,
    t.generate = function() {
        if (this.clearAnnotation(),
        Uc && Hc && this.isMap())
            return this.generateMap();
        var e = ``;
        return this.stringify(this.root, function(t) {
            e += t
        }),
        [e]
    }
    ,
    t.generateMap = function() {
        if (this.root)
            this.generateString();
        else if (this.previous().length === 1) {
            var e = this.previous()[0].consumer();
            e.file = this.outputFile(),
            this.map = Fc.fromSourceMap(e, {
                ignoreInvalidMapping: !0
            })
        } else
            this.map = new Fc({
                file: this.outputFile(),
                ignoreInvalidMapping: !0
            }),
            this.map.addMapping({
                generated: {
                    column: 0,
                    line: 1
                },
                original: {
                    column: 0,
                    line: 1
                },
                source: this.opts.from ? this.toUrl(this.path(this.opts.from)) : `<no source>`
            });
        return this.isSourcesContent() && this.setSourcesContent(),
        this.root && this.previous().length > 0 && this.applyPrevMaps(),
        this.isAnnotation() && this.addAnnotation(),
        this.isInline() ? [this.css] : [this.css, this.map]
    }
    ,
    t.generateString = function() {
        var e = this;
        this.css = ``,
        this.map = new Fc({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
        });
        var t = 1, n = 1, r = `<no source>`, i = {
            generated: {
                column: 0,
                line: 0
            },
            original: {
                column: 0,
                line: 0
            },
            source: ``
        }, a, o;
        this.stringify(this.root, function(s, c, l) {
            if (e.css += s,
            c && l !== `end` && (i.generated.line = t,
            i.generated.column = n - 1,
            c.source && c.source.start ? (i.source = e.sourcePath(c),
            i.original.line = c.source.start.line,
            i.original.column = c.source.start.column - 1,
            e.map.addMapping(i)) : (i.source = r,
            i.original.line = 1,
            i.original.column = 0,
            e.map.addMapping(i))),
            a = s.match(/\n/g),
            a ? (t += a.length,
            o = s.lastIndexOf(`
`),
            n = s.length - o) : n += s.length,
            c && l !== `start`) {
                var u = c.parent || {
                    raws: {}
                };
                (!(c.type === `decl` || c.type === `atrule` && !c.nodes) || c !== u.last || u.raws.semicolon) && (c.source && c.source.end ? (i.source = e.sourcePath(c),
                i.original.line = c.source.end.line,
                i.original.column = c.source.end.column - 1,
                i.generated.line = t,
                i.generated.column = n - 2,
                e.map.addMapping(i)) : (i.source = r,
                i.original.line = 1,
                i.original.column = 0,
                i.generated.line = t,
                i.generated.column = n - 1,
                e.map.addMapping(i)))
            }
        })
    }
    ,
    t.isAnnotation = function() {
        return this.isInline() ? !0 : this.mapOpts.annotation === void 0 ? this.previous().length ? this.previous().some(function(e) {
            return e.annotation
        }) : !0 : this.mapOpts.annotation
    }
    ,
    t.isInline = function() {
        if (this.mapOpts.inline !== void 0)
            return this.mapOpts.inline;
        var e = this.mapOpts.annotation;
        return e !== void 0 && e !== !0 ? !1 : this.previous().length ? this.previous().some(function(e) {
            return e.inline
        }) : !0
    }
    ,
    t.isMap = function() {
        return this.opts.map === void 0 ? this.previous().length > 0 : !!this.opts.map
    }
    ,
    t.isSourcesContent = function() {
        return this.mapOpts.sourcesContent === void 0 ? this.previous().length ? this.previous().some(function(e) {
            return e.withContent()
        }) : !0 : this.mapOpts.sourcesContent
    }
    ,
    t.outputFile = function() {
        return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : `to.css`
    }
    ,
    t.path = function(e) {
        if (this.mapOpts.absolute || e.charCodeAt(0) === 60 || /^\w+:\/\//.test(e))
            return e;
        var t = this.memoizedPaths.get(e);
        if (t)
            return t;
        var n = this.opts.to ? Ic(this.opts.to) : `.`;
        typeof this.mapOpts.annotation == `string` && (n = Ic(Rc(n, this.mapOpts.annotation)));
        var r = Lc(n, e);
        return this.memoizedPaths.set(e, r),
        r
    }
    ,
    t.previous = function() {
        var e = this;
        if (!this.previousMaps)
            if (this.previousMaps = [],
            this.root)
                this.root.walk(function(t) {
                    if (t.source && t.source.input.map) {
                        var n = t.source.input.map;
                        e.previousMaps.includes(n) || e.previousMaps.push(n)
                    }
                });
            else {
                var t = new Vc(this.originalCSS,this.opts);
                t.map && this.previousMaps.push(t.map)
            }
        return this.previousMaps
    }
    ,
    t.setSourcesContent = function() {
        var e = this
          , t = {};
        if (this.root)
            this.root.walk(function(n) {
                if (n.source) {
                    var r = n.source.input.from;
                    if (r && !t[r]) {
                        t[r] = !0;
                        var i = e.usesFileUrls ? e.toFileUrl(r) : e.toUrl(e.path(r));
                        e.map.setSourceContent(i, n.source.input.css)
                    }
                }
            });
        else if (this.css) {
            var n = this.opts.from ? this.toUrl(this.path(this.opts.from)) : `<no source>`;
            this.map.setSourceContent(n, this.css)
        }
    }
    ,
    t.sourcePath = function(e) {
        return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(e.source.input.from) : this.toUrl(this.path(e.source.input.from))
    }
    ,
    t.toBase64 = function(e) {
        return Buffer ? Buffer.from(e).toString(`base64`) : window.btoa(unescape(encodeURIComponent(e)))
    }
    ,
    t.toFileUrl = function(e) {
        var t = this.memoizedFileURLs.get(e);
        if (t)
            return t;
        if (Bc) {
            var n = Bc(e).toString();
            return this.memoizedFileURLs.set(e, n),
            n
        } else
            throw Error("`map.absolute` option is not available in this PostCSS build")
    }
    ,
    t.toUrl = function(e) {
        var t = this.memoizedURLs.get(e);
        if (t)
            return t;
        zc === `\\` && (e = e.replace(/\\/g, `/`));
        var n = encodeURI(e).replace(/[#?]/g, encodeURIComponent);
        return this.memoizedURLs.set(e, n),
        n
    }
    ,
    e
}
)()
  , Gc = (function(e) {
    rn(t, e);
    function t(t) {
        var n = e.call(this, t) || this;
        return n.type = `comment`,
        n
    }
    return t
}
)(ac)
  , Kc = Gc;
Gc.default = Gc;
var qc = Ws.isClean, Jc = Ws.my, Yc = sc, Xc = Kc, Zc = ac, Qc, $c, el, tl;
function nl(e) {
    return e.map(function(e) {
        return e.nodes &&= nl(e.nodes),
        delete e.source,
        e
    })
}
function rl(e) {
    if (e[qc] = !1,
    e.proxyOf.nodes)
        for (var t = A(e.proxyOf.nodes), n; !(n = t()).done; ) {
            var r = n.value;
            rl(r)
        }
}
var il = (function(e) {
    rn(t, e);
    function t() {
        return e.apply(this, arguments) || this
    }
    var n = t.prototype;
    return n.append = function() {
        for (var e = A([...arguments]), t; !(t = e()).done; )
            for (var n = t.value, r = A(this.normalize(n, this.last)), i; !(i = r()).done; ) {
                var a = i.value;
                this.proxyOf.nodes.push(a)
            }
        return this.markDirty(),
        this
    }
    ,
    n.cleanRaws = function(t) {
        if (e.prototype.cleanRaws.call(this, t),
        this.nodes)
            for (var n = A(this.nodes), r; !(r = n()).done; )
                r.value.cleanRaws(t)
    }
    ,
    n.each = function(e) {
        if (this.proxyOf.nodes) {
            for (var t = this.getIterator(), n, r; this.indexes[t] < this.proxyOf.nodes.length && (n = this.indexes[t],
            r = e(this.proxyOf.nodes[n], n),
            r !== !1); )
                this.indexes[t] += 1;
            return delete this.indexes[t],
            r
        }
    }
    ,
    n.every = function(e) {
        return this.nodes.every(e)
    }
    ,
    n.getIterator = function() {
        this.lastEach ||= 0,
        this.indexes ||= {},
        this.lastEach += 1;
        var e = this.lastEach;
        return this.indexes[e] = 0,
        e
    }
    ,
    n.getProxyProcessor = function() {
        return {
            get: function(e, t) {
                return t === `proxyOf` ? e : e[t] ? t === `each` || typeof t == `string` && t.startsWith(`walk`) ? function() {
                    var n = [...arguments], r;
                    return (r = e)[t].apply(r, [].concat(n.map(function(e) {
                        return typeof e == `function` ? function(t, n) {
                            return e(t.toProxy(), n)
                        }
                        : e
                    })))
                }
                : t === `every` || t === `some` ? function(n) {
                    return e[t](function(e) {
                        var t = [...arguments].slice(1);
                        return n.apply(void 0, [e.toProxy()].concat(t))
                    })
                }
                : t === `root` ? function() {
                    return e.root().toProxy()
                }
                : t === `nodes` ? e.nodes.map(function(e) {
                    return e.toProxy()
                }) : t === `first` || t === `last` ? e[t].toProxy() : e[t] : e[t]
            },
            set: function(e, t, n) {
                return e[t] === n ? !0 : (e[t] = n,
                (t === `name` || t === `params` || t === `selector`) && e.markDirty(),
                !0)
            }
        }
    }
    ,
    n.index = function(e) {
        return typeof e == `number` ? e : (e.proxyOf && (e = e.proxyOf),
        this.proxyOf.nodes.indexOf(e))
    }
    ,
    n.insertAfter = function(e, t) {
        var n = this.index(e)
          , r = this.normalize(t, this.proxyOf.nodes[n]).reverse();
        n = this.index(e);
        for (var i = A(r), a; !(a = i()).done; ) {
            var o = a.value;
            this.proxyOf.nodes.splice(n + 1, 0, o)
        }
        var s;
        for (var c in this.indexes)
            s = this.indexes[c],
            n < s && (this.indexes[c] = s + r.length);
        return this.markDirty(),
        this
    }
    ,
    n.insertBefore = function(e, t) {
        var n = this.index(e)
          , r = n === 0 ? `prepend` : !1
          , i = this.normalize(t, this.proxyOf.nodes[n], r).reverse();
        n = this.index(e);
        for (var a = A(i), o; !(o = a()).done; ) {
            var s = o.value;
            this.proxyOf.nodes.splice(n, 0, s)
        }
        var c;
        for (var l in this.indexes)
            c = this.indexes[l],
            n <= c && (this.indexes[l] = c + i.length);
        return this.markDirty(),
        this
    }
    ,
    n.normalize = function(e, n) {
        var r = this;
        if (typeof e == `string`)
            e = nl(Qc(e).nodes);
        else if (e === void 0)
            e = [];
        else if (Array.isArray(e)) {
            e = e.slice(0);
            for (var i = A(e), a; !(a = i()).done; ) {
                var o = a.value;
                o.parent && o.parent.removeChild(o, `ignore`)
            }
        } else if (e.type === `root` && this.type !== `document`) {
            e = e.nodes.slice(0);
            for (var s = A(e), c; !(c = s()).done; ) {
                var l = c.value;
                l.parent && l.parent.removeChild(l, `ignore`)
            }
        } else if (e.type)
            e = [e];
        else if (e.prop) {
            if (e.value === void 0)
                throw Error(`Value field is missed in node creation`);
            typeof e.value != `string` && (e.value = String(e.value)),
            e = [new Yc(e)]
        } else if (e.selector)
            e = [new $c(e)];
        else if (e.name)
            e = [new el(e)];
        else if (e.text)
            e = [new Xc(e)];
        else
            throw Error(`Unknown node type in node creation`);
        return e.map(function(e) {
            return e[Jc] || t.rebuild(e),
            e = e.proxyOf,
            e.parent && e.parent.removeChild(e),
            e[qc] && rl(e),
            e.raws.before === void 0 && n && n.raws.before !== void 0 && (e.raws.before = n.raws.before.replace(/\S/g, ``)),
            e.parent = r.proxyOf,
            e
        })
    }
    ,
    n.prepend = function() {
        var e = [...arguments];
        e = e.reverse();
        for (var t = A(e), n; !(n = t()).done; ) {
            for (var r = n.value, i = this.normalize(r, this.first, `prepend`).reverse(), a = A(i), o; !(o = a()).done; ) {
                var s = o.value;
                this.proxyOf.nodes.unshift(s)
            }
            for (var c in this.indexes)
                this.indexes[c] = this.indexes[c] + i.length
        }
        return this.markDirty(),
        this
    }
    ,
    n.push = function(e) {
        return e.parent = this,
        this.proxyOf.nodes.push(e),
        this
    }
    ,
    n.removeAll = function() {
        for (var e = A(this.proxyOf.nodes), t; !(t = e()).done; ) {
            var n = t.value;
            n.parent = void 0
        }
        return this.proxyOf.nodes = [],
        this.markDirty(),
        this
    }
    ,
    n.removeChild = function(e) {
        e = this.index(e),
        this.proxyOf.nodes[e].parent = void 0,
        this.proxyOf.nodes.splice(e, 1);
        var t;
        for (var n in this.indexes)
            t = this.indexes[n],
            t >= e && (this.indexes[n] = t - 1);
        return this.markDirty(),
        this
    }
    ,
    n.replaceValues = function(e, t, n) {
        return n || (n = t,
        t = {}),
        this.walkDecls(function(r) {
            t.props && !t.props.includes(r.prop) || t.fast && !r.value.includes(t.fast) || (r.value = r.value.replace(e, n))
        }),
        this.markDirty(),
        this
    }
    ,
    n.some = function(e) {
        return this.nodes.some(e)
    }
    ,
    n.walk = function(e) {
        return this.each(function(t, n) {
            var r;
            try {
                r = e(t, n)
            } catch (e) {
                throw t.addToError(e)
            }
            return r !== !1 && t.walk && (r = t.walk(e)),
            r
        })
    }
    ,
    n.walkAtRules = function(e, t) {
        return t ? O(e, RegExp) ? this.walk(function(n, r) {
            if (n.type === `atrule` && e.test(n.name))
                return t(n, r)
        }) : this.walk(function(n, r) {
            if (n.type === `atrule` && n.name === e)
                return t(n, r)
        }) : (t = e,
        this.walk(function(e, n) {
            if (e.type === `atrule`)
                return t(e, n)
        }))
    }
    ,
    n.walkComments = function(e) {
        return this.walk(function(t, n) {
            if (t.type === `comment`)
                return e(t, n)
        })
    }
    ,
    n.walkDecls = function(e, t) {
        return t ? O(e, RegExp) ? this.walk(function(n, r) {
            if (n.type === `decl` && e.test(n.prop))
                return t(n, r)
        }) : this.walk(function(n, r) {
            if (n.type === `decl` && n.prop === e)
                return t(n, r)
        }) : (t = e,
        this.walk(function(e, n) {
            if (e.type === `decl`)
                return t(e, n)
        }))
    }
    ,
    n.walkRules = function(e, t) {
        return t ? O(e, RegExp) ? this.walk(function(n, r) {
            if (n.type === `rule` && e.test(n.selector))
                return t(n, r)
        }) : this.walk(function(n, r) {
            if (n.type === `rule` && n.selector === e)
                return t(n, r)
        }) : (t = e,
        this.walk(function(e, n) {
            if (e.type === `rule`)
                return t(e, n)
        }))
    }
    ,
    E(t, [{
        key: `first`,
        get: function() {
            if (this.proxyOf.nodes)
                return this.proxyOf.nodes[0]
        }
    }, {
        key: `last`,
        get: function() {
            if (this.proxyOf.nodes)
                return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
    }]),
    t
}
)(Zc);
il.registerParse = function(e) {
    Qc = e
}
,
il.registerRule = function(e) {
    $c = e
}
,
il.registerAtRule = function(e) {
    el = e
}
,
il.registerRoot = function(e) {
    tl = e
}
;
var al = il;
il.default = il,
il.rebuild = function(e) {
    e.type === `atrule` ? Object.setPrototypeOf(e, el.prototype) : e.type === `rule` ? Object.setPrototypeOf(e, $c.prototype) : e.type === `decl` ? Object.setPrototypeOf(e, Yc.prototype) : e.type === `comment` ? Object.setPrototypeOf(e, Xc.prototype) : e.type === `root` && Object.setPrototypeOf(e, tl.prototype),
    e[Jc] = !0,
    e.nodes && e.nodes.forEach(function(e) {
        il.rebuild(e)
    })
}
;
var ol = al, sl, cl, ll = (function(e) {
    rn(t, e);
    function t(t) {
        var n = e.call(this, D({
            type: `document`
        }, t)) || this;
        return n.nodes ||= [],
        n
    }
    var n = t.prototype;
    return n.toResult = function(e) {
        return e === void 0 && (e = {}),
        new sl(new cl,this,e).stringify()
    }
    ,
    t
}
)(ol);
ll.registerLazyResult = function(e) {
    sl = e
}
,
ll.registerProcessor = function(e) {
    cl = e
}
;
var ul = ll;
ll.default = ll;
var dl = (function() {
    function e(e, t) {
        if (t === void 0 && (t = {}),
        this.type = `warning`,
        this.text = e,
        t.node && t.node.source) {
            var n = t.node.rangeBy(t);
            this.line = n.start.line,
            this.column = n.start.column,
            this.endLine = n.end.line,
            this.endColumn = n.end.column
        }
        for (var r in t)
            this[r] = t[r]
    }
    var t = e.prototype;
    return t.toString = function() {
        return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
        }).message : this.plugin ? this.plugin + `: ` + this.text : this.text
    }
    ,
    e
}
)()
  , fl = dl;
dl.default = dl;
var pl = fl
  , ml = (function() {
    function e(e, t, n) {
        this.processor = e,
        this.messages = [],
        this.root = t,
        this.opts = n,
        this.css = void 0,
        this.map = void 0
    }
    var t = e.prototype;
    return t.toString = function() {
        return this.css
    }
    ,
    t.warn = function(e, t) {
        t === void 0 && (t = {}),
        t.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (t.plugin = this.lastPlugin.postcssPlugin);
        var n = new pl(e,t);
        return this.messages.push(n),
        n
    }
    ,
    t.warnings = function() {
        return this.messages.filter(function(e) {
            return e.type === `warning`
        })
    }
    ,
    E(e, [{
        key: `content`,
        get: function() {
            return this.css
        }
    }]),
    e
}
)()
  , hl = ml;
ml.default = ml;
var gl = 39
  , _l = 34
  , vl = 92
  , yl = 47
  , bl = 10
  , xl = 32
  , Sl = 12
  , Cl = 9
  , wl = 13
  , Tl = 91
  , El = 93
  , Dl = 40
  , Ol = 41
  , kl = 123
  , Al = 125
  , jl = 59
  , Ml = 42
  , Nl = 58
  , Pl = 64
  , Fl = /[\t\n\f\r "#'()/;[\\\]{}]/g
  , Il = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g
  , Ll = /.[\r\n"'(/\\]/
  , Rl = /[\da-f]/i
  , zl = function(e, t) {
    t === void 0 && (t = {});
    var n = e.css.valueOf(), r = t.ignoreErrors, i, a, o, s, c, l, u, d, f, p, m = n.length, h = 0, g = [], _ = [];
    function v() {
        return h
    }
    function y(t) {
        throw e.error(`Unclosed ` + t, h)
    }
    function b() {
        return _.length === 0 && h >= m
    }
    function x(e) {
        if (_.length)
            return _.pop();
        if (!(h >= m)) {
            var t = e ? e.ignoreUnclosed : !1;
            switch (i = n.charCodeAt(h),
            i) {
            case bl:
            case xl:
            case Cl:
            case wl:
            case Sl:
                a = h;
                do
                    a += 1,
                    i = n.charCodeAt(a);
                while (i === xl || i === bl || i === Cl || i === wl || i === Sl);
                p = [`space`, n.slice(h, a)],
                h = a - 1;
                break;
            case Tl:
            case El:
            case kl:
            case Al:
            case Nl:
            case jl:
            case Ol:
                var v = String.fromCharCode(i);
                p = [v, v, h];
                break;
            case Dl:
                if (d = g.length ? g.pop()[1] : ``,
                f = n.charCodeAt(h + 1),
                d === `url` && f !== gl && f !== _l && f !== xl && f !== bl && f !== Cl && f !== Sl && f !== wl) {
                    a = h;
                    do {
                        if (l = !1,
                        a = n.indexOf(`)`, a + 1),
                        a === -1)
                            if (r || t) {
                                a = h;
                                break
                            } else
                                y(`bracket`);
                        for (u = a; n.charCodeAt(u - 1) === vl; )
                            --u,
                            l = !l
                    } while (l);
                    p = [`brackets`, n.slice(h, a + 1), h, a],
                    h = a
                } else
                    a = n.indexOf(`)`, h + 1),
                    s = n.slice(h, a + 1),
                    a === -1 || Ll.test(s) ? p = [`(`, `(`, h] : (p = [`brackets`, s, h, a],
                    h = a);
                break;
            case gl:
            case _l:
                o = i === gl ? `'` : `"`,
                a = h;
                do {
                    if (l = !1,
                    a = n.indexOf(o, a + 1),
                    a === -1)
                        if (r || t) {
                            a = h + 1;
                            break
                        } else
                            y(`string`);
                    for (u = a; n.charCodeAt(u - 1) === vl; )
                        --u,
                        l = !l
                } while (l);
                p = [`string`, n.slice(h, a + 1), h, a],
                h = a;
                break;
            case Pl:
                Fl.lastIndex = h + 1,
                Fl.test(n),
                a = Fl.lastIndex === 0 ? n.length - 1 : Fl.lastIndex - 2,
                p = [`at-word`, n.slice(h, a + 1), h, a],
                h = a;
                break;
            case vl:
                for (a = h,
                c = !0; n.charCodeAt(a + 1) === vl; )
                    a += 1,
                    c = !c;
                if (i = n.charCodeAt(a + 1),
                c && i !== yl && i !== xl && i !== bl && i !== Cl && i !== wl && i !== Sl && (a += 1,
                Rl.test(n.charAt(a)))) {
                    for (; Rl.test(n.charAt(a + 1)); )
                        a += 1;
                    n.charCodeAt(a + 1) === xl && (a += 1)
                }
                p = [`word`, n.slice(h, a + 1), h, a],
                h = a;
                break;
            default:
                i === yl && n.charCodeAt(h + 1) === Ml ? (a = n.indexOf(`*/`, h + 2) + 1,
                a === 0 && (r || t ? a = n.length : y(`comment`)),
                p = [`comment`, n.slice(h, a + 1), h, a],
                h = a) : (Il.lastIndex = h + 1,
                Il.test(n),
                a = Il.lastIndex === 0 ? n.length - 1 : Il.lastIndex - 2,
                p = [`word`, n.slice(h, a + 1), h, a],
                g.push(p),
                h = a);
                break
            }
            return h++,
            p
        }
    }
    function S(e) {
        _.push(e)
    }
    return {
        back: S,
        endOfFile: b,
        nextToken: x,
        position: v
    }
}
  , Bl = al
  , Vl = (function(e) {
    rn(t, e);
    function t(t) {
        var n = e.call(this, t) || this;
        return n.type = `atrule`,
        n
    }
    var n = t.prototype;
    return n.append = function() {
        var t = [...arguments], n;
        return this.proxyOf.nodes || (this.nodes = []),
        (n = e.prototype.append).call.apply(n, [this].concat(t))
    }
    ,
    n.prepend = function() {
        var t = [...arguments], n;
        return this.proxyOf.nodes || (this.nodes = []),
        (n = e.prototype.prepend).call.apply(n, [this].concat(t))
    }
    ,
    t
}
)(Bl)
  , Hl = Vl;
Vl.default = Vl,
Bl.registerAtRule(Vl);
var Ul = al, Wl, Gl, Kl = (function(e) {
    rn(t, e);
    function t(t) {
        var n = e.call(this, t) || this;
        return n.type = `root`,
        n.nodes ||= [],
        n
    }
    var n = t.prototype;
    return n.normalize = function(t, n, r) {
        var i = e.prototype.normalize.call(this, t);
        if (n) {
            if (r === `prepend`)
                this.nodes.length > 1 ? n.raws.before = this.nodes[1].raws.before : delete n.raws.before;
            else if (this.first !== n)
                for (var a = A(i), o; !(o = a()).done; ) {
                    var s = o.value;
                    s.raws.before = n.raws.before
                }
        }
        return i
    }
    ,
    n.removeChild = function(t, n) {
        var r = this.index(t);
        return !n && r === 0 && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[r].raws.before),
        e.prototype.removeChild.call(this, t)
    }
    ,
    n.toResult = function(e) {
        return e === void 0 && (e = {}),
        new Wl(new Gl,this,e).stringify()
    }
    ,
    t
}
)(Ul);
Kl.registerLazyResult = function(e) {
    Wl = e
}
,
Kl.registerProcessor = function(e) {
    Gl = e
}
;
var ql = Kl;
Kl.default = Kl,
Ul.registerRoot(Kl);
var Jl = {
    comma: function(e) {
        return Jl.split(e, [`,`], !0)
    },
    space: function(e) {
        return Jl.split(e, [` `, `
`, `	`])
    },
    split: function(e, t, n) {
        for (var r = [], i = ``, a = !1, o = 0, s = !1, c = ``, l = !1, u = A(e), d; !(d = u()).done; ) {
            var f = d.value;
            l ? l = !1 : f === `\\` ? l = !0 : s ? f === c && (s = !1) : f === `"` || f === `'` ? (s = !0,
            c = f) : f === `(` ? o += 1 : f === `)` ? o > 0 && --o : o === 0 && t.includes(f) && (a = !0),
            a ? (i !== `` && r.push(i.trim()),
            i = ``,
            a = !1) : i += f
        }
        return (n || i !== ``) && r.push(i.trim()),
        r
    }
}
  , Yl = Jl;
Jl.default = Jl;
var Xl = al
  , Zl = Yl
  , Ql = (function(e) {
    rn(t, e);
    function t(t) {
        var n = e.call(this, t) || this;
        return n.type = `rule`,
        n.nodes ||= [],
        n
    }
    return E(t, [{
        key: `selectors`,
        get: function() {
            return Zl.comma(this.selector)
        },
        set: function(e) {
            var t = this.selector ? this.selector.match(/,\s*/) : null
              , n = t ? t[0] : `,` + this.raw(`between`, `beforeOpen`);
            this.selector = e.join(n)
        }
    }]),
    t
}
)(Xl)
  , $l = Ql;
Ql.default = Ql,
Xl.registerRule(Ql);
var eu = sc
  , tu = zl
  , nu = Kc
  , ru = Hl
  , iu = ql
  , au = $l
  , ou = {
    empty: !0,
    space: !0
};
function su(e) {
    for (var t = e.length - 1; t >= 0; t--) {
        var n = e[t]
          , r = n[3] || n[2];
        if (r)
            return r
    }
}
var cu = (function() {
    function e(e) {
        this.input = e,
        this.root = new iu,
        this.current = this.root,
        this.spaces = ``,
        this.semicolon = !1,
        this.createTokenizer(),
        this.root.source = {
            input: e,
            start: {
                column: 1,
                line: 1,
                offset: 0
            }
        }
    }
    var t = e.prototype;
    return t.atrule = function(e) {
        var t = new ru;
        t.name = e[1].slice(1),
        t.name === `` && this.unnamedAtrule(t, e),
        this.init(t, e[2]);
        for (var n, r, i, a = !1, o = !1, s = [], c = []; !this.tokenizer.endOfFile(); ) {
            if (e = this.tokenizer.nextToken(),
            n = e[0],
            n === `(` || n === `[` ? c.push(n === `(` ? `)` : `]`) : n === `{` && c.length > 0 ? c.push(`}`) : n === c[c.length - 1] && c.pop(),
            c.length === 0)
                if (n === `;`) {
                    t.source.end = this.getPosition(e[2]),
                    t.source.end.offset++,
                    this.semicolon = !0;
                    break
                } else if (n === `{`) {
                    o = !0;
                    break
                } else if (n === `}`) {
                    if (s.length > 0) {
                        for (i = s.length - 1,
                        r = s[i]; r && r[0] === `space`; )
                            r = s[--i];
                        r && (t.source.end = this.getPosition(r[3] || r[2]),
                        t.source.end.offset++)
                    }
                    this.end(e);
                    break
                } else
                    s.push(e);
            else
                s.push(e);
            if (this.tokenizer.endOfFile()) {
                a = !0;
                break
            }
        }
        t.raws.between = this.spacesAndCommentsFromEnd(s),
        s.length ? (t.raws.afterName = this.spacesAndCommentsFromStart(s),
        this.raw(t, `params`, s),
        a && (e = s[s.length - 1],
        t.source.end = this.getPosition(e[3] || e[2]),
        t.source.end.offset++,
        this.spaces = t.raws.between,
        t.raws.between = ``)) : (t.raws.afterName = ``,
        t.params = ``),
        o && (t.nodes = [],
        this.current = t)
    }
    ,
    t.checkMissedSemicolon = function(e) {
        var t = this.colon(e);
        if (t !== !1) {
            for (var n = 0, r, i = t - 1; i >= 0 && (r = e[i],
            !(r[0] !== `space` && (n += 1,
            n === 2))); i--)
                ;
            throw this.input.error(`Missed semicolon`, r[0] === `word` ? r[3] + 1 : r[2])
        }
    }
    ,
    t.colon = function(e) {
        for (var t = 0, n, r, i, a = A(e.entries()), o; !(o = a()).done; ) {
            var s = o.value
              , c = s[0];
            if (n = s[1],
            r = n[0],
            r === `(` && (t += 1),
            r === `)` && --t,
            t === 0 && r === `:`)
                if (!i)
                    this.doubleColon(n);
                else if (i[0] === `word` && i[1] === `progid`)
                    continue;
                else
                    return c;
            i = n
        }
        return !1
    }
    ,
    t.comment = function(e) {
        var t = new nu;
        this.init(t, e[2]),
        t.source.end = this.getPosition(e[3] || e[2]),
        t.source.end.offset++;
        var n = e[1].slice(2, -2);
        if (/^\s*$/.test(n))
            t.text = ``,
            t.raws.left = n,
            t.raws.right = ``;
        else {
            var r = n.match(/^(\s*)([^]*\S)(\s*)$/);
            t.text = r[2],
            t.raws.left = r[1],
            t.raws.right = r[3]
        }
    }
    ,
    t.createTokenizer = function() {
        this.tokenizer = tu(this.input)
    }
    ,
    t.decl = function(e, t) {
        var n = new eu;
        this.init(n, e[0][2]);
        var r = e[e.length - 1];
        for (r[0] === `;` && (this.semicolon = !0,
        e.pop()),
        n.source.end = this.getPosition(r[3] || r[2] || su(e)),
        n.source.end.offset++; e[0][0] !== `word`; )
            e.length === 1 && this.unknownWord(e),
            n.raws.before += e.shift()[1];
        for (n.source.start = this.getPosition(e[0][2]),
        n.prop = ``; e.length; ) {
            var i = e[0][0];
            if (i === `:` || i === `space` || i === `comment`)
                break;
            n.prop += e.shift()[1]
        }
        n.raws.between = ``;
        for (var a; e.length; )
            if (a = e.shift(),
            a[0] === `:`) {
                n.raws.between += a[1];
                break
            } else
                a[0] === `word` && /\w/.test(a[1]) && this.unknownWord([a]),
                n.raws.between += a[1];
        (n.prop[0] === `_` || n.prop[0] === `*`) && (n.raws.before += n.prop[0],
        n.prop = n.prop.slice(1));
        for (var o = [], s; e.length && (s = e[0][0],
        !(s !== `space` && s !== `comment`)); )
            o.push(e.shift());
        this.precheckMissedSemicolon(e);
        for (var c = e.length - 1; c >= 0; c--) {
            if (a = e[c],
            a[1].toLowerCase() === `!important`) {
                n.important = !0;
                var l = this.stringFrom(e, c);
                l = this.spacesFromEnd(e) + l,
                l !== ` !important` && (n.raws.important = l);
                break
            } else if (a[1].toLowerCase() === `important`) {
                for (var u = e.slice(0), d = ``, f = c; f > 0; f--) {
                    var p = u[f][0];
                    if (d.trim().indexOf(`!`) === 0 && p !== `space`)
                        break;
                    d = u.pop()[1] + d
                }
                d.trim().indexOf(`!`) === 0 && (n.important = !0,
                n.raws.important = d,
                e = u)
            }
            if (a[0] !== `space` && a[0] !== `comment`)
                break
        }
        e.some(function(e) {
            return e[0] !== `space` && e[0] !== `comment`
        }) && (n.raws.between += o.map(function(e) {
            return e[1]
        }).join(``),
        o = []),
        this.raw(n, `value`, o.concat(e), t),
        n.value.includes(`:`) && !t && this.checkMissedSemicolon(e)
    }
    ,
    t.doubleColon = function(e) {
        throw this.input.error(`Double colon`, {
            offset: e[2]
        }, {
            offset: e[2] + e[1].length
        })
    }
    ,
    t.emptyRule = function(e) {
        var t = new au;
        this.init(t, e[2]),
        t.selector = ``,
        t.raws.between = ``,
        this.current = t
    }
    ,
    t.end = function(e) {
        this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon),
        this.semicolon = !1,
        this.current.raws.after = (this.current.raws.after || ``) + this.spaces,
        this.spaces = ``,
        this.current.parent ? (this.current.source.end = this.getPosition(e[2]),
        this.current.source.end.offset++,
        this.current = this.current.parent) : this.unexpectedClose(e)
    }
    ,
    t.endFile = function() {
        this.current.parent && this.unclosedBlock(),
        this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon),
        this.current.raws.after = (this.current.raws.after || ``) + this.spaces,
        this.root.source.end = this.getPosition(this.tokenizer.position())
    }
    ,
    t.freeSemicolon = function(e) {
        if (this.spaces += e[1],
        this.current.nodes) {
            var t = this.current.nodes[this.current.nodes.length - 1];
            t && t.type === `rule` && !t.raws.ownSemicolon && (t.raws.ownSemicolon = this.spaces,
            this.spaces = ``)
        }
    }
    ,
    t.getPosition = function(e) {
        var t = this.input.fromOffset(e);
        return {
            column: t.col,
            line: t.line,
            offset: e
        }
    }
    ,
    t.init = function(e, t) {
        this.current.push(e),
        e.source = {
            input: this.input,
            start: this.getPosition(t)
        },
        e.raws.before = this.spaces,
        this.spaces = ``,
        e.type !== `comment` && (this.semicolon = !1)
    }
    ,
    t.other = function(e) {
        for (var t = !1, n = null, r = !1, i = null, a = [], o = e[1].startsWith(`--`), s = [], c = e; c; ) {
            if (n = c[0],
            s.push(c),
            n === `(` || n === `[`)
                i ||= c,
                a.push(n === `(` ? `)` : `]`);
            else if (o && r && n === `{`)
                i ||= c,
                a.push(`}`);
            else if (a.length === 0)
                if (n === `;`)
                    if (r) {
                        this.decl(s, o);
                        return
                    } else
                        break;
                else if (n === `{`) {
                    this.rule(s);
                    return
                } else if (n === `}`) {
                    this.tokenizer.back(s.pop()),
                    t = !0;
                    break
                } else
                    n === `:` && (r = !0);
            else
                n === a[a.length - 1] && (a.pop(),
                a.length === 0 && (i = null));
            c = this.tokenizer.nextToken()
        }
        if (this.tokenizer.endOfFile() && (t = !0),
        a.length > 0 && this.unclosedBracket(i),
        t && r) {
            if (!o)
                for (; s.length && (c = s[s.length - 1][0],
                !(c !== `space` && c !== `comment`)); )
                    this.tokenizer.back(s.pop());
            this.decl(s, o)
        } else
            this.unknownWord(s)
    }
    ,
    t.parse = function() {
        for (var e; !this.tokenizer.endOfFile(); )
            switch (e = this.tokenizer.nextToken(),
            e[0]) {
            case `space`:
                this.spaces += e[1];
                break;
            case `;`:
                this.freeSemicolon(e);
                break;
            case `}`:
                this.end(e);
                break;
            case `comment`:
                this.comment(e);
                break;
            case `at-word`:
                this.atrule(e);
                break;
            case `{`:
                this.emptyRule(e);
                break;
            default:
                this.other(e);
                break
            }
        this.endFile()
    }
    ,
    t.precheckMissedSemicolon = function() {}
    ,
    t.raw = function(e, t, n, r) {
        for (var i, a, o = n.length, s = ``, c = !0, l, u, d = 0; d < o; d += 1)
            i = n[d],
            a = i[0],
            a === `space` && d === o - 1 && !r ? c = !1 : a === `comment` ? (u = n[d - 1] ? n[d - 1][0] : `empty`,
            l = n[d + 1] ? n[d + 1][0] : `empty`,
            !ou[u] && !ou[l] ? s.slice(-1) === `,` ? c = !1 : s += i[1] : c = !1) : s += i[1];
        if (!c) {
            var f = n.reduce(function(e, t) {
                return e + t[1]
            }, ``);
            e.raws[t] = {
                raw: f,
                value: s
            }
        }
        e[t] = s
    }
    ,
    t.rule = function(e) {
        e.pop();
        var t = new au;
        this.init(t, e[0][2]),
        t.raws.between = this.spacesAndCommentsFromEnd(e),
        this.raw(t, `selector`, e),
        this.current = t
    }
    ,
    t.spacesAndCommentsFromEnd = function(e) {
        for (var t, n = ``; e.length && (t = e[e.length - 1][0],
        !(t !== `space` && t !== `comment`)); )
            n = e.pop()[1] + n;
        return n
    }
    ,
    t.spacesAndCommentsFromStart = function(e) {
        for (var t, n = ``; e.length && (t = e[0][0],
        !(t !== `space` && t !== `comment`)); )
            n += e.shift()[1];
        return n
    }
    ,
    t.spacesFromEnd = function(e) {
        for (var t, n = ``; e.length && (t = e[e.length - 1][0],
        t === `space`); )
            n = e.pop()[1] + n;
        return n
    }
    ,
    t.stringFrom = function(e, t) {
        for (var n = ``, r = t; r < e.length; r++)
            n += e[r][1];
        return e.splice(t, e.length - t),
        n
    }
    ,
    t.unclosedBlock = function() {
        var e = this.current.source.start;
        throw this.input.error(`Unclosed block`, e.line, e.column)
    }
    ,
    t.unclosedBracket = function(e) {
        throw this.input.error(`Unclosed bracket`, {
            offset: e[2]
        }, {
            offset: e[2] + 1
        })
    }
    ,
    t.unexpectedClose = function(e) {
        throw this.input.error(`Unexpected }`, {
            offset: e[2]
        }, {
            offset: e[2] + 1
        })
    }
    ,
    t.unknownWord = function(e) {
        throw this.input.error(`Unknown word`, {
            offset: e[0][2]
        }, {
            offset: e[0][2] + e[0][1].length
        })
    }
    ,
    t.unnamedAtrule = function(e, t) {
        throw this.input.error(`At-rule without name`, {
            offset: t[2]
        }, {
            offset: t[2] + t[1].length
        })
    }
    ,
    e
}
)()
  , lu = al
  , uu = cu
  , du = Nc;
function fu(e, t) {
    var n = new uu(new du(e,t));
    try {
        n.parse()
    } catch (e) {
        throw e
    }
    return n.root
}
var pu = fu;
fu.default = fu,
lu.registerParse(fu);
var mu = Ws.isClean
  , hu = Ws.my
  , gu = Wc
  , _u = Zs
  , vu = al
  , yu = ul
  , bu = hl
  , xu = pu
  , Su = ql
  , Cu = {
    atrule: `AtRule`,
    comment: `Comment`,
    decl: `Declaration`,
    document: `Document`,
    root: `Root`,
    rule: `Rule`
}
  , wu = {
    AtRule: !0,
    AtRuleExit: !0,
    Comment: !0,
    CommentExit: !0,
    Declaration: !0,
    DeclarationExit: !0,
    Document: !0,
    DocumentExit: !0,
    Once: !0,
    OnceExit: !0,
    postcssPlugin: !0,
    prepare: !0,
    Root: !0,
    RootExit: !0,
    Rule: !0,
    RuleExit: !0
}
  , Tu = {
    Once: !0,
    postcssPlugin: !0,
    prepare: !0
}
  , Eu = 0;
function Du(e) {
    return (e === void 0 ? `undefined` : k(e)) === `object` && typeof e.then == `function`
}
function Ou(e) {
    var t = !1
      , n = Cu[e.type];
    return e.type === `decl` ? t = e.prop.toLowerCase() : e.type === `atrule` && (t = e.name.toLowerCase()),
    t && e.append ? [n, n + `-` + t, Eu, n + `Exit`, n + `Exit-` + t] : t ? [n, n + `-` + t, n + `Exit`, n + `Exit-` + t] : e.append ? [n, Eu, n + `Exit`] : [n, n + `Exit`]
}
function ku(e) {
    return {
        eventIndex: 0,
        events: e.type === `document` ? [`Document`, Eu, `DocumentExit`] : e.type === `root` ? [`Root`, Eu, `RootExit`] : Ou(e),
        iterator: 0,
        node: e,
        visitorIndex: 0,
        visitors: []
    }
}
function Au(e) {
    return e[mu] = !1,
    e.nodes && e.nodes.forEach(function(e) {
        return Au(e)
    }),
    e
}
var ju = {}
  , Mu = (function() {
    function e(t, n, r) {
        var i = this;
        this.stringified = !1,
        this.processed = !1;
        var a;
        if ((n === void 0 ? `undefined` : k(n)) === `object` && n !== null && (n.type === `root` || n.type === `document`))
            a = Au(n);
        else if (O(n, e) || O(n, bu))
            a = Au(n.root),
            n.map && (r.map === void 0 && (r.map = {}),
            r.map.inline || (r.map.inline = !1),
            r.map.prev = n.map);
        else {
            var o = xu;
            r.syntax && (o = r.syntax.parse),
            r.parser && (o = r.parser),
            o.parse && (o = o.parse);
            try {
                a = o(n, r)
            } catch (e) {
                this.processed = !0,
                this.error = e
            }
            a && !a[hu] && vu.rebuild(a)
        }
        this.result = new bu(t,a,r),
        this.helpers = D({}, ju, {
            postcss: ju,
            result: this.result
        }),
        this.plugins = this.processor.plugins.map(function(e) {
            return (e === void 0 ? `undefined` : k(e)) === `object` && e.prepare ? D({}, e, e.prepare(i.result)) : e
        })
    }
    var t = e.prototype;
    return t.async = function() {
        return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing ||= this.runAsync(),
        this.processing)
    }
    ,
    t.catch = function(e) {
        return this.async().catch(e)
    }
    ,
    t.finally = function(e) {
        return this.async().then(e, e)
    }
    ,
    t.getAsyncError = function() {
        throw Error(`Use process(css).then(cb) to work with async plugins`)
    }
    ,
    t.handleError = function(e, t) {
        var n = this.result.lastPlugin;
        try {
            t && t.addToError(e),
            this.error = e,
            e.name === `CssSyntaxError` && !e.plugin ? (e.plugin = n.postcssPlugin,
            e.setMessage()) : n.postcssVersion
        } catch {}
        return e
    }
    ,
    t.prepareVisitors = function() {
        var e = this;
        this.listeners = {};
        for (var t = function(t, n, r) {
            e.listeners[n] || (e.listeners[n] = []),
            e.listeners[n].push([t, r])
        }, n = A(this.plugins), r; !(r = n()).done; ) {
            var i = r.value;
            if ((i === void 0 ? `undefined` : k(i)) === `object`)
                for (var a in i) {
                    if (!wu[a] && /^[A-Z]/.test(a))
                        throw Error(`Unknown event ` + a + ` in ` + i.postcssPlugin + `. Try to update PostCSS (` + this.processor.version + ` now).`);
                    if (!Tu[a])
                        if (k(i[a]) === `object`)
                            for (var o in i[a])
                                o === `*` ? t(i, a, i[a][o]) : t(i, a + `-` + o.toLowerCase(), i[a][o]);
                        else
                            typeof i[a] == `function` && t(i, a, i[a])
                }
        }
        this.hasListener = Object.keys(this.listeners).length > 0
    }
    ,
    t.runAsync = function() {
        var e = this;
        return $t(function() {
            var t, n, r, i, a, o, s, c, l, u, d, f;
            return dn(this, function(p) {
                switch (p.label) {
                case 0:
                    e.plugin = 0,
                    t = 0,
                    p.label = 1;
                case 1:
                    if (!(t < e.plugins.length))
                        return [3, 6];
                    if (n = e.plugins[t],
                    r = e.runOnRoot(n),
                    !Du(r))
                        return [3, 5];
                    p.label = 2;
                case 2:
                    return p.trys.push([2, 4, , 5]),
                    [4, r];
                case 3:
                    return p.sent(),
                    [3, 5];
                case 4:
                    throw i = p.sent(),
                    e.handleError(i);
                case 5:
                    return t++,
                    [3, 1];
                case 6:
                    if (e.prepareVisitors(),
                    !e.hasListener)
                        return [3, 18];
                    a = e.result.root,
                    p.label = 7;
                case 7:
                    if (a[mu])
                        return [3, 14];
                    a[mu] = !0,
                    o = [ku(a)],
                    p.label = 8;
                case 8:
                    if (!(o.length > 0))
                        return [3, 13];
                    if (s = e.visitTick(o),
                    !Du(s))
                        return [3, 12];
                    p.label = 9;
                case 9:
                    return p.trys.push([9, 11, , 12]),
                    [4, s];
                case 10:
                    return p.sent(),
                    [3, 12];
                case 11:
                    throw c = p.sent(),
                    l = o[o.length - 1].node,
                    e.handleError(c, l);
                case 12:
                    return [3, 8];
                case 13:
                    return [3, 7];
                case 14:
                    if (!e.listeners.OnceExit)
                        return [3, 18];
                    u = function() {
                        var t, n, r, i, o;
                        return dn(this, function(s) {
                            switch (s.label) {
                            case 0:
                                t = f.value,
                                n = t[0],
                                r = t[1],
                                e.result.lastPlugin = n,
                                s.label = 1;
                            case 1:
                                return s.trys.push([1, 6, , 7]),
                                a.type === `document` ? (i = a.nodes.map(function(t) {
                                    return r(t, e.helpers)
                                }),
                                [4, Promise.all(i)]) : [3, 3];
                            case 2:
                                return s.sent(),
                                [3, 5];
                            case 3:
                                return [4, r(a, e.helpers)];
                            case 4:
                                s.sent(),
                                s.label = 5;
                            case 5:
                                return [3, 7];
                            case 6:
                                throw o = s.sent(),
                                e.handleError(o);
                            case 7:
                                return [2]
                            }
                        })
                    }
                    ,
                    d = A(e.listeners.OnceExit),
                    p.label = 15;
                case 15:
                    return (f = d()).done ? [3, 18] : [5, fn(u())];
                case 16:
                    p.sent(),
                    p.label = 17;
                case 17:
                    return [3, 15];
                case 18:
                    return e.processed = !0,
                    [2, e.stringify()]
                }
            })
        })()
    }
    ,
    t.runOnRoot = function(e) {
        var t = this;
        this.result.lastPlugin = e;
        try {
            if ((e === void 0 ? `undefined` : k(e)) === `object` && e.Once) {
                if (this.result.root.type === `document`) {
                    var n = this.result.root.nodes.map(function(n) {
                        return e.Once(n, t.helpers)
                    });
                    return Du(n[0]) ? Promise.all(n) : n
                }
                return e.Once(this.result.root, this.helpers)
            } else if (typeof e == `function`)
                return e(this.result.root, this.result)
        } catch (e) {
            throw this.handleError(e)
        }
    }
    ,
    t.stringify = function() {
        if (this.error)
            throw this.error;
        if (this.stringified)
            return this.result;
        this.stringified = !0,
        this.sync();
        var e = this.result.opts
          , t = _u;
        e.syntax && (t = e.syntax.stringify),
        e.stringifier && (t = e.stringifier),
        t.stringify && (t = t.stringify);
        var n = new gu(t,this.result.root,this.result.opts).generate();
        return this.result.css = n[0],
        this.result.map = n[1],
        this.result
    }
    ,
    t.sync = function() {
        if (this.error)
            throw this.error;
        if (this.processed)
            return this.result;
        if (this.processed = !0,
        this.processing)
            throw this.getAsyncError();
        for (var e = A(this.plugins), t; !(t = e()).done; ) {
            var n = t.value;
            if (Du(this.runOnRoot(n)))
                throw this.getAsyncError()
        }
        if (this.prepareVisitors(),
        this.hasListener) {
            for (var r = this.result.root; !r[mu]; )
                r[mu] = !0,
                this.walkSync(r);
            if (this.listeners.OnceExit)
                if (r.type === `document`)
                    for (var i = A(r.nodes), a; !(a = i()).done; ) {
                        var o = a.value;
                        this.visitSync(this.listeners.OnceExit, o)
                    }
                else
                    this.visitSync(this.listeners.OnceExit, r)
        }
        return this.result
    }
    ,
    t.then = function(e, t) {
        return this.async().then(e, t)
    }
    ,
    t.toString = function() {
        return this.css
    }
    ,
    t.visitSync = function(e, t) {
        for (var n = A(e), r; !(r = n()).done; ) {
            var i = r.value
              , a = i[0]
              , o = i[1];
            this.result.lastPlugin = a;
            var s = void 0;
            try {
                s = o(t, this.helpers)
            } catch (e) {
                throw this.handleError(e, t.proxyOf)
            }
            if (t.type !== `root` && t.type !== `document` && !t.parent)
                return !0;
            if (Du(s))
                throw this.getAsyncError()
        }
    }
    ,
    t.visitTick = function(e) {
        var t = e[e.length - 1]
          , n = t.node
          , r = t.visitors;
        if (n.type !== `root` && n.type !== `document` && !n.parent) {
            e.pop();
            return
        }
        if (r.length > 0 && t.visitorIndex < r.length) {
            var i = r[t.visitorIndex]
              , a = i[0]
              , o = i[1];
            t.visitorIndex += 1,
            t.visitorIndex === r.length && (t.visitors = [],
            t.visitorIndex = 0),
            this.result.lastPlugin = a;
            try {
                return o(n.toProxy(), this.helpers)
            } catch (e) {
                throw this.handleError(e, n)
            }
        }
        if (t.iterator !== 0) {
            for (var s = t.iterator, c; c = n.nodes[n.indexes[s]]; )
                if (n.indexes[s] += 1,
                !c[mu]) {
                    c[mu] = !0,
                    e.push(ku(c));
                    return
                }
            t.iterator = 0,
            delete n.indexes[s]
        }
        for (var l = t.events; t.eventIndex < l.length; ) {
            var u = l[t.eventIndex];
            if (t.eventIndex += 1,
            u === Eu) {
                n.nodes && n.nodes.length && (n[mu] = !0,
                t.iterator = n.getIterator());
                return
            } else if (this.listeners[u]) {
                t.visitors = this.listeners[u];
                return
            }
        }
        e.pop()
    }
    ,
    t.walkSync = function(e) {
        var t = this;
        e[mu] = !0;
        for (var n = A(Ou(e)), r; !(r = n()).done; ) {
            var i = r.value;
            if (i === Eu)
                e.nodes && e.each(function(e) {
                    e[mu] || t.walkSync(e)
                });
            else {
                var a = this.listeners[i];
                if (a && this.visitSync(a, e.toProxy()))
                    return
            }
        }
    }
    ,
    t.warnings = function() {
        return this.sync().warnings()
    }
    ,
    E(e, [{
        key: `content`,
        get: function() {
            return this.stringify().content
        }
    }, {
        key: `css`,
        get: function() {
            return this.stringify().css
        }
    }, {
        key: `map`,
        get: function() {
            return this.stringify().map
        }
    }, {
        key: `messages`,
        get: function() {
            return this.sync().messages
        }
    }, {
        key: `opts`,
        get: function() {
            return this.result.opts
        }
    }, {
        key: `processor`,
        get: function() {
            return this.result.processor
        }
    }, {
        key: `root`,
        get: function() {
            return this.sync().root
        }
    }, {
        key: Symbol.toStringTag,
        get: function() {
            return `LazyResult`
        }
    }]),
    e
}
)();
Mu.registerPostcss = function(e) {
    ju = e
}
;
var Nu = Mu;
Mu.default = Mu,
Su.registerLazyResult(Mu),
yu.registerLazyResult(Mu);
var Pu = Wc
  , Fu = Zs
  , Iu = pu
  , Lu = hl
  , Ru = (function() {
    function e(e, t, n) {
        t = t.toString(),
        this.stringified = !1,
        this._processor = e,
        this._css = t,
        this._opts = n,
        this._map = void 0;
        var r, i = Fu;
        this.result = new Lu(this._processor,r,this._opts),
        this.result.css = t;
        var a = this;
        Object.defineProperty(this.result, "root", {
            get: function() {
                return a.root
            }
        });
        var o = new Pu(i,r,this._opts,t);
        if (o.isMap()) {
            var s = o.generate()
              , c = s[0]
              , l = s[1];
            c && (this.result.css = c),
            l && (this.result.map = l)
        } else
            o.clearAnnotation(),
            this.result.css = o.css
    }
    var t = e.prototype;
    return t.async = function() {
        return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
    }
    ,
    t.catch = function(e) {
        return this.async().catch(e)
    }
    ,
    t.finally = function(e) {
        return this.async().then(e, e)
    }
    ,
    t.sync = function() {
        if (this.error)
            throw this.error;
        return this.result
    }
    ,
    t.then = function(e, t) {
        return this.async().then(e, t)
    }
    ,
    t.toString = function() {
        return this._css
    }
    ,
    t.warnings = function() {
        return []
    }
    ,
    E(e, [{
        key: `content`,
        get: function() {
            return this.result.css
        }
    }, {
        key: `css`,
        get: function() {
            return this.result.css
        }
    }, {
        key: `map`,
        get: function() {
            return this.result.map
        }
    }, {
        key: `messages`,
        get: function() {
            return []
        }
    }, {
        key: `opts`,
        get: function() {
            return this.result.opts
        }
    }, {
        key: `processor`,
        get: function() {
            return this.result.processor
        }
    }, {
        key: `root`,
        get: function() {
            if (this._root)
                return this._root;
            var e, t = Iu;
            try {
                e = t(this._css, this._opts)
            } catch (e) {
                this.error = e
            }
            if (this.error)
                throw this.error;
            return this._root = e,
            e
        }
    }, {
        key: Symbol.toStringTag,
        get: function() {
            return `NoWorkResult`
        }
    }]),
    e
}
)()
  , zu = Ru;
Ru.default = Ru;
var Bu = zu
  , Vu = Nu
  , Hu = ul
  , Uu = ql
  , Wu = (function() {
    function e(e) {
        e === void 0 && (e = []),
        this.version = `8.4.38`,
        this.plugins = this.normalize(e)
    }
    var t = e.prototype;
    return t.normalize = function(e) {
        for (var t = [], n = A(e), r; !(r = n()).done; ) {
            var i = r.value;
            if (i.postcss === !0 ? i = i() : i.postcss && (i = i.postcss),
            (i === void 0 ? `undefined` : k(i)) === `object` && Array.isArray(i.plugins))
                t = t.concat(i.plugins);
            else if ((i === void 0 ? `undefined` : k(i)) === `object` && i.postcssPlugin)
                t.push(i);
            else if (typeof i == `function`)
                t.push(i);
            else if (!((i === void 0 ? `undefined` : k(i)) === `object` && (i.parse || i.stringify)))
                throw Error(i + ` is not a PostCSS plugin`)
        }
        return t
    }
    ,
    t.process = function(e, t) {
        return t === void 0 && (t = {}),
        !this.plugins.length && !t.parser && !t.stringifier && !t.syntax ? new Bu(this,e,t) : new Vu(this,e,t)
    }
    ,
    t.use = function(e) {
        return this.plugins = this.plugins.concat(this.normalize([e])),
        this
    }
    ,
    e
}
)()
  , Gu = Wu;
Wu.default = Wu,
Uu.registerProcessor(Wu),
Hu.registerProcessor(Wu);
var Ku = sc
  , qu = vc
  , Ju = Kc
  , Yu = Hl
  , Xu = Nc
  , Zu = ql
  , Qu = $l;
function $u(e, t) {
    if (Array.isArray(e))
        return e.map(function(e) {
            return $u(e)
        });
    var n = e.inputs
      , r = on(e, [`inputs`]);
    if (n) {
        t = [];
        for (var i = A(n), a; !(a = i()).done; ) {
            var o = a.value
              , s = D({}, o, {
                __proto__: Xu.prototype
            });
            s.map &&= D({}, s.map, {
                __proto__: qu.prototype
            }),
            t.push(s)
        }
    }
    if (r.nodes &&= e.nodes.map(function(e) {
        return $u(e, t)
    }),
    r.source) {
        var c = r.source
          , l = c.inputId;
        r.source = on(c, [`inputId`]),
        l != null && (r.source.input = t[l])
    }
    if (r.type === `root`)
        return new Zu(r);
    if (r.type === `decl`)
        return new Ku(r);
    if (r.type === `rule`)
        return new Qu(r);
    if (r.type === `comment`)
        return new Ju(r);
    if (r.type === `atrule`)
        return new Yu(r);
    throw Error(`Unknown node type: ` + e.type)
}
var ed = $u;
$u.default = $u;
var td = Us
  , nd = sc
  , rd = Nu
  , id = al
  , ad = Gu
  , od = Zs
  , sd = ed
  , cd = ul
  , ld = fl
  , ud = Kc
  , dd = Hl
  , fd = hl
  , pd = Nc
  , md = pu
  , hd = Yl
  , gd = $l
  , _d = ql
  , vd = ac;
function I() {
    var e = [...arguments];
    return e.length === 1 && Array.isArray(e[0]) && (e = e[0]),
    new ad(e)
}
I.plugin = function(e, t) {
    var n = !1;
    function r() {
        var r = [...arguments];
        console && console.warn && !n && (n = !0,
        {}.LANG && {}.LANG.startsWith(`cn`));
        var i = t.apply(void 0, [].concat(r));
        return i.postcssPlugin = e,
        i.postcssVersion = new ad().version,
        i
    }
    var i;
    return Object.defineProperty(r, "postcss", {
        get: function() {
            return i ||= r(),
            i
        }
    }),
    r.process = function(e, t, n) {
        return I([r(n)]).process(e, t)
    }
    ,
    r
}
,
I.stringify = od,
I.parse = md,
I.fromJSON = sd,
I.list = hd,
I.comment = function(e) {
    return new ud(e)
}
,
I.atRule = function(e) {
    return new dd(e)
}
,
I.decl = function(e) {
    return new nd(e)
}
,
I.rule = function(e) {
    return new gd(e)
}
,
I.root = function(e) {
    return new _d(e)
}
,
I.document = function(e) {
    return new cd(e)
}
,
I.CssSyntaxError = td,
I.Declaration = nd,
I.Container = id,
I.Processor = ad,
I.Document = cd,
I.Comment = ud,
I.Warning = ld,
I.AtRule = dd,
I.Result = fd,
I.Input = pd,
I.Rule = gd,
I.Root = _d,
I.Node = vd,
rd.registerPostcss(I);
var yd = I;
I.default = I;
var bd = Ps(yd);
bd.stringify,
bd.fromJSON,
bd.plugin,
bd.parse,
bd.list,
bd.document,
bd.comment,
bd.atRule,
bd.rule,
bd.decl,
bd.root,
bd.CssSyntaxError,
bd.Declaration,
bd.Container,
bd.Processor,
bd.Document,
bd.Comment,
bd.Warning,
bd.AtRule,
bd.Result,
bd.Input,
bd.Rule,
bd.Root,
bd.Node;
var xd = (function() {
    function e() {
        Ns(this, `parentElement`, null),
        Ns(this, `parentNode`, null),
        Ns(this, `ownerDocument`),
        Ns(this, `firstChild`, null),
        Ns(this, `lastChild`, null),
        Ns(this, `previousSibling`, null),
        Ns(this, `nextSibling`, null),
        Ns(this, `ELEMENT_NODE`, 1),
        Ns(this, `TEXT_NODE`, 3),
        Ns(this, `nodeType`),
        Ns(this, `nodeName`),
        Ns(this, `RRNodeType`)
    }
    var t = e.prototype;
    return t.contains = function(t) {
        if (!O(t, e) || t.ownerDocument !== this.ownerDocument)
            return !1;
        if (t === this)
            return !0;
        for (; t.parentNode; ) {
            if (t.parentNode === this)
                return !0;
            t = t.parentNode
        }
        return !1
    }
    ,
    t.appendChild = function(e) {
        throw Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.`)
    }
    ,
    t.insertBefore = function(e, t) {
        throw Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.`)
    }
    ,
    t.removeChild = function(e) {
        throw Error(`RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.`)
    }
    ,
    t.toString = function() {
        return `RRNode`
    }
    ,
    E(e, [{
        key: `childNodes`,
        get: function() {
            for (var e = [], t = this.firstChild; t; )
                e.push(t),
                t = t.nextSibling;
            return e
        }
    }]),
    e
}
)()
  , Sd = {
    Node: [`childNodes`, `parentNode`, `parentElement`, `textContent`],
    ShadowRoot: [`host`, `styleSheets`],
    Element: [`shadowRoot`, `querySelector`, `querySelectorAll`],
    MutationObserver: []
}
  , Cd = {
    Node: [`contains`, `getRootNode`],
    ShadowRoot: [`getSelection`],
    Element: [],
    MutationObserver: [`constructor`]
}
  , wd = {}
  , Td = function() {
    return !!globalThis.Zone
};
function Ed(e) {
    if (wd[e])
        return wd[e];
    var t = globalThis[e]
      , n = t.prototype
      , r = e in Sd ? Sd[e] : void 0
      , i = !!(r && r.every(function(e) {
        return !!(Object.getOwnPropertyDescriptor(n, e)?.get)?.toString().includes(`[native code]`)
    }))
      , a = e in Cd ? Cd[e] : void 0
      , o = !!(a && a.every(function(e) {
        return typeof n[e] == `function` && n[e]?.toString().includes(`[native code]`)
    }));
    if (i && o && !Td())
        return wd[e] = t.prototype,
        t.prototype;
    try {
        var s = document.createElement(`iframe`);
        document.body.appendChild(s);
        var c = s.contentWindow;
        if (!c)
            return t.prototype;
        var l = c[e].prototype;
        return document.body.removeChild(s),
        l ? wd[e] = l : n
    } catch {
        return n
    }
}
var Dd = {};
function Od(e, t, n) {
    var r = e + `.` + String(n);
    if (Dd[r])
        return Dd[r].call(t);
    var i = Ed(e)
      , a = Object.getOwnPropertyDescriptor(i, n)?.get;
    return a ? (Dd[r] = a,
    a.call(t)) : t[n]
}
var kd = {};
function Ad(e, t, n) {
    var r = e + `.` + String(n);
    if (kd[r])
        return kd[r].bind(t);
    var i = Ed(e)[n];
    return typeof i == `function` ? (kd[r] = i,
    i.bind(t)) : t[n]
}
function jd(e) {
    return Od(`Node`, e, `childNodes`)
}
function Md(e) {
    return Od(`Node`, e, `parentNode`)
}
function Nd(e) {
    return Od(`Node`, e, `parentElement`)
}
function Pd(e) {
    return Od(`Node`, e, `textContent`)
}
function Fd(e, t) {
    return Ad(`Node`, e, `contains`)(t)
}
function Id(e) {
    return Ad(`Node`, e, `getRootNode`)()
}
function Ld(e) {
    return !e || !(`host`in e) ? null : Od(`ShadowRoot`, e, `host`)
}
function Rd(e) {
    return e.styleSheets
}
function zd(e) {
    return !e || !(`shadowRoot`in e) ? null : Od(`Element`, e, `shadowRoot`)
}
function Bd(e, t) {
    return Od(`Element`, e, `querySelector`)(t)
}
function Vd(e, t) {
    return Od(`Element`, e, `querySelectorAll`)(t)
}
function Hd() {
    return Ed(`MutationObserver`).constructor
}
function Ud(e, t, n) {
    try {
        if (!(t in e))
            return function() {}
            ;
        var r = e[t]
          , i = n(r);
        return typeof i == `function` && (i.prototype = i.prototype || {},
        Object.defineProperties(i, {
            __rrweb_original__: {
                enumerable: !1,
                value: r
            }
        })),
        e[t] = i,
        function() {
            e[t] = r
        }
    } catch {
        return function() {}
    }
}
var L = {
    childNodes: jd,
    parentNode: Md,
    parentElement: Nd,
    textContent: Pd,
    contains: Fd,
    getRootNode: Id,
    host: Ld,
    styleSheets: Rd,
    shadowRoot: zd,
    querySelector: Bd,
    querySelectorAll: Vd,
    mutationObserver: Hd,
    patch: Ud
};
function Wd(e, t, n) {
    n === void 0 && (n = document);
    var r = {
        capture: !0,
        passive: !0
    };
    return n.addEventListener(e, t, r),
    function() {
        return n.removeEventListener(e, t, r)
    }
}
var Gd = {
    map: {},
    getId: function() {
        return -1
    },
    getNode: function() {
        return null
    },
    removeNodeFromMap: function() {},
    has: function() {
        return !1
    },
    reset: function() {}
};
typeof window < `u` && window.Proxy && window.Reflect && (Gd = new Proxy(Gd,{
    get: function(e, t, n) {
        return Reflect.get(e, t, n)
    }
}));
function Kd(e, t, n) {
    n === void 0 && (n = {});
    var r = null
      , i = 0;
    return function() {
        var a = [...arguments]
          , o = Date.now();
        !i && n.leading === !1 && (i = o);
        var s = t - (o - i)
          , c = this;
        s <= 0 || s > t ? (r &&= (clearTimeout(r),
        null),
        i = o,
        e.apply(c, a)) : !r && n.trailing !== !1 && (r = setTimeout(function() {
            i = n.leading === !1 ? 0 : Date.now(),
            r = null,
            e.apply(c, a)
        }, s))
    }
}
function qd(e, t, n, r, i) {
    i === void 0 && (i = window);
    var a = i.Object.getOwnPropertyDescriptor(e, t);
    return i.Object.defineProperty(e, t, r ? n : {
        set: function(e) {
            var t = this;
            setTimeout(function() {
                n.set.call(t, e)
            }, 0),
            a && a.set && a.set.call(this, e)
        }
    }),
    function() {
        return qd(e, t, a || {}, !0)
    }
}
var Jd = Date.now;
/[1-9][0-9]{12}/.test(Date.now().toString()) || (Jd = function() {
    return new Date().getTime()
}
);
function Yd(e) {
    var t = e.document;
    return {
        left: t.scrollingElement ? t.scrollingElement.scrollLeft : e.pageXOffset === void 0 ? t.documentElement.scrollLeft || t?.body && L.parentElement(t.body)?.scrollLeft || t?.body?.scrollLeft || 0 : e.pageXOffset,
        top: t.scrollingElement ? t.scrollingElement.scrollTop : e.pageYOffset === void 0 ? t?.documentElement.scrollTop || t?.body && L.parentElement(t.body)?.scrollTop || t?.body?.scrollTop || 0 : e.pageYOffset
    }
}
function Xd() {
    return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
}
function Zd() {
    return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
}
function Qd(e) {
    return e ? e.nodeType === e.ELEMENT_NODE ? e : L.parentElement(e) : null
}
function $d(e, t, n, r) {
    if (!e)
        return !1;
    var i = Qd(e);
    if (!i)
        return !1;
    try {
        if (typeof t == `string`) {
            if (i.classList.contains(t) || r && i.closest(`.` + t) !== null)
                return !0
        } else if (Mr(i, t, r))
            return !0
    } catch {}
    return !!(n && (i.matches(n) || r && i.closest(n) !== null))
}
function ef(e, t) {
    return t.getId(e) !== -1
}
function tf(e, t, n) {
    return e.tagName === `TITLE` && n.headTitleMutations ? !0 : t.getId(e) === _r
}
function nf(e, t) {
    if (Un(e))
        return !1;
    var n = t.getId(e);
    if (!t.has(n))
        return !0;
    var r = L.parentNode(e);
    return r && r.nodeType === e.DOCUMENT_NODE ? !1 : r ? nf(r, t) : !0
}
function rf(e) {
    return !!e.changedTouches
}
function af(e) {
    e === void 0 && (e = window),
    `NodeList`in e && !e.NodeList.prototype.forEach && (e.NodeList.prototype.forEach = Array.prototype.forEach),
    `DOMTokenList`in e && !e.DOMTokenList.prototype.forEach && (e.DOMTokenList.prototype.forEach = Array.prototype.forEach)
}
function of(e, t) {
    return !!(e.nodeName === `IFRAME` && t.getMeta(e))
}
function sf(e, t) {
    return !!(e.nodeName === `LINK` && e.nodeType === e.ELEMENT_NODE && e.getAttribute && e.getAttribute(`rel`) === `stylesheet` && t.getMeta(e))
}
function cf(e) {
    return e ? O(e, xd) && `shadowRoot`in e ? !!e.shadowRoot : !!L.shadowRoot(e) : !1
}
var lf = (function() {
    function e() {
        j(this, `id`, 1),
        j(this, `styleIDMap`, new WeakMap),
        j(this, `idStyleMap`, new Map)
    }
    var t = e.prototype;
    return t.getId = function(e) {
        return this.styleIDMap.get(e) ?? -1
    }
    ,
    t.has = function(e) {
        return this.styleIDMap.has(e)
    }
    ,
    t.add = function(e, t) {
        if (this.has(e))
            return this.getId(e);
        var n = t === void 0 ? this.id++ : t;
        return this.styleIDMap.set(e, n),
        this.idStyleMap.set(n, e),
        n
    }
    ,
    t.getStyle = function(e) {
        return this.idStyleMap.get(e) || null
    }
    ,
    t.reset = function() {
        this.styleIDMap = new WeakMap,
        this.idStyleMap = new Map,
        this.id = 1
    }
    ,
    t.generateId = function() {
        return this.id++
    }
    ,
    t.remove = function(e) {
        var t = this.styleIDMap.get(e);
        return t === void 0 ? !1 : (this.styleIDMap.delete(e),
        this.idStyleMap.delete(t),
        !0)
    }
    ,
    e
}
)();
function uf(e) {
    var t = null;
    return `getRootNode`in e && L.getRootNode(e)?.nodeType === Node.DOCUMENT_FRAGMENT_NODE && L.host(L.getRootNode(e)) && (t = L.host(L.getRootNode(e))),
    t
}
function df(e) {
    for (var t = e, n; n = uf(t); )
        t = n;
    return t
}
function ff(e) {
    var t = e.ownerDocument;
    if (!t)
        return !1;
    var n = df(e);
    return L.contains(t, n)
}
function pf(e) {
    var t = e.ownerDocument;
    return t ? L.contains(t, e) || ff(e) : !1
}
var R = (function(e) {
    return e[e.DomContentLoaded = 0] = `DomContentLoaded`,
    e[e.Load = 1] = `Load`,
    e[e.FullSnapshot = 2] = `FullSnapshot`,
    e[e.IncrementalSnapshot = 3] = `IncrementalSnapshot`,
    e[e.Meta = 4] = `Meta`,
    e[e.Custom = 5] = `Custom`,
    e[e.Plugin = 6] = `Plugin`,
    e
}
)(R || {})
  , z = (function(e) {
    return e[e.Mutation = 0] = `Mutation`,
    e[e.MouseMove = 1] = `MouseMove`,
    e[e.MouseInteraction = 2] = `MouseInteraction`,
    e[e.Scroll = 3] = `Scroll`,
    e[e.ViewportResize = 4] = `ViewportResize`,
    e[e.Input = 5] = `Input`,
    e[e.TouchMove = 6] = `TouchMove`,
    e[e.MediaInteraction = 7] = `MediaInteraction`,
    e[e.StyleSheetRule = 8] = `StyleSheetRule`,
    e[e.CanvasMutation = 9] = `CanvasMutation`,
    e[e.Font = 10] = `Font`,
    e[e.Log = 11] = `Log`,
    e[e.Drag = 12] = `Drag`,
    e[e.StyleDeclaration = 13] = `StyleDeclaration`,
    e[e.Selection = 14] = `Selection`,
    e[e.AdoptedStyleSheet = 15] = `AdoptedStyleSheet`,
    e[e.CustomElement = 16] = `CustomElement`,
    e
}
)(z || {})
  , mf = (function(e) {
    return e[e.MouseUp = 0] = `MouseUp`,
    e[e.MouseDown = 1] = `MouseDown`,
    e[e.Click = 2] = `Click`,
    e[e.ContextMenu = 3] = `ContextMenu`,
    e[e.DblClick = 4] = `DblClick`,
    e[e.Focus = 5] = `Focus`,
    e[e.Blur = 6] = `Blur`,
    e[e.TouchStart = 7] = `TouchStart`,
    e[e.TouchMove_Departed = 8] = `TouchMove_Departed`,
    e[e.TouchEnd = 9] = `TouchEnd`,
    e[e.TouchCancel = 10] = `TouchCancel`,
    e
}
)(mf || {})
  , hf = (function(e) {
    return e[e.Mouse = 0] = `Mouse`,
    e[e.Pen = 1] = `Pen`,
    e[e.Touch = 2] = `Touch`,
    e
}
)(hf || {})
  , gf = (function(e) {
    return e[e[`2D`] = 0] = `2D`,
    e[e.WebGL = 1] = `WebGL`,
    e[e.WebGL2 = 2] = `WebGL2`,
    e
}
)(gf || {})
  , _f = (function(e) {
    return e[e.Play = 0] = `Play`,
    e[e.Pause = 1] = `Pause`,
    e[e.Seeked = 2] = `Seeked`,
    e[e.VolumeChange = 3] = `VolumeChange`,
    e[e.RateChange = 4] = `RateChange`,
    e
}
)(_f || {})
  , vf = (function(e) {
    return e[e.Document = 0] = `Document`,
    e[e.DocumentType = 1] = `DocumentType`,
    e[e.Element = 2] = `Element`,
    e[e.Text = 3] = `Text`,
    e[e.CDATA = 4] = `CDATA`,
    e[e.Comment = 5] = `Comment`,
    e
}
)(vf || {});
function yf(e) {
    return `__ln`in e
}
var bf = (function() {
    function e() {
        j(this, `length`, 0),
        j(this, `head`, null),
        j(this, `tail`, null)
    }
    var t = e.prototype;
    return t.get = function(e) {
        if (e >= this.length)
            throw Error(`Position outside of list range`);
        for (var t = this.head, n = 0; n < e; n++)
            t = t?.next || null;
        return t
    }
    ,
    t.addNode = function(e) {
        var t = {
            value: e,
            previous: null,
            next: null
        };
        if (e.__ln = t,
        e.previousSibling && yf(e.previousSibling)) {
            var n = e.previousSibling.__ln.next;
            t.next = n,
            t.previous = e.previousSibling.__ln,
            e.previousSibling.__ln.next = t,
            n && (n.previous = t)
        } else if (e.nextSibling && yf(e.nextSibling) && e.nextSibling.__ln.previous) {
            var r = e.nextSibling.__ln.previous;
            t.previous = r,
            t.next = e.nextSibling.__ln,
            e.nextSibling.__ln.previous = t,
            r && (r.next = t)
        } else
            this.head && (this.head.previous = t),
            t.next = this.head,
            this.head = t;
        t.next === null && (this.tail = t),
        this.length++
    }
    ,
    t.removeNode = function(e) {
        var t = e.__ln;
        this.head && (t.previous ? (t.previous.next = t.next,
        t.next ? t.next.previous = t.previous : this.tail = t.previous) : (this.head = t.next,
        this.head ? this.head.previous = null : this.tail = null),
        e.__ln && delete e.__ln,
        this.length--)
    }
    ,
    e
}
)()
  , xf = function(e, t) {
    return e + `@` + t
}
  , Sf = (function() {
    function e() {
        var e = this;
        j(this, `frozen`, !1),
        j(this, `locked`, !1),
        j(this, `texts`, []),
        j(this, `attributes`, []),
        j(this, `attributeMap`, new WeakMap),
        j(this, `removes`, []),
        j(this, `mapRemoves`, []),
        j(this, `movedMap`, {}),
        j(this, `addedSet`, new Set),
        j(this, `movedSet`, new Set),
        j(this, `droppedSet`, new Set),
        j(this, `removesSubTreeCache`, new Set),
        j(this, `mutationCb`),
        j(this, `blockClass`),
        j(this, `blockSelector`),
        j(this, `maskTextClass`),
        j(this, `maskTextSelector`),
        j(this, `inlineStylesheet`),
        j(this, `maskInputOptions`),
        j(this, `maskTextFn`),
        j(this, `maskInputFn`),
        j(this, `keepIframeSrcFn`),
        j(this, `recordCanvas`),
        j(this, `inlineImages`),
        j(this, `slimDOMOptions`),
        j(this, `dataURLOptions`),
        j(this, `doc`),
        j(this, `mirror`),
        j(this, `iframeManager`),
        j(this, `stylesheetManager`),
        j(this, `shadowDomManager`),
        j(this, `canvasManager`),
        j(this, `processedNodeManager`),
        j(this, `unattachedDoc`),
        j(this, `processMutations`, function(t) {
            t.forEach(e.processMutation),
            e.emit()
        }),
        j(this, `emit`, function() {
            if (!(e.frozen || e.locked)) {
                for (var t = [], n = new Set, r = new bf, i = function(t) {
                    for (var n = t, r = _r; r === _r; )
                        n &&= n.nextSibling,
                        r = n && e.mirror.getId(n);
                    return r
                }, a = function(a) {
                    var o = L.parentNode(a);
                    if (!(!o || !pf(a))) {
                        var s = !1;
                        if (a.nodeType === Node.TEXT_NODE) {
                            var c = o.tagName;
                            if (c === `TEXTAREA`)
                                return;
                            c === `STYLE` && e.addedSet.has(o) && (s = !0)
                        }
                        var l = Un(o) ? e.mirror.getId(uf(a)) : e.mirror.getId(o)
                          , u = i(a);
                        if (l === -1 || u === -1)
                            return r.addNode(a);
                        var d = Vr(a, {
                            doc: e.doc,
                            mirror: e.mirror,
                            blockClass: e.blockClass,
                            blockSelector: e.blockSelector,
                            maskTextClass: e.maskTextClass,
                            maskTextSelector: e.maskTextSelector,
                            skipChild: !0,
                            newlyAddedElement: !0,
                            inlineStylesheet: e.inlineStylesheet,
                            maskInputOptions: e.maskInputOptions,
                            maskTextFn: e.maskTextFn,
                            maskInputFn: e.maskInputFn,
                            slimDOMOptions: e.slimDOMOptions,
                            dataURLOptions: e.dataURLOptions,
                            recordCanvas: e.recordCanvas,
                            inlineImages: e.inlineImages,
                            onSerialize: function(t) {
                                of(t, e.mirror) && e.iframeManager.addIframe(t),
                                sf(t, e.mirror) && e.stylesheetManager.trackLinkElement(t),
                                cf(a) && e.shadowDomManager.addShadowRoot(L.shadowRoot(a), e.doc)
                            },
                            onIframeLoad: function(t, n) {
                                e.iframeManager.attachIframe(t, n),
                                e.shadowDomManager.observeAttachShadow(t)
                            },
                            onStylesheetLoad: function(t, n) {
                                e.stylesheetManager.attachLinkElement(t, n)
                            },
                            cssCaptured: s
                        });
                        d && (t.push({
                            parentId: l,
                            nextId: u,
                            node: d
                        }),
                        n.add(d.id))
                    }
                }; e.mapRemoves.length; ) {
                    var o = e.mapRemoves.shift();
                    if (o.nodeName === `IFRAME`)
                        try {
                            e.iframeManager.removeIframe(o)
                        } catch {}
                    else
                        e.stylesheetManager.cleanupStylesheetsForRemovedNode(o);
                    e.mirror.removeNodeFromMap(o)
                }
                for (var s = A(e.movedSet), c; !(c = s()).done; ) {
                    var l = c.value;
                    Tf(e.removesSubTreeCache, l, e.mirror) && !e.movedSet.has(L.parentNode(l)) || a(l)
                }
                for (var u = A(e.addedSet), d; !(d = u()).done; ) {
                    var f = d.value;
                    !Df(e.droppedSet, f) && !Tf(e.removesSubTreeCache, f, e.mirror) || Df(e.movedSet, f) ? a(f) : e.droppedSet.add(f)
                }
                for (var p = null; r.length; ) {
                    var m = null;
                    if (p) {
                        var h = e.mirror.getId(L.parentNode(p.value))
                          , g = i(p.value);
                        h !== -1 && g !== -1 && (m = p)
                    }
                    if (!m)
                        for (var _ = r.tail; _; ) {
                            var v = _;
                            if (_ = _.previous,
                            v) {
                                var y = e.mirror.getId(L.parentNode(v.value));
                                if (i(v.value) === -1)
                                    continue;
                                if (y !== -1) {
                                    m = v;
                                    break
                                } else {
                                    var b = v.value
                                      , x = L.parentNode(b);
                                    if (x && x.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                                        var S = L.host(x);
                                        if (e.mirror.getId(S) !== -1) {
                                            m = v;
                                            break
                                        }
                                    }
                                }
                            }
                        }
                    if (!m) {
                        for (; r.head; )
                            r.removeNode(r.head.value);
                        break
                    }
                    p = m.previous,
                    r.removeNode(m.value),
                    a(m.value)
                }
                var ee = {
                    texts: e.texts.map(function(t) {
                        var n = t.node
                          , r = L.parentNode(n);
                        return r && r.tagName === `TEXTAREA` && e.genTextAreaValueMutation(r),
                        {
                            id: e.mirror.getId(n),
                            value: t.value
                        }
                    }).filter(function(e) {
                        return !n.has(e.id)
                    }).filter(function(t) {
                        return e.mirror.has(t.id)
                    }),
                    attributes: e.attributes.map(function(t) {
                        var n = t.attributes;
                        if (typeof n.style == `string`) {
                            var r = JSON.stringify(t.styleDiff)
                              , i = JSON.stringify(t._unchangedStyles);
                            r.length < n.style.length && (r + i).split(`var(`).length === n.style.split(`var(`).length && (n.style = t.styleDiff)
                        }
                        return {
                            id: e.mirror.getId(t.node),
                            attributes: n
                        }
                    }).filter(function(e) {
                        return !n.has(e.id)
                    }).filter(function(t) {
                        return e.mirror.has(t.id)
                    }),
                    removes: e.removes,
                    adds: t
                };
                !ee.texts.length && !ee.attributes.length && !ee.removes.length && !ee.adds.length || (e.texts = [],
                e.attributes = [],
                e.attributeMap = new WeakMap,
                e.removes = [],
                e.addedSet = new Set,
                e.movedSet = new Set,
                e.droppedSet = new Set,
                e.removesSubTreeCache = new Set,
                e.movedMap = {},
                e.mutationCb(ee))
            }
        }),
        j(this, `genTextAreaValueMutation`, function(t) {
            var n = e.attributeMap.get(t);
            n || (n = {
                node: t,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
            },
            e.attributes.push(n),
            e.attributeMap.set(t, n));
            var r = Array.from(L.childNodes(t), function(e) {
                return L.textContent(e) || ``
            }).join(``);
            n.attributes.value = er({
                element: t,
                maskInputOptions: e.maskInputOptions,
                tagName: t.tagName,
                type: ir(t),
                value: r,
                maskInputFn: e.maskInputFn
            })
        }),
        j(this, `processMutation`, function(t) {
            if (!tf(t.target, e.mirror, e.slimDOMOptions))
                switch (t.type) {
                case `characterData`:
                    var n = L.textContent(t.target);
                    !$d(t.target, e.blockClass, e.blockSelector, !1) && n !== t.oldValue && e.texts.push({
                        value: Nr(t.target, e.maskTextClass, e.maskTextSelector, !0) && n ? e.maskTextFn ? e.maskTextFn(n, Qd(t.target)) : n.replace(/[\S]/g, `*`) : n,
                        node: t.target
                    });
                    break;
                case `attributes`:
                    var r = t.target
                      , i = t.attributeName
                      , a = t.target.getAttribute(i);
                    if (i === `value`) {
                        var o = ir(r);
                        a = er({
                            element: r,
                            maskInputOptions: e.maskInputOptions,
                            tagName: r.tagName,
                            type: o,
                            value: a,
                            maskInputFn: e.maskInputFn
                        })
                    }
                    if ($d(t.target, e.blockClass, e.blockSelector, !1) || a === t.oldValue)
                        return;
                    var s = e.attributeMap.get(t.target);
                    if (r.tagName === `IFRAME` && i === `src` && !e.keepIframeSrcFn(a))
                        if (!r.contentDocument)
                            i = `rr_src`;
                        else
                            return;
                    if (s || (s = {
                        node: t.target,
                        attributes: {},
                        styleDiff: {},
                        _unchangedStyles: {}
                    },
                    e.attributes.push(s),
                    e.attributeMap.set(t.target, s)),
                    i === `type` && r.tagName === `INPUT` && (t.oldValue || ``).toLowerCase() === `password` && r.setAttribute(`data-rr-is-password`, `true`),
                    !Ar(r.tagName, i))
                        if (s.attributes[i] = kr(e.doc, tr(r.tagName), tr(i), a),
                        i === `style`) {
                            if (!e.unattachedDoc)
                                try {
                                    e.unattachedDoc = document.implementation.createHTMLDocument()
                                } catch {
                                    e.unattachedDoc = e.doc
                                }
                            var c = e.unattachedDoc.createElement(`span`);
                            t.oldValue && c.setAttribute(`style`, t.oldValue);
                            for (var l = A(Array.from(r.style)), u; !(u = l()).done; ) {
                                var d = u.value
                                  , f = r.style.getPropertyValue(d)
                                  , p = r.style.getPropertyPriority(d);
                                f !== c.style.getPropertyValue(d) || p !== c.style.getPropertyPriority(d) ? p === `` ? s.styleDiff[d] = f : s.styleDiff[d] = [f, p] : s._unchangedStyles[d] = [f, p]
                            }
                            for (var m = A(Array.from(c.style)), h; !(h = m()).done; ) {
                                var g = h.value;
                                r.style.getPropertyValue(g) === `` && (s.styleDiff[g] = !1)
                            }
                        } else
                            i === `open` && r.tagName === `DIALOG` && (r.matches(`dialog:modal`) ? s.attributes.rr_open_mode = `modal` : s.attributes.rr_open_mode = `non-modal`);
                    break;
                case `childList`:
                    if ($d(t.target, e.blockClass, e.blockSelector, !0))
                        return;
                    if (t.target.tagName === `TEXTAREA`) {
                        e.genTextAreaValueMutation(t.target);
                        return
                    }
                    t.addedNodes.forEach(function(n) {
                        return e.genAdds(n, t.target)
                    }),
                    t.removedNodes.forEach(function(n) {
                        var r = e.mirror.getId(n)
                          , i = Un(t.target) ? e.mirror.getId(L.host(t.target)) : e.mirror.getId(t.target);
                        $d(t.target, e.blockClass, e.blockSelector, !1) || tf(n, e.mirror, e.slimDOMOptions) || !ef(n, e.mirror) || (e.addedSet.has(n) ? (Cf(e.addedSet, n),
                        e.droppedSet.add(n)) : e.addedSet.has(t.target) && r === -1 || nf(t.target, e.mirror) || (e.movedSet.has(n) && e.movedMap[xf(r, i)] ? Cf(e.movedSet, n) : (e.removes.push({
                            parentId: i,
                            id: r,
                            isShadow: Un(t.target) && Wn(t.target) ? !0 : void 0
                        }),
                        wf(n, e.removesSubTreeCache))),
                        e.mapRemoves.push(n))
                    });
                    break
                }
        }),
        j(this, `genAdds`, function(t, n) {
            if (!e.processedNodeManager.inOtherBuffer(t, e) && !(e.addedSet.has(t) || e.movedSet.has(t))) {
                if (e.mirror.hasNode(t)) {
                    if (tf(t, e.mirror, e.slimDOMOptions))
                        return;
                    e.movedSet.add(t);
                    var r = null;
                    n && e.mirror.hasNode(n) && (r = e.mirror.getId(n)),
                    r && r !== -1 && (e.movedMap[xf(e.mirror.getId(t), r)] = !0)
                } else
                    e.addedSet.add(t),
                    e.droppedSet.delete(t);
                $d(t, e.blockClass, e.blockSelector, !1) || (L.childNodes(t).forEach(function(t) {
                    return e.genAdds(t)
                }),
                cf(t) && L.childNodes(L.shadowRoot(t)).forEach(function(n) {
                    e.processedNodeManager.add(n, e),
                    e.genAdds(n, t)
                }))
            }
        })
    }
    var t = e.prototype;
    return t.init = function(e) {
        var t = this;
        [`mutationCb`, `blockClass`, `blockSelector`, `maskTextClass`, `maskTextSelector`, `inlineStylesheet`, `maskInputOptions`, `maskTextFn`, `maskInputFn`, `keepIframeSrcFn`, `recordCanvas`, `inlineImages`, `slimDOMOptions`, `dataURLOptions`, `doc`, `mirror`, `iframeManager`, `stylesheetManager`, `shadowDomManager`, `canvasManager`, `processedNodeManager`].forEach(function(n) {
            t[n] = e[n]
        })
    }
    ,
    t.freeze = function() {
        this.frozen = !0,
        this.canvasManager.freeze()
    }
    ,
    t.unfreeze = function() {
        this.frozen = !1,
        this.canvasManager.unfreeze(),
        this.emit()
    }
    ,
    t.isFrozen = function() {
        return this.frozen
    }
    ,
    t.lock = function() {
        this.locked = !0,
        this.canvasManager.lock()
    }
    ,
    t.unlock = function() {
        this.locked = !1,
        this.canvasManager.unlock(),
        this.emit()
    }
    ,
    t.reset = function() {
        this.shadowDomManager.reset(),
        this.canvasManager.reset()
    }
    ,
    t.getDoc = function() {
        return this.doc
    }
    ,
    e
}
)();
function Cf(e, t) {
    e.delete(t),
    L.childNodes(t).forEach(function(t) {
        return Cf(e, t)
    })
}
function wf(e, t) {
    for (var n = [e]; n.length; ) {
        var r = n.pop();
        t.has(r) || (t.add(r),
        L.childNodes(r).forEach(function(e) {
            return n.push(e)
        }))
    }
}
function Tf(e, t, n) {
    return e.size === 0 ? !1 : Ef(e, t)
}
function Ef(e, t, n) {
    var r = L.parentNode(t);
    return r ? e.has(r) : !1
}
function Df(e, t) {
    return e.size === 0 ? !1 : Of(e, t)
}
function Of(e, t) {
    var n = L.parentNode(t);
    return n ? e.has(n) ? !0 : Of(e, n) : !1
}
var kf;
function Af(e) {
    kf = e
}
function jf() {
    kf = void 0
}
var B = function(e) {
    return kf ? function() {
        var t = [...arguments];
        try {
            return e.apply(void 0, [].concat(t))
        } catch (e) {
            if (kf && kf(e) === !0)
                return;
            throw e
        }
    }
    : e
}
  , Mf = [];
function Nf(e) {
    try {
        if (`composedPath`in e) {
            var t = e.composedPath();
            if (t.length)
                return t[0]
        } else if (`path`in e && e.path.length)
            return e.path[0]
    } catch {}
    return e && e.target
}
function Pf(e, t) {
    var n = new Sf;
    Mf.push(n),
    n.init(e);
    var r = new (Hd())(B(n.processMutations.bind(n)));
    return r.observe(t, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
    }),
    r
}
function Ff(e) {
    for (var t = Mf.length - 1; t >= 0; t--)
        Mf[t].getDoc() === e && Mf.splice(t, 1)
}
function If(e) {
    var t = e.mousemoveCb
      , n = e.sampling
      , r = e.doc
      , i = e.mirror;
    if (n.mousemove === !1)
        return function() {}
        ;
    var a = typeof n.mousemove == `number` ? n.mousemove : 50, o = typeof n.mousemoveCallback == `number` ? n.mousemoveCallback : 500, s = [], c, l = Kd(B(function(e) {
        var n = Date.now() - c;
        t(s.map(function(e) {
            return e.timeOffset -= n,
            e
        }), e),
        s = [],
        c = null
    }), o), u = B(Kd(B(function(e) {
        var t = Nf(e)
          , n = rf(e) ? e.changedTouches[0] : e
          , r = n.clientX
          , a = n.clientY;
        c ||= Jd(),
        s.push({
            x: r,
            y: a,
            id: i.getId(t),
            timeOffset: Jd() - c
        }),
        l(typeof DragEvent < `u` && O(e, DragEvent) ? z.Drag : O(e, MouseEvent) ? z.MouseMove : z.TouchMove)
    }), a, {
        trailing: !1
    })), d = [Wd(`mousemove`, u, r), Wd(`touchmove`, u, r), Wd(`drag`, u, r)];
    return B(function() {
        d.forEach(function(e) {
            return e()
        })
    })
}
function Lf(e) {
    var t = e.mouseInteractionCb
      , n = e.doc
      , r = e.mirror
      , i = e.blockClass
      , a = e.blockSelector
      , o = e.sampling;
    if (o.mouseInteraction === !1)
        return function() {}
        ;
    var s = o.mouseInteraction === !0 || o.mouseInteraction === void 0 ? {} : o.mouseInteraction
      , c = []
      , l = null
      , u = function(e) {
        return function(n) {
            var o = Nf(n);
            if (!$d(o, i, a, !0)) {
                var s = null
                  , c = e;
                if (`pointerType`in n) {
                    switch (n.pointerType) {
                    case `mouse`:
                        s = hf.Mouse;
                        break;
                    case `touch`:
                        s = hf.Touch;
                        break;
                    case `pen`:
                        s = hf.Pen;
                        break
                    }
                    s === hf.Touch ? mf[e] === mf.MouseDown ? c = `TouchStart` : mf[e] === mf.MouseUp && (c = `TouchEnd`) : hf.Pen
                } else
                    rf(n) && (s = hf.Touch);
                s === null ? mf[e] === mf.Click && (s = l,
                l = null) : (l = s,
                (c.startsWith(`Touch`) && s === hf.Touch || c.startsWith(`Mouse`) && s === hf.Mouse) && (s = null));
                var u = rf(n) ? n.changedTouches[0] : n;
                if (u) {
                    var d = r.getId(o)
                      , f = u.clientX
                      , p = u.clientY;
                    B(t)(D({
                        type: mf[c],
                        id: d,
                        x: f,
                        y: p
                    }, s !== null && {
                        pointerType: s
                    }))
                }
            }
        }
    };
    return Object.keys(mf).filter(function(e) {
        return Number.isNaN(Number(e)) && !e.endsWith(`_Departed`) && s[e] !== !1
    }).forEach(function(e) {
        var t = tr(e)
          , r = u(e);
        if (window.PointerEvent)
            switch (mf[e]) {
            case mf.MouseDown:
            case mf.MouseUp:
                t = t.replace(`mouse`, `pointer`);
                break;
            case mf.TouchStart:
            case mf.TouchEnd:
                return
            }
        c.push(Wd(t, r, n))
    }),
    B(function() {
        c.forEach(function(e) {
            return e()
        })
    })
}
function Rf(e) {
    var t = e.scrollCb
      , n = e.doc
      , r = e.mirror
      , i = e.blockClass
      , a = e.blockSelector
      , o = e.sampling;
    return Wd(`scroll`, B(Kd(B(function(e) {
        var o = Nf(e);
        if (!(!o || $d(o, i, a, !0))) {
            var s = r.getId(o);
            if (o === n && n.defaultView) {
                var c = Yd(n.defaultView);
                t({
                    id: s,
                    x: c.left,
                    y: c.top
                })
            } else
                t({
                    id: s,
                    x: o.scrollLeft,
                    y: o.scrollTop
                })
        }
    }), o.scroll || 100)), n)
}
function zf(e, t) {
    var n = e.viewportResizeCb
      , r = t.win
      , i = -1
      , a = -1;
    return Wd(`resize`, B(Kd(B(function() {
        var e = Xd()
          , t = Zd();
        (i !== e || a !== t) && (n({
            width: Number(t),
            height: Number(e)
        }),
        i = e,
        a = t)
    }), 200)), r)
}
var Bf = [`INPUT`, `TEXTAREA`, `SELECT`]
  , Vf = new WeakMap;
function Hf(e) {
    var t = e.inputCb
      , n = e.doc
      , r = e.mirror
      , i = e.blockClass
      , a = e.blockSelector
      , o = e.ignoreClass
      , s = e.ignoreSelector
      , c = e.maskInputOptions
      , l = e.maskInputFn
      , u = e.sampling
      , d = e.userTriggeredOnInput;
    function f(e) {
        var t = Nf(e)
          , r = e.isTrusted
          , u = t && t.tagName;
        if (t && u === `OPTION` && (t = L.parentElement(t)),
        !(!t || !u || Bf.indexOf(u) < 0 || $d(t, i, a, !0)) && !(t.classList.contains(o) || s && t.matches(s))) {
            var f = t.value
              , m = !1
              , h = ir(t) || ``;
            h === `radio` || h === `checkbox` ? m = t.checked : (c[u.toLowerCase()] || c[h]) && (f = er({
                element: t,
                maskInputOptions: c,
                tagName: u,
                type: h,
                value: f,
                maskInputFn: l
            })),
            p(t, d ? {
                text: f,
                isChecked: m,
                userTriggered: r
            } : {
                text: f,
                isChecked: m
            });
            var g = t.name;
            h === `radio` && g && m && n.querySelectorAll(`input[type="radio"][name="` + g + `"]`).forEach(function(e) {
                if (e !== t) {
                    var n = e.value;
                    p(e, d ? {
                        text: n,
                        isChecked: !m,
                        userTriggered: !1
                    } : {
                        text: n,
                        isChecked: !m
                    })
                }
            })
        }
    }
    function p(e, n) {
        var i = Vf.get(e);
        if (!i || i.text !== n.text || i.isChecked !== n.isChecked) {
            Vf.set(e, n);
            var a = r.getId(e);
            B(t)(D({}, n, {
                id: a
            }))
        }
    }
    var m = (u.input === `last` ? [`change`] : [`input`, `change`]).map(function(e) {
        return Wd(e, B(f), n)
    })
      , h = n.defaultView;
    if (!h)
        return function() {
            m.forEach(function(e) {
                return e()
            })
        }
        ;
    var g = h.Object.getOwnPropertyDescriptor(h.HTMLInputElement.prototype, `value`)
      , _ = [[h.HTMLInputElement.prototype, `value`], [h.HTMLInputElement.prototype, `checked`], [h.HTMLSelectElement.prototype, `value`], [h.HTMLTextAreaElement.prototype, `value`], [h.HTMLSelectElement.prototype, `selectedIndex`], [h.HTMLOptionElement.prototype, `selected`]];
    if (g && g.set) {
        var v;
        (v = m).push.apply(v, [].concat(_.map(function(e) {
            return qd(e[0], e[1], {
                set: function() {
                    B(f)({
                        target: this,
                        isTrusted: !1
                    })
                }
            }, !1, h)
        })))
    }
    return B(function() {
        m.forEach(function(e) {
            return e()
        })
    })
}
function Uf(e) {
    var t = [];
    function n(e, t) {
        if (ep(`CSSGroupingRule`) && O(e.parentRule, CSSGroupingRule) || ep(`CSSMediaRule`) && O(e.parentRule, CSSMediaRule) || ep(`CSSSupportsRule`) && O(e.parentRule, CSSSupportsRule) || ep(`CSSConditionRule`) && O(e.parentRule, CSSConditionRule)) {
            var n = Array.from(e.parentRule.cssRules).indexOf(e);
            t.unshift(n)
        } else if (e.parentStyleSheet) {
            var r = Array.from(e.parentStyleSheet.cssRules).indexOf(e);
            t.unshift(r)
        }
        return t
    }
    return n(e, t)
}
function Wf(e, t, n) {
    var r, i;
    return e ? (e.ownerNode ? r = t.getId(e.ownerNode) : i = n.getId(e),
    {
        styleId: i,
        id: r
    }) : {}
}
function Gf(e, t) {
    var n = e.styleSheetRuleCb
      , r = e.mirror
      , i = e.stylesheetManager
      , a = t.win;
    if (!a.CSSStyleSheet || !a.CSSStyleSheet.prototype)
        return function() {}
        ;
    var o = a.CSSStyleSheet.prototype.insertRule;
    a.CSSStyleSheet.prototype.insertRule = new Proxy(o,{
        apply: B(function(e, t, a) {
            var o = a[0]
              , s = a[1]
              , c = Wf(t, r, i.styleMirror)
              , l = c.id
              , u = c.styleId;
            return (l && l !== -1 || u && u !== -1) && n({
                id: l,
                styleId: u,
                adds: [{
                    rule: o,
                    index: s
                }]
            }),
            e.apply(t, a)
        })
    }),
    a.CSSStyleSheet.prototype.addRule = function(e, t, n) {
        n === void 0 && (n = this.cssRules.length);
        var r = e + ` { ` + t + ` }`;
        return a.CSSStyleSheet.prototype.insertRule.apply(this, [r, n])
    }
    ;
    var s = a.CSSStyleSheet.prototype.deleteRule;
    a.CSSStyleSheet.prototype.deleteRule = new Proxy(s,{
        apply: B(function(e, t, a) {
            var o = a[0]
              , s = Wf(t, r, i.styleMirror)
              , c = s.id
              , l = s.styleId;
            return (c && c !== -1 || l && l !== -1) && n({
                id: c,
                styleId: l,
                removes: [{
                    index: o
                }]
            }),
            e.apply(t, a)
        })
    }),
    a.CSSStyleSheet.prototype.removeRule = function(e) {
        return a.CSSStyleSheet.prototype.deleteRule.apply(this, [e])
    }
    ;
    var c;
    a.CSSStyleSheet.prototype.replace && (c = a.CSSStyleSheet.prototype.replace,
    a.CSSStyleSheet.prototype.replace = new Proxy(c,{
        apply: B(function(e, t, a) {
            var o = a[0]
              , s = Wf(t, r, i.styleMirror)
              , c = s.id
              , l = s.styleId;
            return (c && c !== -1 || l && l !== -1) && n({
                id: c,
                styleId: l,
                replace: o
            }),
            e.apply(t, a)
        })
    }));
    var l;
    a.CSSStyleSheet.prototype.replaceSync && (l = a.CSSStyleSheet.prototype.replaceSync,
    a.CSSStyleSheet.prototype.replaceSync = new Proxy(l,{
        apply: B(function(e, t, a) {
            var o = a[0]
              , s = Wf(t, r, i.styleMirror)
              , c = s.id
              , l = s.styleId;
            return (c && c !== -1 || l && l !== -1) && n({
                id: c,
                styleId: l,
                replaceSync: o
            }),
            e.apply(t, a)
        })
    }));
    var u = {};
    tp(`CSSGroupingRule`) ? u.CSSGroupingRule = a.CSSGroupingRule : (tp(`CSSMediaRule`) && (u.CSSMediaRule = a.CSSMediaRule),
    tp(`CSSConditionRule`) && (u.CSSConditionRule = a.CSSConditionRule),
    tp(`CSSSupportsRule`) && (u.CSSSupportsRule = a.CSSSupportsRule));
    var d = {};
    return Object.entries(u).forEach(function(e) {
        var t = e[0]
          , a = e[1];
        d[t] = {
            insertRule: a.prototype.insertRule,
            deleteRule: a.prototype.deleteRule
        },
        a.prototype.insertRule = new Proxy(d[t].insertRule,{
            apply: B(function(e, t, a) {
                var o = a[0]
                  , s = a[1]
                  , c = Wf(t.parentStyleSheet, r, i.styleMirror)
                  , l = c.id
                  , u = c.styleId;
                return (l && l !== -1 || u && u !== -1) && n({
                    id: l,
                    styleId: u,
                    adds: [{
                        rule: o,
                        index: [].concat(Uf(t), [s || 0])
                    }]
                }),
                e.apply(t, a)
            })
        }),
        a.prototype.deleteRule = new Proxy(d[t].deleteRule,{
            apply: B(function(e, t, a) {
                var o = a[0]
                  , s = Wf(t.parentStyleSheet, r, i.styleMirror)
                  , c = s.id
                  , l = s.styleId;
                return (c && c !== -1 || l && l !== -1) && n({
                    id: c,
                    styleId: l,
                    removes: [{
                        index: [].concat(Uf(t), [o])
                    }]
                }),
                e.apply(t, a)
            })
        })
    }),
    B(function() {
        a.CSSStyleSheet.prototype.insertRule = o,
        a.CSSStyleSheet.prototype.deleteRule = s,
        c && (a.CSSStyleSheet.prototype.replace = c),
        l && (a.CSSStyleSheet.prototype.replaceSync = l),
        Object.entries(u).forEach(function(e) {
            var t = e[0]
              , n = e[1];
            n.prototype.insertRule = d[t].insertRule,
            n.prototype.deleteRule = d[t].deleteRule
        })
    })
}
function Kf(e, t) {
    var n = e.mirror
      , r = e.stylesheetManager
      , i = null;
    i = t.nodeName === `#document` ? n.getId(t) : n.getId(L.host(t));
    var a = t.nodeName === `#document` ? t.defaultView?.Document : t.ownerDocument?.defaultView?.ShadowRoot
      , o = a?.prototype ? Object.getOwnPropertyDescriptor(a?.prototype, `adoptedStyleSheets`) : void 0;
    return i === null || i === -1 || !a || !o ? function() {}
    : (Object.defineProperty(t, "adoptedStyleSheets", {
        configurable: o.configurable,
        enumerable: o.enumerable,
        get: function() {
            return o.get?.call(this)
        },
        set: function(e) {
            var t = o.set?.call(this, e);
            if (i !== null && i !== -1)
                try {
                    r.adoptStyleSheets(e, i)
                } catch {}
            return t
        }
    }),
    B(function() {
        Object.defineProperty(t, "adoptedStyleSheets", {
            configurable: o.configurable,
            enumerable: o.enumerable,
            get: o.get,
            set: o.set
        })
    }))
}
function qf(e, t) {
    var n = e.styleDeclarationCb
      , r = e.mirror
      , i = e.ignoreCSSAttributes
      , a = e.stylesheetManager
      , o = t.win
      , s = o.CSSStyleDeclaration.prototype.setProperty;
    o.CSSStyleDeclaration.prototype.setProperty = new Proxy(s,{
        apply: B(function(e, t, o) {
            var c = o[0]
              , l = o[1]
              , u = o[2];
            if (i.has(c))
                return s.apply(t, [c, l, u]);
            var d = Wf(t.parentRule?.parentStyleSheet, r, a.styleMirror)
              , f = d.id
              , p = d.styleId;
            return (f && f !== -1 || p && p !== -1) && n({
                id: f,
                styleId: p,
                set: {
                    property: c,
                    value: l,
                    priority: u
                },
                index: Uf(t.parentRule)
            }),
            e.apply(t, o)
        })
    });
    var c = o.CSSStyleDeclaration.prototype.removeProperty;
    return o.CSSStyleDeclaration.prototype.removeProperty = new Proxy(c,{
        apply: B(function(e, t, o) {
            var s = o[0];
            if (i.has(s))
                return c.apply(t, [s]);
            var l = Wf(t.parentRule?.parentStyleSheet, r, a.styleMirror)
              , u = l.id
              , d = l.styleId;
            return (u && u !== -1 || d && d !== -1) && n({
                id: u,
                styleId: d,
                remove: {
                    property: s
                },
                index: Uf(t.parentRule)
            }),
            e.apply(t, o)
        })
    }),
    B(function() {
        o.CSSStyleDeclaration.prototype.setProperty = s,
        o.CSSStyleDeclaration.prototype.removeProperty = c
    })
}
function Jf(e) {
    var t = e.mediaInteractionCb
      , n = e.blockClass
      , r = e.blockSelector
      , i = e.mirror
      , a = e.sampling
      , o = e.doc
      , s = B(function(e) {
        return Kd(B(function(a) {
            var o = Nf(a);
            if (!(!o || $d(o, n, r, !0))) {
                var s = o.currentTime
                  , c = o.volume
                  , l = o.muted
                  , u = o.playbackRate
                  , d = o.loop;
                t({
                    type: e,
                    id: i.getId(o),
                    currentTime: s,
                    volume: c,
                    muted: l,
                    playbackRate: u,
                    loop: d
                })
            }
        }), a.media || 500)
    })
      , c = [Wd(`play`, s(_f.Play), o), Wd(`pause`, s(_f.Pause), o), Wd(`seeked`, s(_f.Seeked), o), Wd(`volumechange`, s(_f.VolumeChange), o), Wd(`ratechange`, s(_f.RateChange), o)];
    return B(function() {
        c.forEach(function(e) {
            return e()
        })
    })
}
function Yf(e) {
    var t = e.fontCb
      , n = e.doc
      , r = n.defaultView;
    if (!r)
        return function() {}
        ;
    var i = []
      , a = new WeakMap
      , o = r.FontFace;
    r.FontFace = function(e, t, n) {
        var r = new o(e,t,n);
        return a.set(r, {
            family: e,
            buffer: typeof t != `string`,
            descriptors: n,
            fontSource: typeof t == `string` ? t : JSON.stringify(Array.from(new Uint8Array(t)))
        }),
        r
    }
    ;
    var s = Ud(n.fonts, `add`, function(e) {
        return function(n) {
            return setTimeout(B(function() {
                var e = a.get(n);
                e && (t(e),
                a.delete(n))
            }), 0),
            e.apply(this, [n])
        }
    });
    return i.push(function() {
        r.FontFace = o
    }),
    i.push(s),
    B(function() {
        i.forEach(function(e) {
            return e()
        })
    })
}
function Xf(e) {
    var t = e.doc
      , n = e.mirror
      , r = e.blockClass
      , i = e.blockSelector
      , a = e.selectionCb
      , o = !0
      , s = B(function() {
        var e = t.getSelection();
        if (!(!e || o && e?.isCollapsed)) {
            o = e.isCollapsed || !1;
            for (var s = [], c = e.rangeCount || 0, l = 0; l < c; l++) {
                var u = e.getRangeAt(l)
                  , d = u.startContainer
                  , f = u.startOffset
                  , p = u.endContainer
                  , m = u.endOffset;
                $d(d, r, i, !0) || $d(p, r, i, !0) || s.push({
                    start: n.getId(d),
                    startOffset: f,
                    end: n.getId(p),
                    endOffset: m
                })
            }
            a({
                ranges: s
            })
        }
    });
    return s(),
    Wd(`selectionchange`, s)
}
function Zf(e) {
    var t = e.doc
      , n = e.customElementCb
      , r = t.defaultView;
    return !r || !r.customElements ? function() {}
    : Ud(r.customElements, `define`, function(e) {
        return function(t, r, i) {
            try {
                n({
                    define: {
                        name: t
                    }
                })
            } catch {}
            return e.apply(this, [t, r, i])
        }
    })
}
function Qf(e, t) {
    var n = e.mutationCb
      , r = e.mousemoveCb
      , i = e.mouseInteractionCb
      , a = e.scrollCb
      , o = e.viewportResizeCb
      , s = e.inputCb
      , c = e.mediaInteractionCb
      , l = e.styleSheetRuleCb
      , u = e.styleDeclarationCb
      , d = e.canvasMutationCb
      , f = e.fontCb
      , p = e.selectionCb
      , m = e.customElementCb;
    e.mutationCb = function() {
        var e = [...arguments];
        if (t.mutation) {
            var r;
            (r = t).mutation.apply(r, [].concat(e))
        }
        n.apply(void 0, [].concat(e))
    }
    ,
    e.mousemoveCb = function() {
        var e = [...arguments];
        if (t.mousemove) {
            var n;
            (n = t).mousemove.apply(n, [].concat(e))
        }
        r.apply(void 0, [].concat(e))
    }
    ,
    e.mouseInteractionCb = function() {
        var e = [...arguments];
        if (t.mouseInteraction) {
            var n;
            (n = t).mouseInteraction.apply(n, [].concat(e))
        }
        i.apply(void 0, [].concat(e))
    }
    ,
    e.scrollCb = function() {
        var e = [...arguments];
        if (t.scroll) {
            var n;
            (n = t).scroll.apply(n, [].concat(e))
        }
        a.apply(void 0, [].concat(e))
    }
    ,
    e.viewportResizeCb = function() {
        var e = [...arguments];
        if (t.viewportResize) {
            var n;
            (n = t).viewportResize.apply(n, [].concat(e))
        }
        o.apply(void 0, [].concat(e))
    }
    ,
    e.inputCb = function() {
        var e = [...arguments];
        if (t.input) {
            var n;
            (n = t).input.apply(n, [].concat(e))
        }
        s.apply(void 0, [].concat(e))
    }
    ,
    e.mediaInteractionCb = function() {
        var e = [...arguments];
        if (t.mediaInteaction) {
            var n;
            (n = t).mediaInteaction.apply(n, [].concat(e))
        }
        c.apply(void 0, [].concat(e))
    }
    ,
    e.styleSheetRuleCb = function() {
        var e = [...arguments];
        if (t.styleSheetRule) {
            var n;
            (n = t).styleSheetRule.apply(n, [].concat(e))
        }
        l.apply(void 0, [].concat(e))
    }
    ,
    e.styleDeclarationCb = function() {
        var e = [...arguments];
        if (t.styleDeclaration) {
            var n;
            (n = t).styleDeclaration.apply(n, [].concat(e))
        }
        u.apply(void 0, [].concat(e))
    }
    ,
    e.canvasMutationCb = function() {
        var e = [...arguments];
        if (t.canvasMutation) {
            var n;
            (n = t).canvasMutation.apply(n, [].concat(e))
        }
        d.apply(void 0, [].concat(e))
    }
    ,
    e.fontCb = function() {
        var e = [...arguments];
        if (t.font) {
            var n;
            (n = t).font.apply(n, [].concat(e))
        }
        f.apply(void 0, [].concat(e))
    }
    ,
    e.selectionCb = function() {
        var e = [...arguments];
        if (t.selection) {
            var n;
            (n = t).selection.apply(n, [].concat(e))
        }
        p.apply(void 0, [].concat(e))
    }
    ,
    e.customElementCb = function() {
        var e = [...arguments];
        if (t.customElement) {
            var n;
            (n = t).customElement.apply(n, [].concat(e))
        }
        m.apply(void 0, [].concat(e))
    }
}
function $f(e, t) {
    t === void 0 && (t = {});
    var n = e.doc.defaultView;
    if (!n)
        return function() {}
        ;
    Qf(e, t);
    var r;
    e.recordDOM && (r = Pf(e, e.doc));
    var i = If(e)
      , a = Lf(e)
      , o = Rf(e)
      , s = zf(e, {
        win: n
    })
      , c = Hf(e)
      , l = Jf(e)
      , u = function() {}
      , d = function() {}
      , f = function() {}
      , p = function() {};
    e.recordDOM && (u = Gf(e, {
        win: n
    }),
    d = Kf(e, e.doc),
    f = qf(e, {
        win: n
    }),
    e.collectFonts && (p = Yf(e)));
    for (var m = Xf(e), h = Zf(e), g = [], _ = A(e.plugins), v; !(v = _()).done; ) {
        var y = v.value;
        g.push(y.observer(y.callback, n, y.options))
    }
    return B(function() {
        Mf.forEach(function(e) {
            return e.reset()
        }),
        r?.disconnect(),
        i(),
        a(),
        o(),
        s(),
        c(),
        l(),
        u(),
        d(),
        f(),
        p(),
        m(),
        h(),
        g.forEach(function(e) {
            return e()
        })
    })
}
function ep(e) {
    return window[e] !== void 0
}
function tp(e) {
    return !!(window[e] !== void 0 && window[e].prototype && `insertRule`in window[e].prototype && `deleteRule`in window[e].prototype)
}
for (var np = (function() {
    function e(e) {
        j(this, `iframeIdToRemoteIdMap`, new WeakMap),
        j(this, `iframeRemoteIdToIdMap`, new WeakMap),
        this.generateIdFn = e
    }
    var t = e.prototype;
    return t.getId = function(e, t, n, r) {
        var i = n || this.getIdToRemoteIdMap(e)
          , a = r || this.getRemoteIdToIdMap(e)
          , o = i.get(t);
        return o || (o = this.generateIdFn(),
        i.set(t, o),
        a.set(o, t)),
        o
    }
    ,
    t.getIds = function(e, t) {
        var n = this
          , r = this.getIdToRemoteIdMap(e)
          , i = this.getRemoteIdToIdMap(e);
        return t.map(function(t) {
            return n.getId(e, t, r, i)
        })
    }
    ,
    t.getRemoteId = function(e, t, n) {
        var r = n || this.getRemoteIdToIdMap(e);
        return typeof t == `number` ? r.get(t) || -1 : t
    }
    ,
    t.getRemoteIds = function(e, t) {
        var n = this
          , r = this.getRemoteIdToIdMap(e);
        return t.map(function(t) {
            return n.getRemoteId(e, t, r)
        })
    }
    ,
    t.reset = function(e) {
        if (!e) {
            this.iframeIdToRemoteIdMap = new WeakMap,
            this.iframeRemoteIdToIdMap = new WeakMap;
            return
        }
        this.iframeIdToRemoteIdMap.delete(e),
        this.iframeRemoteIdToIdMap.delete(e)
    }
    ,
    t.getIdToRemoteIdMap = function(e) {
        var t = this.iframeIdToRemoteIdMap.get(e);
        return t || (t = new Map,
        this.iframeIdToRemoteIdMap.set(e, t)),
        t
    }
    ,
    t.getRemoteIdToIdMap = function(e) {
        var t = this.iframeRemoteIdToIdMap.get(e);
        return t || (t = new Map,
        this.iframeRemoteIdToIdMap.set(e, t)),
        t
    }
    ,
    e
}
)(), rp = (function() {
    function e(e) {
        j(this, `iframes`, new WeakMap),
        j(this, `crossOriginIframeMap`, new WeakMap),
        j(this, `crossOriginIframeMirror`, new np(vr)),
        j(this, `crossOriginIframeStyleMirror`),
        j(this, `crossOriginIframeRootIdMap`, new WeakMap),
        j(this, `iframeContentDocumentMap`, new WeakMap),
        j(this, `iframeObserverCleanupMap`, new WeakMap),
        j(this, `mirror`),
        j(this, `mutationCb`),
        j(this, `wrappedEmit`),
        j(this, `loadListener`),
        j(this, `stylesheetManager`),
        j(this, `recordCrossOriginIframes`),
        this.mutationCb = e.mutationCb,
        this.wrappedEmit = e.wrappedEmit,
        this.stylesheetManager = e.stylesheetManager,
        this.recordCrossOriginIframes = e.recordCrossOriginIframes,
        this.crossOriginIframeStyleMirror = new np(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)),
        this.mirror = e.mirror,
        this.recordCrossOriginIframes && window.addEventListener(`message`, this.handleMessage.bind(this))
    }
    var t = e.prototype;
    return t.addIframe = function(e) {
        this.iframes.set(e, !0),
        e.contentWindow && this.crossOriginIframeMap.set(e.contentWindow, e)
    }
    ,
    t.getIframeContentDocument = function(e) {
        return this.iframeContentDocumentMap.get(e)
    }
    ,
    t.setObserverCleanup = function(e, t) {
        this.iframeObserverCleanupMap.set(e, t)
    }
    ,
    t.getObserverCleanup = function(e) {
        return this.iframeObserverCleanupMap.get(e)
    }
    ,
    t.removeIframe = function(e) {
        var t = this.iframeContentDocumentMap.get(e);
        t && (this.stylesheetManager.cleanupStylesheetsForRemovedNode(t),
        this.mirror.removeNodeFromMap(t, !0)),
        this.iframes.delete(e),
        this.iframeContentDocumentMap.delete(e);
        var n = this.iframeObserverCleanupMap.get(e);
        if (n) {
            try {
                n()
            } catch {}
            this.iframeObserverCleanupMap.delete(e)
        }
    }
    ,
    t.addLoadListener = function(e) {
        this.loadListener = e
    }
    ,
    t.attachIframe = function(e, t) {
        var n, r;
        this.mutationCb({
            adds: [{
                parentId: this.mirror.getId(e),
                nextId: null,
                node: t
            }],
            removes: [],
            texts: [],
            attributes: [],
            isAttachIframe: !0
        }),
        e.contentDocument && this.iframeContentDocumentMap.set(e, e.contentDocument),
        this.recordCrossOriginIframes && ((n = e.contentWindow) == null || n.addEventListener(`message`, this.handleMessage.bind(this))),
        (r = this.loadListener) == null || r.call(this, e),
        e.contentDocument && e.contentDocument.adoptedStyleSheets && e.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(e.contentDocument.adoptedStyleSheets, this.mirror.getId(e.contentDocument))
    }
    ,
    t.handleMessage = function(e) {
        var t = e;
        if (!(t.data.type !== `rrweb` || t.origin !== t.data.origin) && e.source) {
            var n = this.crossOriginIframeMap.get(e.source);
            if (n) {
                var r = this.transformCrossOriginEvent(n, t.data.event);
                r && this.wrappedEmit(r, t.data.isCheckout)
            }
        }
    }
    ,
    t.transformCrossOriginEvent = function(e, t) {
        var n = this, r;
        switch (t.type) {
        case R.FullSnapshot:
            this.crossOriginIframeMirror.reset(e),
            this.crossOriginIframeStyleMirror.reset(e),
            this.replaceIdOnNode(t.data.node, e);
            var i = t.data.node.id;
            return this.crossOriginIframeRootIdMap.set(e, i),
            this.patchRootIdOnNode(t.data.node, i),
            {
                timestamp: t.timestamp,
                type: R.IncrementalSnapshot,
                data: {
                    source: z.Mutation,
                    adds: [{
                        parentId: this.mirror.getId(e),
                        nextId: null,
                        node: t.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                }
            };
        case R.Meta:
        case R.Load:
        case R.DomContentLoaded:
            return !1;
        case R.Plugin:
            return t;
        case R.Custom:
            return this.replaceIds(t.data.payload, e, [`id`, `parentId`, `previousId`, `nextId`]),
            t;
        case R.IncrementalSnapshot:
            switch (t.data.source) {
            case z.Mutation:
                return t.data.adds.forEach(function(t) {
                    n.replaceIds(t, e, [`parentId`, `nextId`, `previousId`]),
                    n.replaceIdOnNode(t.node, e);
                    var r = n.crossOriginIframeRootIdMap.get(e);
                    r && n.patchRootIdOnNode(t.node, r)
                }),
                t.data.removes.forEach(function(t) {
                    n.replaceIds(t, e, [`parentId`, `id`])
                }),
                t.data.attributes.forEach(function(t) {
                    n.replaceIds(t, e, [`id`])
                }),
                t.data.texts.forEach(function(t) {
                    n.replaceIds(t, e, [`id`])
                }),
                t;
            case z.Drag:
            case z.TouchMove:
            case z.MouseMove:
                return t.data.positions.forEach(function(t) {
                    n.replaceIds(t, e, [`id`])
                }),
                t;
            case z.ViewportResize:
                return !1;
            case z.MediaInteraction:
            case z.MouseInteraction:
            case z.Scroll:
            case z.CanvasMutation:
            case z.Input:
                return this.replaceIds(t.data, e, [`id`]),
                t;
            case z.StyleSheetRule:
            case z.StyleDeclaration:
                return this.replaceIds(t.data, e, [`id`]),
                this.replaceStyleIds(t.data, e, [`styleId`]),
                t;
            case z.Font:
                return t;
            case z.Selection:
                return t.data.ranges.forEach(function(t) {
                    n.replaceIds(t, e, [`start`, `end`])
                }),
                t;
            case z.AdoptedStyleSheet:
                return this.replaceIds(t.data, e, [`id`]),
                this.replaceStyleIds(t.data, e, [`styleIds`]),
                (r = t.data.styles) == null || r.forEach(function(t) {
                    n.replaceStyleIds(t, e, [`styleId`])
                }),
                t
            }
        }
        return !1
    }
    ,
    t.replace = function(e, t, n, r) {
        for (var i = A(r), a; !(a = i()).done; ) {
            var o = a.value;
            !Array.isArray(t[o]) && typeof t[o] != `number` || (Array.isArray(t[o]) ? t[o] = e.getIds(n, t[o]) : t[o] = e.getId(n, t[o]))
        }
        return t
    }
    ,
    t.replaceIds = function(e, t, n) {
        return this.replace(this.crossOriginIframeMirror, e, t, n)
    }
    ,
    t.replaceStyleIds = function(e, t, n) {
        return this.replace(this.crossOriginIframeStyleMirror, e, t, n)
    }
    ,
    t.replaceIdOnNode = function(e, t) {
        var n = this;
        this.replaceIds(e, t, [`id`, `rootId`]),
        `childNodes`in e && e.childNodes.forEach(function(e) {
            n.replaceIdOnNode(e, t)
        })
    }
    ,
    t.patchRootIdOnNode = function(e, t) {
        var n = this;
        e.type !== vf.Document && !e.rootId && (e.rootId = t),
        `childNodes`in e && e.childNodes.forEach(function(e) {
            n.patchRootIdOnNode(e, t)
        })
    }
    ,
    e
}
)(), ip = (function() {
    function e(e) {
        j(this, `shadowDoms`, new WeakSet),
        j(this, `mutationCb`),
        j(this, `scrollCb`),
        j(this, `bypassOptions`),
        j(this, `mirror`),
        j(this, `restoreHandlers`, []),
        this.mutationCb = e.mutationCb,
        this.scrollCb = e.scrollCb,
        this.bypassOptions = e.bypassOptions,
        this.mirror = e.mirror,
        this.init()
    }
    var t = e.prototype;
    return t.init = function() {
        this.reset(),
        this.patchAttachShadow(Element, document)
    }
    ,
    t.addShadowRoot = function(e, t) {
        var n = this;
        if (Wn(e) && !this.shadowDoms.has(e)) {
            this.shadowDoms.add(e);
            var r = Pf(D({}, this.bypassOptions, {
                doc: t,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
            }), e);
            this.restoreHandlers.push(function() {
                return r.disconnect()
            }),
            this.restoreHandlers.push(Rf(D({}, this.bypassOptions, {
                scrollCb: this.scrollCb,
                doc: e,
                mirror: this.mirror
            }))),
            setTimeout(function() {
                e.adoptedStyleSheets && e.adoptedStyleSheets.length > 0 && n.bypassOptions.stylesheetManager.adoptStyleSheets(e.adoptedStyleSheets, n.mirror.getId(L.host(e))),
                n.restoreHandlers.push(Kf({
                    mirror: n.mirror,
                    stylesheetManager: n.bypassOptions.stylesheetManager
                }, e))
            }, 0)
        }
    }
    ,
    t.observeAttachShadow = function(e) {
        !e.contentWindow || !e.contentDocument || this.patchAttachShadow(e.contentWindow.Element, e.contentDocument)
    }
    ,
    t.patchAttachShadow = function(e, t) {
        var n = this;
        this.restoreHandlers.push(Ud(e.prototype, `attachShadow`, function(e) {
            return function(r) {
                var i = e.call(this, r)
                  , a = L.shadowRoot(this);
                return a && pf(this) && n.addShadowRoot(a, t),
                i
            }
        }))
    }
    ,
    t.reset = function() {
        this.restoreHandlers.forEach(function(e) {
            try {
                e()
            } catch {}
        }),
        this.restoreHandlers = [],
        this.shadowDoms = new WeakSet
    }
    ,
    e
}
)(), ap = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`, op = typeof Uint8Array > `u` ? [] : new Uint8Array(256), sp = 0; sp < ap.length; sp++)
    op[ap.charCodeAt(sp)] = sp;
var cp = function(e) {
    var t = new Uint8Array(e), n, r = t.length, i = ``;
    for (n = 0; n < r; n += 3)
        i += ap[t[n] >> 2],
        i += ap[(t[n] & 3) << 4 | t[n + 1] >> 4],
        i += ap[(t[n + 1] & 15) << 2 | t[n + 2] >> 6],
        i += ap[t[n + 2] & 63];
    return r % 3 == 2 ? i = i.substring(0, i.length - 1) + `=` : r % 3 == 1 && (i = i.substring(0, i.length - 2) + `==`),
    i
}
  , lp = new Map;
function up(e, t) {
    var n = lp.get(e);
    return n || (n = new Map,
    lp.set(e, n)),
    n.has(t) || n.set(t, []),
    n.get(t)
}
var dp = function(e, t, n) {
    if (!(!e || !(mp(e, t) || (e === void 0 ? `undefined` : k(e)) === `object`))) {
        var r = e.constructor.name
          , i = up(n, r)
          , a = i.indexOf(e);
        return a === -1 && (a = i.length,
        i.push(e)),
        a
    }
};
function fp(e, t, n) {
    return O(e, Array) ? e.map(function(e) {
        return fp(e, t, n)
    }) : e === null ? e : O(e, Float32Array) || O(e, Float64Array) || O(e, Int32Array) || O(e, Uint32Array) || O(e, Uint8Array) || O(e, Uint16Array) || O(e, Int16Array) || O(e, Int8Array) || O(e, Uint8ClampedArray) ? {
        rr_type: e.constructor.name,
        args: [Object.values(e)]
    } : O(e, ArrayBuffer) ? {
        rr_type: e.constructor.name,
        base64: cp(e)
    } : O(e, DataView) ? {
        rr_type: e.constructor.name,
        args: [fp(e.buffer, t, n), e.byteOffset, e.byteLength]
    } : O(e, HTMLImageElement) ? {
        rr_type: e.constructor.name,
        src: e.src
    } : O(e, HTMLCanvasElement) ? {
        rr_type: `HTMLImageElement`,
        src: e.toDataURL()
    } : O(e, ImageData) ? {
        rr_type: e.constructor.name,
        args: [fp(e.data, t, n), e.width, e.height]
    } : mp(e, t) || (e === void 0 ? `undefined` : k(e)) === `object` ? {
        rr_type: e.constructor.name,
        index: dp(e, t, n)
    } : e
}
var pp = function(e, t, n) {
    return e.map(function(e) {
        return fp(e, t, n)
    })
}
  , mp = function(e, t) {
    return !![`WebGLActiveInfo`, `WebGLBuffer`, `WebGLFramebuffer`, `WebGLProgram`, `WebGLRenderbuffer`, `WebGLShader`, `WebGLShaderPrecisionFormat`, `WebGLTexture`, `WebGLUniformLocation`, `WebGLVertexArrayObject`, `WebGLVertexArrayObjectOES`].filter(function(e) {
        return typeof t[e] == `function`
    }).find(function(n) {
        return O(e, t[n])
    })
};
function hp(e, t, n, r) {
    for (var i = function() {
        var i = s.value;
        try {
            if (typeof t.CanvasRenderingContext2D.prototype[i] != `function`)
                return `continue`;
            var o = Ud(t.CanvasRenderingContext2D.prototype, i, function(a) {
                return function() {
                    var o = this
                      , s = [...arguments];
                    return $d(this.canvas, n, r, !0) || setTimeout(function() {
                        var n = pp(s, t, o);
                        e(o.canvas, {
                            type: gf[`2D`],
                            property: i,
                            args: n
                        })
                    }, 0),
                    a.apply(this, s)
                }
            });
            a.push(o)
        } catch {
            var c = qd(t.CanvasRenderingContext2D.prototype, i, {
                set: function(t) {
                    e(this.canvas, {
                        type: gf[`2D`],
                        property: i,
                        args: [t],
                        setter: !0
                    })
                }
            });
            a.push(c)
        }
    }, a = [], o = A(Object.getOwnPropertyNames(t.CanvasRenderingContext2D.prototype)), s; !(s = o()).done; )
        i();
    return function() {
        a.forEach(function(e) {
            return e()
        })
    }
}
function gp(e) {
    return e === `experimental-webgl` ? `webgl` : e
}
function _p(e, t, n, r) {
    var i = [];
    try {
        var a = Ud(e.HTMLCanvasElement.prototype, `getContext`, function(e) {
            return function(i) {
                var a = [...arguments].slice(1);
                if (!$d(this, t, n, !0)) {
                    var o = gp(i);
                    if (`__context`in this || (this.__context = o),
                    r && [`webgl`, `webgl2`].includes(o))
                        if (a[0] && k(a[0]) === `object`) {
                            var s = a[0];
                            s.preserveDrawingBuffer ||= !0
                        } else
                            a.splice(0, 1, {
                                preserveDrawingBuffer: !0
                            })
                }
                return e.apply(this, [i].concat(a))
            }
        });
        i.push(a)
    } catch {}
    return function() {
        i.forEach(function(e) {
            return e()
        })
    }
}
function vp(e, t, n, r, i, a) {
    for (var o = function() {
        var o = l.value;
        if ([`isContextLost`, `canvas`, `drawingBufferWidth`, `drawingBufferHeight`].includes(o))
            return `continue`;
        try {
            if (typeof e[o] != `function`)
                return `continue`;
            var c = Ud(e, o, function(e) {
                return function() {
                    var s = [...arguments]
                      , c = e.apply(this, s);
                    if (dp(c, a, this),
                    `tagName`in this.canvas && !$d(this.canvas, r, i, !0)) {
                        var l = {
                            type: t,
                            property: o,
                            args: pp(s, a, this)
                        };
                        n(this.canvas, l)
                    }
                    return c
                }
            });
            s.push(c)
        } catch {
            var u = qd(e, o, {
                set: function(e) {
                    n(this.canvas, {
                        type: t,
                        property: o,
                        args: [e],
                        setter: !0
                    })
                }
            });
            s.push(u)
        }
    }, s = [], c = A(Object.getOwnPropertyNames(e)), l; !(l = c()).done; )
        o();
    return s
}
function yp(e, t, n, r) {
    var i, a = [];
    if ((i = a).push.apply(i, [].concat(vp(t.WebGLRenderingContext.prototype, gf.WebGL, e, n, r, t))),
    t.WebGL2RenderingContext !== void 0) {
        var o;
        (o = a).push.apply(o, [].concat(vp(t.WebGL2RenderingContext.prototype, gf.WebGL2, e, n, r, t)))
    }
    return function() {
        a.forEach(function(e) {
            return e()
        })
    }
}
var bp = `KGZ1bmN0aW9uKCkgewogICJ1c2Ugc3RyaWN0IjsKICB2YXIgY2hhcnMgPSAiQUJDREVGR0hJSktMTU5PUFFSU1RVVldYWVphYmNkZWZnaGlqa2xtbm9wcXJzdHV2d3h5ejAxMjM0NTY3ODkrLyI7CiAgdmFyIGxvb2t1cCA9IHR5cGVvZiBVaW50OEFycmF5ID09PSAidW5kZWZpbmVkIiA/IFtdIDogbmV3IFVpbnQ4QXJyYXkoMjU2KTsKICBmb3IgKHZhciBpID0gMDsgaSA8IGNoYXJzLmxlbmd0aDsgaSsrKSB7CiAgICBsb29rdXBbY2hhcnMuY2hhckNvZGVBdChpKV0gPSBpOwogIH0KICB2YXIgZW5jb2RlID0gZnVuY3Rpb24oYXJyYXlidWZmZXIpIHsKICAgIHZhciBieXRlcyA9IG5ldyBVaW50OEFycmF5KGFycmF5YnVmZmVyKSwgaTIsIGxlbiA9IGJ5dGVzLmxlbmd0aCwgYmFzZTY0ID0gIiI7CiAgICBmb3IgKGkyID0gMDsgaTIgPCBsZW47IGkyICs9IDMpIHsKICAgICAgYmFzZTY0ICs9IGNoYXJzW2J5dGVzW2kyXSA+PiAyXTsKICAgICAgYmFzZTY0ICs9IGNoYXJzWyhieXRlc1tpMl0gJiAzKSA8PCA0IHwgYnl0ZXNbaTIgKyAxXSA+PiA0XTsKICAgICAgYmFzZTY0ICs9IGNoYXJzWyhieXRlc1tpMiArIDFdICYgMTUpIDw8IDIgfCBieXRlc1tpMiArIDJdID4+IDZdOwogICAgICBiYXNlNjQgKz0gY2hhcnNbYnl0ZXNbaTIgKyAyXSAmIDYzXTsKICAgIH0KICAgIGlmIChsZW4gJSAzID09PSAyKSB7CiAgICAgIGJhc2U2NCA9IGJhc2U2NC5zdWJzdHJpbmcoMCwgYmFzZTY0Lmxlbmd0aCAtIDEpICsgIj0iOwogICAgfSBlbHNlIGlmIChsZW4gJSAzID09PSAxKSB7CiAgICAgIGJhc2U2NCA9IGJhc2U2NC5zdWJzdHJpbmcoMCwgYmFzZTY0Lmxlbmd0aCAtIDIpICsgIj09IjsKICAgIH0KICAgIHJldHVybiBiYXNlNjQ7CiAgfTsKICBjb25zdCBsYXN0QmxvYk1hcCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7CiAgY29uc3QgdHJhbnNwYXJlbnRCbG9iTWFwID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTsKICBhc3luYyBmdW5jdGlvbiBnZXRUcmFuc3BhcmVudEJsb2JGb3Iod2lkdGgsIGhlaWdodCwgZGF0YVVSTE9wdGlvbnMpIHsKICAgIGNvbnN0IGlkID0gYCR7d2lkdGh9LSR7aGVpZ2h0fWA7CiAgICBpZiAoIk9mZnNjcmVlbkNhbnZhcyIgaW4gZ2xvYmFsVGhpcykgewogICAgICBpZiAodHJhbnNwYXJlbnRCbG9iTWFwLmhhcyhpZCkpIHJldHVybiB0cmFuc3BhcmVudEJsb2JNYXAuZ2V0KGlkKTsKICAgICAgY29uc3Qgb2Zmc2NyZWVuID0gbmV3IE9mZnNjcmVlbkNhbnZhcyh3aWR0aCwgaGVpZ2h0KTsKICAgICAgb2Zmc2NyZWVuLmdldENvbnRleHQoIjJkIik7CiAgICAgIGNvbnN0IGJsb2IgPSBhd2FpdCBvZmZzY3JlZW4uY29udmVydFRvQmxvYihkYXRhVVJMT3B0aW9ucyk7CiAgICAgIGNvbnN0IGFycmF5QnVmZmVyID0gYXdhaXQgYmxvYi5hcnJheUJ1ZmZlcigpOwogICAgICBjb25zdCBiYXNlNjQgPSBlbmNvZGUoYXJyYXlCdWZmZXIpOwogICAgICB0cmFuc3BhcmVudEJsb2JNYXAuc2V0KGlkLCBiYXNlNjQpOwogICAgICByZXR1cm4gYmFzZTY0OwogICAgfSBlbHNlIHsKICAgICAgcmV0dXJuICIiOwogICAgfQogIH0KICBjb25zdCB3b3JrZXIgPSBzZWxmOwogIHdvcmtlci5vbm1lc3NhZ2UgPSBhc3luYyBmdW5jdGlvbihlKSB7CiAgICBpZiAoIk9mZnNjcmVlbkNhbnZhcyIgaW4gZ2xvYmFsVGhpcykgewogICAgICBjb25zdCB7IGlkLCBiaXRtYXAsIHdpZHRoLCBoZWlnaHQsIGRhdGFVUkxPcHRpb25zIH0gPSBlLmRhdGE7CiAgICAgIGNvbnN0IHRyYW5zcGFyZW50QmFzZTY0ID0gZ2V0VHJhbnNwYXJlbnRCbG9iRm9yKAogICAgICAgIHdpZHRoLAogICAgICAgIGhlaWdodCwKICAgICAgICBkYXRhVVJMT3B0aW9ucwogICAgICApOwogICAgICBjb25zdCBvZmZzY3JlZW4gPSBuZXcgT2Zmc2NyZWVuQ2FudmFzKHdpZHRoLCBoZWlnaHQpOwogICAgICBjb25zdCBjdHggPSBvZmZzY3JlZW4uZ2V0Q29udGV4dCgiMmQiKTsKICAgICAgY3R4LmRyYXdJbWFnZShiaXRtYXAsIDAsIDApOwogICAgICBiaXRtYXAuY2xvc2UoKTsKICAgICAgY29uc3QgYmxvYiA9IGF3YWl0IG9mZnNjcmVlbi5jb252ZXJ0VG9CbG9iKGRhdGFVUkxPcHRpb25zKTsKICAgICAgY29uc3QgdHlwZSA9IGJsb2IudHlwZTsKICAgICAgY29uc3QgYXJyYXlCdWZmZXIgPSBhd2FpdCBibG9iLmFycmF5QnVmZmVyKCk7CiAgICAgIGNvbnN0IGJhc2U2NCA9IGVuY29kZShhcnJheUJ1ZmZlcik7CiAgICAgIGlmICghbGFzdEJsb2JNYXAuaGFzKGlkKSAmJiBhd2FpdCB0cmFuc3BhcmVudEJhc2U2NCA9PT0gYmFzZTY0KSB7CiAgICAgICAgbGFzdEJsb2JNYXAuc2V0KGlkLCBiYXNlNjQpOwogICAgICAgIHJldHVybiB3b3JrZXIucG9zdE1lc3NhZ2UoeyBpZCB9KTsKICAgICAgfQogICAgICBpZiAobGFzdEJsb2JNYXAuZ2V0KGlkKSA9PT0gYmFzZTY0KSByZXR1cm4gd29ya2VyLnBvc3RNZXNzYWdlKHsgaWQgfSk7CiAgICAgIHdvcmtlci5wb3N0TWVzc2FnZSh7CiAgICAgICAgaWQsCiAgICAgICAgdHlwZSwKICAgICAgICBiYXNlNjQsCiAgICAgICAgd2lkdGgsCiAgICAgICAgaGVpZ2h0CiAgICAgIH0pOwogICAgICBsYXN0QmxvYk1hcC5zZXQoaWQsIGJhc2U2NCk7CiAgICB9IGVsc2UgewogICAgICByZXR1cm4gd29ya2VyLnBvc3RNZXNzYWdlKHsgaWQ6IGUuZGF0YS5pZCB9KTsKICAgIH0KICB9Owp9KSgpOwovLyMgc291cmNlTWFwcGluZ1VSTD1pbWFnZS1iaXRtYXAtZGF0YS11cmwtd29ya2VyLUlKcEM3Z19iLmpzLm1hcAo=`
  , xp = typeof window < `u` && window.Blob && new Blob([function(e) {
    return Uint8Array.from(atob(e), function(e) {
        return e.charCodeAt(0)
    })
}(bp)],{
    type: `text/javascript;charset=utf-8`
});
function Sp(e) {
    var t;
    try {
        if (t = xp && (window.URL || window.webkitURL).createObjectURL(xp),
        !t)
            throw ``;
        var n = new Worker(t,{
            name: e?.name
        });
        return n.addEventListener(`error`, function() {
            (window.URL || window.webkitURL).revokeObjectURL(t)
        }),
        n
    } catch {
        return new Worker(`data:text/javascript;base64,` + bp,{
            name: e?.name
        })
    } finally {
        t && (window.URL || window.webkitURL).revokeObjectURL(t)
    }
}
var Cp = (function() {
    function e(e) {
        var t = this;
        j(this, `pendingCanvasMutations`, new Map),
        j(this, `rafStamps`, {
            latestId: 0,
            invokeId: null
        }),
        j(this, `mirror`),
        j(this, `mutationCb`),
        j(this, `resetObservers`),
        j(this, `frozen`, !1),
        j(this, `locked`, !1),
        j(this, `processMutation`, function(e, n) {
            (t.rafStamps.invokeId && t.rafStamps.latestId !== t.rafStamps.invokeId || !t.rafStamps.invokeId) && (t.rafStamps.invokeId = t.rafStamps.latestId),
            t.pendingCanvasMutations.has(e) || t.pendingCanvasMutations.set(e, []),
            t.pendingCanvasMutations.get(e).push(n)
        });
        var n = e.sampling
          , r = n === void 0 ? `all` : n
          , i = e.win
          , a = e.blockClass
          , o = e.blockSelector
          , s = e.recordCanvas
          , c = e.dataURLOptions;
        this.mutationCb = e.mutationCb,
        this.mirror = e.mirror,
        s && r === `all` && this.initCanvasMutationObserver(i, a, o),
        s && typeof r == `number` && this.initCanvasFPSObserver(r, i, a, o, {
            dataURLOptions: c
        })
    }
    var t = e.prototype;
    return t.reset = function() {
        this.pendingCanvasMutations.clear(),
        this.resetObservers && this.resetObservers()
    }
    ,
    t.freeze = function() {
        this.frozen = !0
    }
    ,
    t.unfreeze = function() {
        this.frozen = !1
    }
    ,
    t.lock = function() {
        this.locked = !0
    }
    ,
    t.unlock = function() {
        this.locked = !1
    }
    ,
    t.initCanvasFPSObserver = function(e, t, n, r, i) {
        var a = this
          , o = _p(t, n, r, !0)
          , s = new Map
          , c = new Sp;
        c.onmessage = function(e) {
            var t = e.data.id;
            if (s.set(t, !1),
            `base64`in e.data) {
                var n = e.data
                  , r = n.base64
                  , i = n.type
                  , o = n.width
                  , c = n.height;
                a.mutationCb({
                    id: t,
                    type: gf[`2D`],
                    commands: [{
                        property: `clearRect`,
                        args: [0, 0, o, c]
                    }, {
                        property: `drawImage`,
                        args: [{
                            rr_type: `ImageBitmap`,
                            args: [{
                                rr_type: `Blob`,
                                data: [{
                                    rr_type: `ArrayBuffer`,
                                    base64: r
                                }],
                                type: i
                            }]
                        }, 0, 0]
                    }]
                })
            }
        }
        ;
        var l = 1e3 / e, u = 0, d, f = function() {
            var e = [];
            return t.document.querySelectorAll(`canvas`).forEach(function(t) {
                $d(t, n, r, !0) || e.push(t)
            }),
            e
        }, p = function(e) {
            if (u && e - u < l) {
                d = requestAnimationFrame(p);
                return
            }
            u = e;
            var t = a;
            f().forEach($t(function(e) {
                var n, r, a;
                return dn(this, function(o) {
                    switch (o.label) {
                    case 0:
                        return n = t.mirror.getId(e),
                        s.get(n) || e.width === 0 || e.height === 0 ? [2] : (s.set(n, !0),
                        [`webgl`, `webgl2`].includes(e.__context) && (r = e.getContext(e.__context),
                        r?.getContextAttributes()?.preserveDrawingBuffer === !1 && r.clear(r.COLOR_BUFFER_BIT)),
                        [4, createImageBitmap(e)]);
                    case 1:
                        return a = o.sent(),
                        c.postMessage({
                            id: n,
                            bitmap: a,
                            width: e.width,
                            height: e.height,
                            dataURLOptions: i.dataURLOptions
                        }, [a]),
                        [2]
                    }
                })
            })),
            d = requestAnimationFrame(p)
        };
        d = requestAnimationFrame(p),
        this.resetObservers = function() {
            o(),
            cancelAnimationFrame(d)
        }
    }
    ,
    t.initCanvasMutationObserver = function(e, t, n) {
        this.startRAFTimestamping(),
        this.startPendingCanvasMutationFlusher();
        var r = _p(e, t, n, !1)
          , i = hp(this.processMutation.bind(this), e, t, n)
          , a = yp(this.processMutation.bind(this), e, t, n);
        this.resetObservers = function() {
            r(),
            i(),
            a()
        }
    }
    ,
    t.startPendingCanvasMutationFlusher = function() {
        var e = this;
        requestAnimationFrame(function() {
            return e.flushPendingCanvasMutations()
        })
    }
    ,
    t.startRAFTimestamping = function() {
        var e = this
          , t = function(n) {
            e.rafStamps.latestId = n,
            requestAnimationFrame(t)
        };
        requestAnimationFrame(t)
    }
    ,
    t.flushPendingCanvasMutations = function() {
        var e = this;
        this.pendingCanvasMutations.forEach(function(t, n) {
            var r = e.mirror.getId(n);
            e.flushPendingCanvasMutationFor(n, r)
        }),
        requestAnimationFrame(function() {
            return e.flushPendingCanvasMutations()
        })
    }
    ,
    t.flushPendingCanvasMutationFor = function(e, t) {
        if (!(this.frozen || this.locked)) {
            var n = this.pendingCanvasMutations.get(e);
            if (!(!n || t === -1)) {
                var r = n.map(function(e) {
                    return e.type,
                    on(e, [`type`])
                })
                  , i = n[0].type;
                this.mutationCb({
                    id: t,
                    type: i,
                    commands: r
                }),
                this.pendingCanvasMutations.delete(e)
            }
        }
    }
    ,
    e
}
)(), wp = (function() {
    function e(e) {
        j(this, `trackedLinkElements`, new WeakSet),
        j(this, `mutationCb`),
        j(this, `adoptedStyleSheetCb`),
        j(this, `styleMirror`, new lf),
        this.mutationCb = e.mutationCb,
        this.adoptedStyleSheetCb = e.adoptedStyleSheetCb
    }
    var t = e.prototype;
    return t.attachLinkElement = function(e, t) {
        `_cssText`in t.attributes && this.mutationCb({
            adds: [],
            removes: [],
            texts: [],
            attributes: [{
                id: t.id,
                attributes: t.attributes
            }]
        }),
        this.trackLinkElement(e)
    }
    ,
    t.trackLinkElement = function(e) {
        this.trackedLinkElements.has(e) || (this.trackedLinkElements.add(e),
        this.trackStylesheetInLinkElement(e))
    }
    ,
    t.adoptStyleSheets = function(e, t) {
        var n, r = function() {
            var e = s.value
              , t = void 0;
            n.styleMirror.has(e) ? t = n.styleMirror.getId(e) : (t = n.styleMirror.add(e),
            a.push({
                styleId: t,
                rules: Array.from(e.rules || CSSRule, function(t, n) {
                    return {
                        rule: Jn(t, e.href),
                        index: n
                    }
                })
            })),
            i.styleIds.push(t)
        };
        if (e.length !== 0) {
            for (var i = {
                id: t,
                styleIds: []
            }, a = [], o = A(e), s; !(s = o()).done; )
                n = this,
                r();
            a.length > 0 && (i.styles = a),
            this.adoptedStyleSheetCb(i)
        }
    }
    ,
    t.reset = function() {
        this.styleMirror.reset(),
        this.trackedLinkElements = new WeakSet
    }
    ,
    t.cleanupStylesheetsForRemovedNode = function(e) {
        var t = this;
        try {
            if (e.nodeType === Node.DOCUMENT_NODE) {
                var n = e;
                if (n.adoptedStyleSheets)
                    for (var r = A(n.adoptedStyleSheets), i; !(i = r()).done; ) {
                        var a = i.value;
                        this.styleMirror.remove(a)
                    }
            }
            if (e.nodeName === `STYLE`) {
                var o = e;
                o.sheet && this.styleMirror.remove(o.sheet)
            }
            if (e.nodeName === `LINK` && e.rel === `stylesheet`) {
                var s = e;
                s.sheet && this.styleMirror.remove(s.sheet)
            }
            e.childNodes && e.childNodes.forEach(function(e) {
                t.cleanupStylesheetsForRemovedNode(e)
            })
        } catch {}
    }
    ,
    t.trackStylesheetInLinkElement = function(e) {}
    ,
    e
}
)(), Tp = (function() {
    function e() {
        j(this, `nodeMap`, new WeakMap),
        j(this, `active`, !1)
    }
    var t = e.prototype;
    return t.inOtherBuffer = function(e, t) {
        var n = this.nodeMap.get(e);
        return n && Array.from(n).some(function(e) {
            return e !== t
        })
    }
    ,
    t.add = function(e, t) {
        var n = this;
        this.active || (this.active = !0,
        requestAnimationFrame(function() {
            n.nodeMap = new WeakMap,
            n.active = !1
        })),
        this.nodeMap.set(e, (this.nodeMap.get(e) || new Set).add(t))
    }
    ,
    t.destroy = function() {}
    ,
    e
}
)(), Ep, Dp, Op, kp = !1;
try {
    if (Array.from([1], function(e) {
        return e * 2
    })[0] !== 2) {
        var Ap = document.createElement(`iframe`);
        document.body.appendChild(Ap),
        Array.from = Ap.contentWindow?.Array.from || Array.from,
        document.body.removeChild(Ap)
    }
} catch {}
var jp = $n();
function Mp(e) {
    e === void 0 && (e = {});
    var t = e.emit
      , n = e.checkoutEveryNms
      , r = e.checkoutEveryNth
      , i = e.blockClass
      , a = i === void 0 ? `rr-block` : i
      , o = e.blockSelector
      , s = o === void 0 ? null : o
      , c = e.ignoreClass
      , l = c === void 0 ? `rr-ignore` : c
      , u = e.ignoreSelector
      , d = u === void 0 ? null : u
      , f = e.maskTextClass
      , p = f === void 0 ? `rr-mask` : f
      , m = e.maskTextSelector
      , h = m === void 0 ? null : m
      , g = e.inlineStylesheet
      , _ = g === void 0 ? !0 : g
      , v = e.maskAllInputs
      , y = e.maskInputOptions
      , b = e.slimDOMOptions
      , x = e.maskInputFn
      , S = e.maskTextFn
      , ee = e.hooks
      , te = e.packFn
      , ne = e.sampling
      , re = ne === void 0 ? {} : ne
      , ie = e.dataURLOptions
      , ae = ie === void 0 ? {} : ie
      , oe = e.mousemoveWait
      , se = e.recordDOM
      , ce = se === void 0 ? !0 : se
      , le = e.recordCanvas
      , ue = le === void 0 ? !1 : le
      , de = e.recordCrossOriginIframes
      , fe = de === void 0 ? !1 : de
      , pe = e.recordAfter
      , me = pe === void 0 ? e.recordAfter === `DOMContentLoaded` ? e.recordAfter : `load` : pe
      , he = e.userTriggeredOnInput
      , ge = he === void 0 ? !1 : he
      , _e = e.collectFonts
      , C = _e === void 0 ? !1 : _e
      , ve = e.inlineImages
      , ye = ve === void 0 ? !1 : ve
      , be = e.plugins
      , xe = e.keepIframeSrcFn
      , Se = xe === void 0 ? function() {
        return !1
    }
    : xe
      , Ce = e.ignoreCSSAttributes
      , we = Ce === void 0 ? new Set([]) : Ce
      , Te = e.errorHandler;
    Af(Te);
    var Ee = fe ? window.parent === window : !0
      , De = !1;
    if (!Ee)
        try {
            window.parent.document && (De = !1)
        } catch {
            De = !0
        }
    if (Ee && !t)
        throw Error(`emit function is required`);
    if (!Ee && !De)
        return function() {}
        ;
    oe !== void 0 && re.mousemove === void 0 && (re.mousemove = oe),
    jp.reset();
    var Oe = v === !0 ? {
        color: !0,
        date: !0,
        "datetime-local": !0,
        email: !0,
        month: !0,
        number: !0,
        range: !0,
        search: !0,
        tel: !0,
        text: !0,
        time: !0,
        url: !0,
        week: !0,
        textarea: !0,
        select: !0,
        password: !0,
        hidden: !0
    } : y === void 0 ? {
        password: !0
    } : y
      , ke = b === !0 || b === `all` ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: b === `all`,
        headMetaDescKeywords: b === `all`,
        headTitleMutations: b === `all`
    } : b || {};
    af();
    var Ae, je = 0, Me = function(e) {
        for (var t = A(be || []), n; !(n = t()).done; ) {
            var r = n.value;
            r.eventProcessor && (e = r.eventProcessor(e))
        }
        return te && !De && (e = te(e)),
        e
    };
    Ep = function(e, i) {
        var a = e;
        if (a.timestamp = Jd(),
        Mf[0]?.isFrozen() && a.type !== R.FullSnapshot && !(a.type === R.IncrementalSnapshot && a.data.source === z.Mutation) && Mf.forEach(function(e) {
            return e.unfreeze()
        }),
        Ee)
            t?.(Me(a), i);
        else if (De) {
            var o = {
                type: `rrweb`,
                event: Me(a),
                origin: window.location.origin,
                isCheckout: i
            };
            window.parent.postMessage(o, `*`)
        }
        if (a.type === R.FullSnapshot)
            Ae = a,
            je = 0;
        else if (a.type === R.IncrementalSnapshot) {
            if (a.data.source === z.Mutation && a.data.isAttachIframe)
                return;
            je++;
            var s = r && je >= r
              , c = n && a.timestamp - Ae.timestamp > n;
            (s || c) && Dp(!0)
        }
    }
    ;
    for (var Ne = function(e) {
        Ep({
            type: R.IncrementalSnapshot,
            data: D({
                source: z.Mutation
            }, e)
        })
    }, Pe = function(e) {
        return Ep({
            type: R.IncrementalSnapshot,
            data: D({
                source: z.Scroll
            }, e)
        })
    }, Fe = function(e) {
        return Ep({
            type: R.IncrementalSnapshot,
            data: D({
                source: z.CanvasMutation
            }, e)
        })
    }, Ie = new wp({
        mutationCb: Ne,
        adoptedStyleSheetCb: function(e) {
            return Ep({
                type: R.IncrementalSnapshot,
                data: D({
                    source: z.AdoptedStyleSheet
                }, e)
            })
        }
    }), Le = new rp({
        mirror: jp,
        mutationCb: Ne,
        stylesheetManager: Ie,
        recordCrossOriginIframes: fe,
        wrappedEmit: Ep
    }), Re = A(be || []), ze; !(ze = Re()).done; ) {
        var Be = ze.value;
        Be.getMirror && Be.getMirror({
            nodeMirror: jp,
            crossOriginIframeMirror: Le.crossOriginIframeMirror,
            crossOriginIframeStyleMirror: Le.crossOriginIframeStyleMirror
        })
    }
    var Ve = new Tp;
    Op = new Cp({
        recordCanvas: ue,
        mutationCb: Fe,
        win: window,
        blockClass: a,
        blockSelector: s,
        mirror: jp,
        sampling: re.canvas,
        dataURLOptions: ae
    });
    var He = new ip({
        mutationCb: Ne,
        scrollCb: Pe,
        bypassOptions: {
            blockClass: a,
            blockSelector: s,
            maskTextClass: p,
            maskTextSelector: h,
            inlineStylesheet: _,
            maskInputOptions: Oe,
            dataURLOptions: ae,
            maskTextFn: S,
            maskInputFn: x,
            recordCanvas: ue,
            inlineImages: ye,
            sampling: re,
            slimDOMOptions: ke,
            iframeManager: Le,
            stylesheetManager: Ie,
            canvasManager: Op,
            keepIframeSrcFn: Se,
            processedNodeManager: Ve
        },
        mirror: jp
    });
    Dp = function(e) {
        if (e === void 0 && (e = !1),
        ce) {
            Ep({
                type: R.Meta,
                data: {
                    href: window.location.href,
                    width: Zd(),
                    height: Xd()
                }
            }, e),
            Ie.reset(),
            He.init(),
            Mf.forEach(function(e) {
                return e.lock()
            });
            var t = Hr(document, {
                mirror: jp,
                blockClass: a,
                blockSelector: s,
                maskTextClass: p,
                maskTextSelector: h,
                inlineStylesheet: _,
                maskAllInputs: Oe,
                maskTextFn: S,
                maskInputFn: x,
                slimDOM: ke,
                dataURLOptions: ae,
                recordCanvas: ue,
                inlineImages: ye,
                onSerialize: function(e) {
                    of(e, jp) && Le.addIframe(e),
                    sf(e, jp) && Ie.trackLinkElement(e),
                    cf(e) && He.addShadowRoot(L.shadowRoot(e), document)
                },
                onIframeLoad: function(e, t) {
                    Le.attachIframe(e, t),
                    He.observeAttachShadow(e)
                },
                onStylesheetLoad: function(e, t) {
                    Ie.attachLinkElement(e, t)
                },
                keepIframeSrcFn: Se
            });
            t && (Ep({
                type: R.FullSnapshot,
                data: {
                    node: t,
                    initialOffset: Yd(window)
                }
            }, e),
            Mf.forEach(function(e) {
                return e.unlock()
            }),
            document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Ie.adoptStyleSheets(document.adoptedStyleSheets, jp.getId(document)))
        }
    }
    ;
    try {
        var Ue = []
          , We = function(e) {
            return B($f)({
                mutationCb: Ne,
                mousemoveCb: function(e, t) {
                    return Ep({
                        type: R.IncrementalSnapshot,
                        data: {
                            source: t,
                            positions: e
                        }
                    })
                },
                mouseInteractionCb: function(e) {
                    return Ep({
                        type: R.IncrementalSnapshot,
                        data: D({
                            source: z.MouseInteraction
                        }, e)
                    })
                },
                scrollCb: Pe,
                viewportResizeCb: function(e) {
                    return Ep({
                        type: R.IncrementalSnapshot,
                        data: D({
                            source: z.ViewportResize
                        }, e)
                    })
                },
                inputCb: function(e) {
                    return Ep({
                        type: R.IncrementalSnapshot,
                        data: D({
                            source: z.Input
                        }, e)
                    })
                },
                mediaInteractionCb: function(e) {
                    return Ep({
                        type: R.IncrementalSnapshot,
                        data: D({
                            source: z.MediaInteraction
                        }, e)
                    })
                },
                styleSheetRuleCb: function(e) {
                    return Ep({
                        type: R.IncrementalSnapshot,
                        data: D({
                            source: z.StyleSheetRule
                        }, e)
                    })
                },
                styleDeclarationCb: function(e) {
                    return Ep({
                        type: R.IncrementalSnapshot,
                        data: D({
                            source: z.StyleDeclaration
                        }, e)
                    })
                },
                canvasMutationCb: Fe,
                fontCb: function(e) {
                    return Ep({
                        type: R.IncrementalSnapshot,
                        data: D({
                            source: z.Font
                        }, e)
                    })
                },
                selectionCb: function(e) {
                    Ep({
                        type: R.IncrementalSnapshot,
                        data: D({
                            source: z.Selection
                        }, e)
                    })
                },
                customElementCb: function(e) {
                    Ep({
                        type: R.IncrementalSnapshot,
                        data: D({
                            source: z.CustomElement
                        }, e)
                    })
                },
                blockClass: a,
                ignoreClass: l,
                ignoreSelector: d,
                maskTextClass: p,
                maskTextSelector: h,
                maskInputOptions: Oe,
                inlineStylesheet: _,
                sampling: re,
                recordDOM: ce,
                recordCanvas: ue,
                inlineImages: ye,
                userTriggeredOnInput: ge,
                collectFonts: C,
                doc: e,
                maskInputFn: x,
                maskTextFn: S,
                keepIframeSrcFn: Se,
                blockSelector: s,
                slimDOMOptions: ke,
                dataURLOptions: ae,
                mirror: jp,
                iframeManager: Le,
                stylesheetManager: Ie,
                shadowDomManager: He,
                processedNodeManager: Ve,
                canvasManager: Op,
                ignoreCSSAttributes: we,
                plugins: (be?.filter(function(e) {
                    return e.observer
                }))?.map(function(e) {
                    return {
                        observer: e.observer,
                        options: e.options,
                        callback: function(t) {
                            return Ep({
                                type: R.Plugin,
                                data: {
                                    plugin: e.name,
                                    payload: t
                                }
                            })
                        }
                    }
                }) || []
            }, ee)
        };
        Le.addLoadListener(function(e) {
            try {
                var t = e.contentDocument
                  , n = We(t);
                Ue.push(n);
                var r = Le.getObserverCleanup(e);
                Le.setObserverCleanup(e, function() {
                    if (r)
                        try {
                            r()
                        } catch {}
                    try {
                        n();
                        var e = Ue.indexOf(n);
                        e !== -1 && Ue.splice(e, 1),
                        Ff(t)
                    } catch {}
                })
            } catch {}
        });
        var Ge = function() {
            Dp(),
            Ue.push(We(document)),
            kp = !0
        };
        return document.readyState === `interactive` || document.readyState === `complete` ? Ge() : (Ue.push(Wd(`DOMContentLoaded`, function() {
            Ep({
                type: R.DomContentLoaded,
                data: {}
            }),
            me === `DOMContentLoaded` && Ge()
        })),
        Ue.push(Wd(`load`, function() {
            Ep({
                type: R.Load,
                data: {}
            }),
            me === `load` && Ge()
        }, window))),
        function() {
            Ue.forEach(function(e) {
                try {
                    e()
                } catch (e) {
                    String(e).toLowerCase().includes(`cross-origin`)
                }
            }),
            Ve.destroy(),
            kp = !1,
            jf()
        }
    } catch {}
}
Mp.addCustomEvent = function(e, t) {
    if (!kp)
        throw Error(`please add custom event after start recording`);
    Ep({
        type: R.Custom,
        data: {
            tag: e,
            payload: t
        }
    })
}
,
Mp.freezePage = function() {
    Mf.forEach(function(e) {
        return e.freeze()
    })
}
,
Mp.takeFullSnapshot = function(e) {
    if (!kp)
        throw Error(`please take full snapshot after start recording`);
    Dp(e)
}
,
Mp.mirror = jp;
var Np;
(function(e) {
    e[e.NotStarted = 0] = `NotStarted`,
    e[e.Running = 1] = `Running`,
    e[e.Stopped = 2] = `Stopped`
}
)(Np ||= {}),
Mp.addCustomEvent,
Mp.freezePage,
Mp.takeFullSnapshot;
var Pp = {
    Node: [`childNodes`, `parentNode`, `parentElement`, `textContent`],
    ShadowRoot: [`host`, `styleSheets`],
    Element: [`shadowRoot`, `querySelector`, `querySelectorAll`],
    MutationObserver: []
}
  , Fp = {
    Node: [`contains`, `getRootNode`],
    ShadowRoot: [`getSelection`],
    Element: [],
    MutationObserver: [`constructor`]
}
  , Ip = {}
  , Lp = function() {
    return !!globalThis.Zone
};
function Rp(e) {
    if (Ip[e])
        return Ip[e];
    var t = globalThis[e]
      , n = t.prototype
      , r = e in Pp ? Pp[e] : void 0
      , i = !!(r && r.every(function(e) {
        return !!(Object.getOwnPropertyDescriptor(n, e)?.get)?.toString().includes(`[native code]`)
    }))
      , a = e in Fp ? Fp[e] : void 0
      , o = !!(a && a.every(function(e) {
        return typeof n[e] == `function` && n[e]?.toString().includes(`[native code]`)
    }));
    if (i && o && !Lp())
        return Ip[e] = t.prototype,
        t.prototype;
    try {
        var s = document.createElement(`iframe`);
        document.body.appendChild(s);
        var c = s.contentWindow;
        if (!c)
            return t.prototype;
        var l = c[e].prototype;
        return document.body.removeChild(s),
        l ? Ip[e] = l : n
    } catch {
        return n
    }
}
var zp = {};
function Bp(e, t, n) {
    var r = e + `.` + String(n);
    if (zp[r])
        return zp[r].call(t);
    var i = Rp(e)
      , a = Object.getOwnPropertyDescriptor(i, n)?.get;
    return a ? (zp[r] = a,
    a.call(t)) : t[n]
}
var Vp = {};
function Hp(e, t, n) {
    var r = e + `.` + String(n);
    if (Vp[r])
        return Vp[r].bind(t);
    var i = Rp(e)[n];
    return typeof i == `function` ? (Vp[r] = i,
    i.bind(t)) : t[n]
}
function Up(e) {
    return Bp(`Node`, e, `childNodes`)
}
function Wp(e) {
    return Bp(`Node`, e, `parentNode`)
}
function Gp(e) {
    return Bp(`Node`, e, `parentElement`)
}
function Kp(e) {
    return Bp(`Node`, e, `textContent`)
}
function qp(e, t) {
    return Hp(`Node`, e, `contains`)(t)
}
function Jp(e) {
    return Hp(`Node`, e, `getRootNode`)()
}
function Yp(e) {
    return !e || !(`host`in e) ? null : Bp(`ShadowRoot`, e, `host`)
}
function Xp(e) {
    return e.styleSheets
}
function Zp(e) {
    return !e || !(`shadowRoot`in e) ? null : Bp(`Element`, e, `shadowRoot`)
}
function Qp(e, t) {
    return Bp(`Element`, e, `querySelector`)(t)
}
function $p(e, t) {
    return Bp(`Element`, e, `querySelectorAll`)(t)
}
function em() {
    return Rp(`MutationObserver`).constructor
}
function tm(e, t, n) {
    try {
        if (!(t in e))
            return function() {}
            ;
        var r = e[t]
          , i = n(r);
        return typeof i == `function` && (i.prototype = i.prototype || {},
        Object.defineProperties(i, {
            __rrweb_original__: {
                enumerable: !1,
                value: r
            }
        })),
        e[t] = i,
        function() {
            e[t] = r
        }
    } catch {
        return function() {}
    }
}
var nm = {
    childNodes: Up,
    parentNode: Wp,
    parentElement: Gp,
    textContent: Kp,
    contains: qp,
    getRootNode: Jp,
    host: Yp,
    styleSheets: Xp,
    shadowRoot: Zp,
    querySelector: Qp,
    querySelectorAll: $p,
    mutationObserver: em,
    patch: tm
};
function rm(e, t, n) {
    if (!e)
        return !1;
    if (e.nodeType !== e.ELEMENT_NODE)
        return rm(nm.parentNode(e), t);
    for (var r = e.classList.length; r--; ) {
        var i = e.classList[r];
        if (t.test(i))
            return !0
    }
    return rm(nm.parentNode(e), t)
}
function im(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, `default`) ? e.default : e
}
function am(e) {
    if (e.__esModule)
        return e;
    var t = e.default;
    if (typeof t == `function`) {
        var n = function e() {
            return O(this, e) ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments)
        };
        n.prototype = t.prototype
    } else
        n = {};
    return Object.defineProperty(n, "__esModule", {
        value: !0
    }),
    Object.keys(e).forEach(function(t) {
        var r = Object.getOwnPropertyDescriptor(e, t);
        Object.defineProperty(n, t, r.get ? r : {
            enumerable: !0,
            get: function() {
                return e[t]
            }
        })
    }),
    n
}
var om = {
    exports: {}
}
  , V = String
  , sm = function() {
    return {
        isColorSupported: !1,
        reset: V,
        bold: V,
        dim: V,
        italic: V,
        underline: V,
        inverse: V,
        hidden: V,
        strikethrough: V,
        black: V,
        red: V,
        green: V,
        yellow: V,
        blue: V,
        magenta: V,
        cyan: V,
        white: V,
        gray: V,
        bgBlack: V,
        bgRed: V,
        bgGreen: V,
        bgYellow: V,
        bgBlue: V,
        bgMagenta: V,
        bgCyan: V,
        bgWhite: V
    }
};
om.exports = sm(),
om.exports.createColors = sm;
var cm = om.exports
  , lm = am(Object.freeze(Object.defineProperty({
    __proto__: null,
    default: {}
}, Symbol.toStringTag, {
    value: `Module`
})))
  , um = cm
  , dm = lm
  , fm = (function(e) {
    rn(t, e);
    function t(n, r, i, a, o, s) {
        var c = e.call(this, n) || this;
        return c.name = `CssSyntaxError`,
        c.reason = n,
        o && (c.file = o),
        a && (c.source = a),
        s && (c.plugin = s),
        r !== void 0 && i !== void 0 && (typeof r == `number` ? (c.line = r,
        c.column = i) : (c.line = r.line,
        c.column = r.column,
        c.endLine = i.line,
        c.endColumn = i.column)),
        c.setMessage(),
        Error.captureStackTrace && Error.captureStackTrace(c, t),
        c
    }
    var n = t.prototype;
    return n.setMessage = function() {
        this.message = this.plugin ? this.plugin + `: ` : ``,
        this.message += this.file ? this.file : `<css input>`,
        this.line !== void 0 && (this.message += `:` + this.line + `:` + this.column),
        this.message += `: ` + this.reason
    }
    ,
    n.showSourceCode = function(e) {
        var t = this;
        if (!this.source)
            return ``;
        var n = this.source;
        e ??= um.isColorSupported,
        dm && e && (n = dm(n));
        var r = n.split(/\r?\n/), i = Math.max(this.line - 3, 0), a = Math.min(this.line + 2, r.length), o = String(a).length, s, c;
        if (e) {
            var l = um.createColors(!0)
              , u = l.bold
              , d = l.gray
              , f = l.red;
            s = function(e) {
                return u(f(e))
            }
            ,
            c = function(e) {
                return d(e)
            }
        } else
            s = c = function(e) {
                return e
            }
            ;
        return r.slice(i, a).map(function(e, n) {
            var r = i + 1 + n
              , a = ` ` + (` ` + r).slice(-o) + ` | `;
            if (r === t.line) {
                var l = c(a.replace(/\d/g, ` `)) + e.slice(0, t.column - 1).replace(/[^\t]/g, ` `);
                return s(`>`) + c(a) + e + `
 ` + l + s(`^`)
            }
            return ` ` + c(a) + e
        }).join(`
`)
    }
    ,
    n.toString = function() {
        var e = this.showSourceCode();
        return e &&= `

` + e + `
`,
        this.name + `: ` + this.message + e
    }
    ,
    t
}
)(ln(Error))
  , pm = fm;
fm.default = fm;
var mm = {};
mm.isClean = Symbol(`isClean`),
mm.my = Symbol(`my`);
var hm = {
    after: `
`,
    beforeClose: `
`,
    beforeComment: `
`,
    beforeDecl: `
`,
    beforeOpen: ` `,
    beforeRule: `
`,
    colon: `: `,
    commentLeft: ` `,
    commentRight: ` `,
    emptyBody: ``,
    indent: `    `,
    semicolon: !1
};
function gm(e) {
    return e[0].toUpperCase() + e.slice(1)
}
var _m = (function() {
    function e(e) {
        this.builder = e
    }
    var t = e.prototype;
    return t.atrule = function(e, t) {
        var n = `@` + e.name
          , r = e.params ? this.rawValue(e, `params`) : ``;
        if (e.raws.afterName === void 0 ? r && (n += ` `) : n += e.raws.afterName,
        e.nodes)
            this.block(e, n + r);
        else {
            var i = (e.raws.between || ``) + (t ? `;` : ``);
            this.builder(n + r + i, e)
        }
    }
    ,
    t.beforeAfter = function(e, t) {
        for (var n = e.type === `decl` ? this.raw(e, null, `beforeDecl`) : e.type === `comment` ? this.raw(e, null, `beforeComment`) : t === `before` ? this.raw(e, null, `beforeRule`) : this.raw(e, null, `beforeClose`), r = e.parent, i = 0; r && r.type !== `root`; )
            i += 1,
            r = r.parent;
        if (n.includes(`
`)) {
            var a = this.raw(e, null, `indent`);
            if (a.length)
                for (var o = 0; o < i; o++)
                    n += a
        }
        return n
    }
    ,
    t.block = function(e, t) {
        var n = this.raw(e, `between`, `beforeOpen`);
        this.builder(t + n + `{`, e, `start`);
        var r;
        e.nodes && e.nodes.length ? (this.body(e),
        r = this.raw(e, `after`)) : r = this.raw(e, `after`, `emptyBody`),
        r && this.builder(r),
        this.builder(`}`, e, `end`)
    }
    ,
    t.body = function(e) {
        for (var t = e.nodes.length - 1; t > 0 && e.nodes[t].type === `comment`; )
            --t;
        for (var n = this.raw(e, `semicolon`), r = 0; r < e.nodes.length; r++) {
            var i = e.nodes[r]
              , a = this.raw(i, `before`);
            a && this.builder(a),
            this.stringify(i, t !== r || n)
        }
    }
    ,
    t.comment = function(e) {
        var t = this.raw(e, `left`, `commentLeft`)
          , n = this.raw(e, `right`, `commentRight`);
        this.builder(`/*` + t + e.text + n + `*/`, e)
    }
    ,
    t.decl = function(e, t) {
        var n = this.raw(e, `between`, `colon`)
          , r = e.prop + n + this.rawValue(e, `value`);
        e.important && (r += e.raws.important || ` !important`),
        t && (r += `;`),
        this.builder(r, e)
    }
    ,
    t.document = function(e) {
        this.body(e)
    }
    ,
    t.raw = function(e, t, n) {
        var r;
        if (n ||= t,
        t && (r = e.raws[t],
        r !== void 0))
            return r;
        var i = e.parent;
        if (n === `before` && (!i || i.type === `root` && i.first === e || i && i.type === `document`))
            return ``;
        if (!i)
            return hm[n];
        var a = e.root();
        if (a.rawCache ||= {},
        a.rawCache[n] !== void 0)
            return a.rawCache[n];
        if (n === `before` || n === `after`)
            return this.beforeAfter(e, n);
        var o = `raw` + gm(n);
        return this[o] ? r = this[o](a, e) : a.walk(function(e) {
            if (r = e.raws[t],
            r !== void 0)
                return !1
        }),
        r === void 0 && (r = hm[n]),
        a.rawCache[n] = r,
        r
    }
    ,
    t.rawBeforeClose = function(e) {
        var t;
        return e.walk(function(e) {
            if (e.nodes && e.nodes.length > 0 && e.raws.after !== void 0)
                return t = e.raws.after,
                t.includes(`
`) && (t = t.replace(/[^\n]+$/, ``)),
                !1
        }),
        t &&= t.replace(/\S/g, ``),
        t
    }
    ,
    t.rawBeforeComment = function(e, t) {
        var n;
        return e.walkComments(function(e) {
            if (e.raws.before !== void 0)
                return n = e.raws.before,
                n.includes(`
`) && (n = n.replace(/[^\n]+$/, ``)),
                !1
        }),
        n === void 0 ? n = this.raw(t, null, `beforeDecl`) : n &&= n.replace(/\S/g, ``),
        n
    }
    ,
    t.rawBeforeDecl = function(e, t) {
        var n;
        return e.walkDecls(function(e) {
            if (e.raws.before !== void 0)
                return n = e.raws.before,
                n.includes(`
`) && (n = n.replace(/[^\n]+$/, ``)),
                !1
        }),
        n === void 0 ? n = this.raw(t, null, `beforeRule`) : n &&= n.replace(/\S/g, ``),
        n
    }
    ,
    t.rawBeforeOpen = function(e) {
        var t;
        return e.walk(function(e) {
            if (e.type !== `decl` && (t = e.raws.between,
            t !== void 0))
                return !1
        }),
        t
    }
    ,
    t.rawBeforeRule = function(e) {
        var t;
        return e.walk(function(n) {
            if (n.nodes && (n.parent !== e || e.first !== n) && n.raws.before !== void 0)
                return t = n.raws.before,
                t.includes(`
`) && (t = t.replace(/[^\n]+$/, ``)),
                !1
        }),
        t &&= t.replace(/\S/g, ``),
        t
    }
    ,
    t.rawColon = function(e) {
        var t;
        return e.walkDecls(function(e) {
            if (e.raws.between !== void 0)
                return t = e.raws.between.replace(/[^\s:]/g, ``),
                !1
        }),
        t
    }
    ,
    t.rawEmptyBody = function(e) {
        var t;
        return e.walk(function(e) {
            if (e.nodes && e.nodes.length === 0 && (t = e.raws.after,
            t !== void 0))
                return !1
        }),
        t
    }
    ,
    t.rawIndent = function(e) {
        if (e.raws.indent)
            return e.raws.indent;
        var t;
        return e.walk(function(n) {
            var r = n.parent;
            if (r && r !== e && r.parent && r.parent === e && n.raws.before !== void 0) {
                var i = n.raws.before.split(`
`);
                return t = i[i.length - 1],
                t = t.replace(/\S/g, ``),
                !1
            }
        }),
        t
    }
    ,
    t.rawSemicolon = function(e) {
        var t;
        return e.walk(function(e) {
            if (e.nodes && e.nodes.length && e.last.type === `decl` && (t = e.raws.semicolon,
            t !== void 0))
                return !1
        }),
        t
    }
    ,
    t.rawValue = function(e, t) {
        var n = e[t]
          , r = e.raws[t];
        return r && r.value === n ? r.raw : n
    }
    ,
    t.root = function(e) {
        this.body(e),
        e.raws.after && this.builder(e.raws.after)
    }
    ,
    t.rule = function(e) {
        this.block(e, this.rawValue(e, `selector`)),
        e.raws.ownSemicolon && this.builder(e.raws.ownSemicolon, e, `end`)
    }
    ,
    t.stringify = function(e, t) {
        if (!this[e.type])
            throw Error(`Unknown AST node type ` + e.type + `. Maybe you need to change PostCSS stringifier.`);
        this[e.type](e, t)
    }
    ,
    e
}
)()
  , vm = _m;
_m.default = _m;
var ym = vm;
function bm(e, t) {
    new ym(t).stringify(e)
}
var xm = bm;
bm.default = bm;
var Sm = mm.isClean
  , Cm = mm.my
  , wm = pm
  , Tm = vm
  , Em = xm;
function Dm(e, t) {
    var n = new e.constructor;
    for (var r in e)
        if (Object.prototype.hasOwnProperty.call(e, r) && r !== `proxyCache`) {
            var i = e[r]
              , a = i === void 0 ? `undefined` : k(i);
            r === `parent` && a === `object` ? t && (n[r] = t) : r === `source` ? n[r] = i : Array.isArray(i) ? n[r] = i.map(function(e) {
                return Dm(e, n)
            }) : (a === `object` && i !== null && (i = Dm(i)),
            n[r] = i)
        }
    return n
}
var Om = (function() {
    function e(e) {
        for (var t in e === void 0 && (e = {}),
        this.raws = {},
        this[Sm] = !1,
        this[Cm] = !0,
        e)
            if (t === `nodes`) {
                this.nodes = [];
                for (var n = A(e[t]), r; !(r = n()).done; ) {
                    var i = r.value;
                    typeof i.clone == `function` ? this.append(i.clone()) : this.append(i)
                }
            } else
                this[t] = e[t]
    }
    var t = e.prototype;
    return t.addToError = function(e) {
        if (e.postcssNode = this,
        e.stack && this.source && /\n\s{4}at /.test(e.stack)) {
            var t = this.source;
            e.stack = e.stack.replace(/\n\s{4}at /, `$&` + t.input.from + `:` + t.start.line + `:` + t.start.column + `$&`)
        }
        return e
    }
    ,
    t.after = function(e) {
        return this.parent.insertAfter(this, e),
        this
    }
    ,
    t.assign = function(e) {
        for (var t in e === void 0 && (e = {}),
        e)
            this[t] = e[t];
        return this
    }
    ,
    t.before = function(e) {
        return this.parent.insertBefore(this, e),
        this
    }
    ,
    t.cleanRaws = function(e) {
        delete this.raws.before,
        delete this.raws.after,
        e || delete this.raws.between
    }
    ,
    t.clone = function(e) {
        e === void 0 && (e = {});
        var t = Dm(this);
        for (var n in e)
            t[n] = e[n];
        return t
    }
    ,
    t.cloneAfter = function(e) {
        e === void 0 && (e = {});
        var t = this.clone(e);
        return this.parent.insertAfter(this, t),
        t
    }
    ,
    t.cloneBefore = function(e) {
        e === void 0 && (e = {});
        var t = this.clone(e);
        return this.parent.insertBefore(this, t),
        t
    }
    ,
    t.error = function(e, t) {
        if (t === void 0 && (t = {}),
        this.source) {
            var n = this.rangeBy(t)
              , r = n.end
              , i = n.start;
            return this.source.input.error(e, {
                column: i.column,
                line: i.line
            }, {
                column: r.column,
                line: r.line
            }, t)
        }
        return new wm(e)
    }
    ,
    t.getProxyProcessor = function() {
        return {
            get: function(e, t) {
                return t === `proxyOf` ? e : t === `root` ? function() {
                    return e.root().toProxy()
                }
                : e[t]
            },
            set: function(e, t, n) {
                return e[t] === n ? !0 : (e[t] = n,
                (t === `prop` || t === `value` || t === `name` || t === `params` || t === `important` || t === `text`) && e.markDirty(),
                !0)
            }
        }
    }
    ,
    t.markDirty = function() {
        if (this[Sm]) {
            this[Sm] = !1;
            for (var e = this; e = e.parent; )
                e[Sm] = !1
        }
    }
    ,
    t.next = function() {
        if (this.parent) {
            var e = this.parent.index(this);
            return this.parent.nodes[e + 1]
        }
    }
    ,
    t.positionBy = function(e, t) {
        var n = this.source.start;
        if (e.index)
            n = this.positionInside(e.index, t);
        else if (e.word) {
            t = this.toString();
            var r = t.indexOf(e.word);
            r !== -1 && (n = this.positionInside(r, t))
        }
        return n
    }
    ,
    t.positionInside = function(e, t) {
        for (var n = t || this.toString(), r = this.source.start.column, i = this.source.start.line, a = 0; a < e; a++)
            n[a] === `
` ? (r = 1,
            i += 1) : r += 1;
        return {
            column: r,
            line: i
        }
    }
    ,
    t.prev = function() {
        if (this.parent) {
            var e = this.parent.index(this);
            return this.parent.nodes[e - 1]
        }
    }
    ,
    t.rangeBy = function(e) {
        var t = {
            column: this.source.start.column,
            line: this.source.start.line
        }
          , n = this.source.end ? {
            column: this.source.end.column + 1,
            line: this.source.end.line
        } : {
            column: t.column + 1,
            line: t.line
        };
        if (e.word) {
            var r = this.toString()
              , i = r.indexOf(e.word);
            i !== -1 && (t = this.positionInside(i, r),
            n = this.positionInside(i + e.word.length, r))
        } else
            e.start ? t = {
                column: e.start.column,
                line: e.start.line
            } : e.index && (t = this.positionInside(e.index)),
            e.end ? n = {
                column: e.end.column,
                line: e.end.line
            } : typeof e.endIndex == `number` ? n = this.positionInside(e.endIndex) : e.index && (n = this.positionInside(e.index + 1));
        return (n.line < t.line || n.line === t.line && n.column <= t.column) && (n = {
            column: t.column + 1,
            line: t.line
        }),
        {
            end: n,
            start: t
        }
    }
    ,
    t.raw = function(e, t) {
        return new Tm().raw(this, e, t)
    }
    ,
    t.remove = function() {
        return this.parent && this.parent.removeChild(this),
        this.parent = void 0,
        this
    }
    ,
    t.replaceWith = function() {
        var e = [...arguments];
        if (this.parent) {
            for (var t = this, n = !1, r = A(e), i; !(i = r()).done; ) {
                var a = i.value;
                a === this ? n = !0 : n ? (this.parent.insertAfter(t, a),
                t = a) : this.parent.insertBefore(t, a)
            }
            n || this.remove()
        }
        return this
    }
    ,
    t.root = function() {
        for (var e = this; e.parent && e.parent.type !== `document`; )
            e = e.parent;
        return e
    }
    ,
    t.toJSON = function(e, t) {
        var n = {}
          , r = t == null;
        t ||= new Map;
        var i = 0;
        for (var a in this)
            if (Object.prototype.hasOwnProperty.call(this, a) && !(a === `parent` || a === `proxyCache`)) {
                var o = this[a];
                if (Array.isArray(o))
                    n[a] = o.map(function(e) {
                        return (e === void 0 ? `undefined` : k(e)) === `object` && e.toJSON ? e.toJSON(null, t) : e
                    });
                else if ((o === void 0 ? `undefined` : k(o)) === `object` && o.toJSON)
                    n[a] = o.toJSON(null, t);
                else if (a === `source`) {
                    var s = t.get(o.input);
                    s ?? (s = i,
                    t.set(o.input, i),
                    i++),
                    n[a] = {
                        end: o.end,
                        inputId: s,
                        start: o.start
                    }
                } else
                    n[a] = o
            }
        return r && (n.inputs = [].concat(t.keys()).map(function(e) {
            return e.toJSON()
        })),
        n
    }
    ,
    t.toProxy = function() {
        return this.proxyCache ||= new Proxy(this,this.getProxyProcessor()),
        this.proxyCache
    }
    ,
    t.toString = function(e) {
        e === void 0 && (e = Em),
        e.stringify && (e = e.stringify);
        var t = ``;
        return e(this, function(e) {
            t += e
        }),
        t
    }
    ,
    t.warn = function(e, t, n) {
        var r = {
            node: this
        };
        for (var i in n)
            r[i] = n[i];
        return e.warn(t, r)
    }
    ,
    E(e, [{
        key: `proxyOf`,
        get: function() {
            return this
        }
    }]),
    e
}
)()
  , km = Om;
Om.default = Om;
var Am = (function(e) {
    rn(t, e);
    function t(t) {
        var n;
        return t && t.value !== void 0 && typeof t.value != `string` && (t = D({}, t, {
            value: String(t.value)
        })),
        n = e.call(this, t) || this,
        n.type = `decl`,
        n
    }
    return E(t, [{
        key: `variable`,
        get: function() {
            return this.prop.startsWith(`--`) || this.prop[0] === `$`
        }
    }]),
    t
}
)(km)
  , jm = Am;
Am.default = Am;
var Mm = `useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict`
  , Nm = {
    nanoid: function(e) {
        e === void 0 && (e = 21);
        for (var t = ``, n = e; n--; )
            t += Mm[Math.random() * 64 | 0];
        return t
    }
}
  , Pm = lm.SourceMapConsumer
  , Fm = lm.SourceMapGenerator
  , Im = lm.existsSync
  , Lm = lm.readFileSync
  , Rm = lm.dirname
  , zm = lm.join;
function Bm(e) {
    return Buffer ? Buffer.from(e, `base64`).toString() : window.atob(e)
}
var Vm = (function() {
    function e(e, t) {
        if (t.map !== !1) {
            this.loadAnnotation(e),
            this.inline = this.startWith(this.annotation, `data:`);
            var n = t.map ? t.map.prev : void 0
              , r = this.loadMap(t.from, n);
            !this.mapFile && t.from && (this.mapFile = t.from),
            this.mapFile && (this.root = Rm(this.mapFile)),
            r && (this.text = r)
        }
    }
    var t = e.prototype;
    return t.consumer = function() {
        return this.consumerCache ||= new Pm(this.text),
        this.consumerCache
    }
    ,
    t.decodeInline = function(e) {
        var t = /^data:application\/json;charset=utf-?8;base64,/
          , n = /^data:application\/json;base64,/;
        if (/^data:application\/json;charset=utf-?8,/.test(e) || /^data:application\/json,/.test(e))
            return decodeURIComponent(e.substr(RegExp.lastMatch.length));
        if (t.test(e) || n.test(e))
            return Bm(e.substr(RegExp.lastMatch.length));
        var r = e.match(/data:application\/json;([^,]+),/)[1];
        throw Error(`Unsupported source map encoding ` + r)
    }
    ,
    t.getAnnotationURL = function(e) {
        return e.replace(/^\/\*\s*# sourceMappingURL=/, ``).trim()
    }
    ,
    t.isMap = function(e) {
        return (e === void 0 ? `undefined` : k(e)) === `object` ? typeof e.mappings == `string` || typeof e._mappings == `string` || Array.isArray(e.sections) : !1
    }
    ,
    t.loadAnnotation = function(e) {
        var t = e.match(/\/\*\s*# sourceMappingURL=/gm);
        if (t) {
            var n = e.lastIndexOf(t.pop())
              , r = e.indexOf(`*/`, n);
            n > -1 && r > -1 && (this.annotation = this.getAnnotationURL(e.substring(n, r)))
        }
    }
    ,
    t.loadFile = function(e) {
        if (this.root = Rm(e),
        Im(e))
            return this.mapFile = e,
            Lm(e, `utf-8`).toString().trim()
    }
    ,
    t.loadMap = function(e, t) {
        if (t === !1)
            return !1;
        if (t) {
            if (typeof t == `string`)
                return t;
            if (typeof t == `function`) {
                var n = t(e);
                if (n) {
                    var r = this.loadFile(n);
                    if (!r)
                        throw Error(`Unable to load previous source map: ` + n.toString());
                    return r
                }
            } else if (O(t, Pm))
                return Fm.fromSourceMap(t).toString();
            else if (O(t, Fm))
                return t.toString();
            else if (this.isMap(t))
                return JSON.stringify(t);
            else
                throw Error(`Unsupported previous source map format: ` + t.toString())
        } else if (this.inline)
            return this.decodeInline(this.annotation);
        else if (this.annotation) {
            var i = this.annotation;
            return e && (i = zm(Rm(e), i)),
            this.loadFile(i)
        }
    }
    ,
    t.startWith = function(e, t) {
        return e ? e.substr(0, t.length) === t : !1
    }
    ,
    t.withContent = function() {
        return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
    }
    ,
    e
}
)()
  , Hm = Vm;
Vm.default = Vm;
var Um = lm.SourceMapConsumer
  , Wm = lm.SourceMapGenerator
  , Gm = lm.fileURLToPath
  , Km = lm.pathToFileURL
  , qm = lm.isAbsolute
  , Jm = lm.resolve
  , Ym = Nm.nanoid
  , Xm = lm
  , Zm = pm
  , Qm = Hm
  , $m = Symbol(`fromOffsetCache`)
  , eh = !!(Um && Wm)
  , th = !!(Jm && qm)
  , nh = (function() {
    function e(e, t) {
        if (t === void 0 && (t = {}),
        e == null || (e === void 0 ? `undefined` : k(e)) === `object` && !e.toString)
            throw Error(`PostCSS received ` + e + ` instead of CSS string`);
        if (this.css = e.toString(),
        this.css[0] === `﻿` || this.css[0] === `￾` ? (this.hasBOM = !0,
        this.css = this.css.slice(1)) : this.hasBOM = !1,
        t.from && (!th || /^\w+:\/\//.test(t.from) || qm(t.from) ? this.file = t.from : this.file = Jm(t.from)),
        th && eh) {
            var n = new Qm(this.css,t);
            if (n.text) {
                this.map = n;
                var r = n.consumer().file;
                !this.file && r && (this.file = this.mapResolve(r))
            }
        }
        this.file || (this.id = `<input css ` + Ym(6) + `>`),
        this.map && (this.map.file = this.from)
    }
    var t = e.prototype;
    return t.error = function(e, t, n, r) {
        r === void 0 && (r = {});
        var i, a, o;
        if (t && (t === void 0 ? `undefined` : k(t)) === `object`) {
            var s = t
              , c = n;
            if (typeof s.offset == `number`) {
                var l = this.fromOffset(s.offset);
                t = l.line,
                n = l.col
            } else
                t = s.line,
                n = s.column;
            if (typeof c.offset == `number`) {
                var u = this.fromOffset(c.offset);
                a = u.line,
                o = u.col
            } else
                a = c.line,
                o = c.column
        } else if (!n) {
            var d = this.fromOffset(t);
            t = d.line,
            n = d.col
        }
        var f = this.origin(t, n, a, o);
        return i = f ? new Zm(e,f.endLine === void 0 ? f.line : {
            column: f.column,
            line: f.line
        },f.endLine === void 0 ? f.column : {
            column: f.endColumn,
            line: f.endLine
        },f.source,f.file,r.plugin) : new Zm(e,a === void 0 ? t : {
            column: n,
            line: t
        },a === void 0 ? n : {
            column: o,
            line: a
        },this.css,this.file,r.plugin),
        i.input = {
            column: n,
            endColumn: o,
            endLine: a,
            line: t,
            source: this.css
        },
        this.file && (Km && (i.input.url = Km(this.file).toString()),
        i.input.file = this.file),
        i
    }
    ,
    t.fromOffset = function(e) {
        var t, n;
        if (this[$m])
            n = this[$m];
        else {
            var r = this.css.split(`
`);
            n = Array(r.length);
            for (var i = 0, a = 0, o = r.length; a < o; a++)
                n[a] = i,
                i += r[a].length + 1;
            this[$m] = n
        }
        t = n[n.length - 1];
        var s = 0;
        if (e >= t)
            s = n.length - 1;
        else
            for (var c = n.length - 2, l; s < c; )
                if (l = s + (c - s >> 1),
                e < n[l])
                    c = l - 1;
                else if (e >= n[l + 1])
                    s = l + 1;
                else {
                    s = l;
                    break
                }
        return {
            col: e - n[s] + 1,
            line: s + 1
        }
    }
    ,
    t.mapResolve = function(e) {
        return /^\w+:\/\//.test(e) ? e : Jm(this.map.consumer().sourceRoot || this.map.root || `.`, e)
    }
    ,
    t.origin = function(e, t, n, r) {
        if (!this.map)
            return !1;
        var i = this.map.consumer()
          , a = i.originalPositionFor({
            column: t,
            line: e
        });
        if (!a.source)
            return !1;
        var o;
        typeof n == `number` && (o = i.originalPositionFor({
            column: r,
            line: n
        }));
        var s = qm(a.source) ? Km(a.source) : new URL(a.source,this.map.consumer().sourceRoot || Km(this.map.mapFile))
          , c = {
            column: a.column,
            endColumn: o && o.column,
            endLine: o && o.line,
            line: a.line,
            url: s.toString()
        };
        if (s.protocol === `file:`)
            if (Gm)
                c.file = Gm(s);
            else
                throw Error(`file: protocol is not available in this PostCSS build`);
        var l = i.sourceContentFor(a.source);
        return l && (c.source = l),
        c
    }
    ,
    t.toJSON = function() {
        for (var e = {}, t = 0, n = [`hasBOM`, `css`, `file`, `id`]; t < n.length; t++) {
            var r = n[t];
            this[r] != null && (e[r] = this[r])
        }
        return this.map && (e.map = D({}, this.map),
        e.map.consumerCache && (e.map.consumerCache = void 0)),
        e
    }
    ,
    E(e, [{
        key: `from`,
        get: function() {
            return this.file || this.id
        }
    }]),
    e
}
)()
  , rh = nh;
nh.default = nh,
Xm && Xm.registerInput && Xm.registerInput(nh);
var ih = lm.SourceMapConsumer
  , ah = lm.SourceMapGenerator
  , oh = lm.dirname
  , sh = lm.relative
  , ch = lm.resolve
  , lh = lm.sep
  , uh = lm.pathToFileURL
  , dh = rh
  , fh = !!(ih && ah)
  , ph = !!(oh && ch && sh && lh)
  , mh = (function() {
    function e(e, t, n, r) {
        this.stringify = e,
        this.mapOpts = n.map || {},
        this.root = t,
        this.opts = n,
        this.css = r,
        this.originalCSS = r,
        this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute,
        this.memoizedFileURLs = new Map,
        this.memoizedPaths = new Map,
        this.memoizedURLs = new Map
    }
    var t = e.prototype;
    return t.addAnnotation = function() {
        var e = this.isInline() ? `data:application/json;base64,` + this.toBase64(this.map.toString()) : typeof this.mapOpts.annotation == `string` ? this.mapOpts.annotation : typeof this.mapOpts.annotation == `function` ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + `.map`
          , t = `
`;
        this.css.includes(`\r
`) && (t = `\r
`),
        this.css += t + `/*# sourceMappingURL=` + e + ` */`
    }
    ,
    t.applyPrevMaps = function() {
        for (var e = A(this.previous()), t; !(t = e()).done; ) {
            var n = t.value
              , r = this.toUrl(this.path(n.file))
              , i = n.root || oh(n.file)
              , a = void 0;
            this.mapOpts.sourcesContent === !1 ? (a = new ih(n.text),
            a.sourcesContent &&= null) : a = n.consumer(),
            this.map.applySourceMap(a, r, this.toUrl(this.path(i)))
        }
    }
    ,
    t.clearAnnotation = function() {
        if (this.mapOpts.annotation !== !1)
            if (this.root)
                for (var e, t = this.root.nodes.length - 1; t >= 0; t--)
                    e = this.root.nodes[t],
                    e.type === `comment` && e.text.indexOf(`# sourceMappingURL=`) === 0 && this.root.removeChild(t);
            else
                this.css &&= this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ``)
    }
    ,
    t.generate = function() {
        if (this.clearAnnotation(),
        ph && fh && this.isMap())
            return this.generateMap();
        var e = ``;
        return this.stringify(this.root, function(t) {
            e += t
        }),
        [e]
    }
    ,
    t.generateMap = function() {
        if (this.root)
            this.generateString();
        else if (this.previous().length === 1) {
            var e = this.previous()[0].consumer();
            e.file = this.outputFile(),
            this.map = ah.fromSourceMap(e, {
                ignoreInvalidMapping: !0
            })
        } else
            this.map = new ah({
                file: this.outputFile(),
                ignoreInvalidMapping: !0
            }),
            this.map.addMapping({
                generated: {
                    column: 0,
                    line: 1
                },
                original: {
                    column: 0,
                    line: 1
                },
                source: this.opts.from ? this.toUrl(this.path(this.opts.from)) : `<no source>`
            });
        return this.isSourcesContent() && this.setSourcesContent(),
        this.root && this.previous().length > 0 && this.applyPrevMaps(),
        this.isAnnotation() && this.addAnnotation(),
        this.isInline() ? [this.css] : [this.css, this.map]
    }
    ,
    t.generateString = function() {
        var e = this;
        this.css = ``,
        this.map = new ah({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
        });
        var t = 1, n = 1, r = `<no source>`, i = {
            generated: {
                column: 0,
                line: 0
            },
            original: {
                column: 0,
                line: 0
            },
            source: ``
        }, a, o;
        this.stringify(this.root, function(s, c, l) {
            if (e.css += s,
            c && l !== `end` && (i.generated.line = t,
            i.generated.column = n - 1,
            c.source && c.source.start ? (i.source = e.sourcePath(c),
            i.original.line = c.source.start.line,
            i.original.column = c.source.start.column - 1,
            e.map.addMapping(i)) : (i.source = r,
            i.original.line = 1,
            i.original.column = 0,
            e.map.addMapping(i))),
            a = s.match(/\n/g),
            a ? (t += a.length,
            o = s.lastIndexOf(`
`),
            n = s.length - o) : n += s.length,
            c && l !== `start`) {
                var u = c.parent || {
                    raws: {}
                };
                (!(c.type === `decl` || c.type === `atrule` && !c.nodes) || c !== u.last || u.raws.semicolon) && (c.source && c.source.end ? (i.source = e.sourcePath(c),
                i.original.line = c.source.end.line,
                i.original.column = c.source.end.column - 1,
                i.generated.line = t,
                i.generated.column = n - 2,
                e.map.addMapping(i)) : (i.source = r,
                i.original.line = 1,
                i.original.column = 0,
                i.generated.line = t,
                i.generated.column = n - 1,
                e.map.addMapping(i)))
            }
        })
    }
    ,
    t.isAnnotation = function() {
        return this.isInline() ? !0 : this.mapOpts.annotation === void 0 ? this.previous().length ? this.previous().some(function(e) {
            return e.annotation
        }) : !0 : this.mapOpts.annotation
    }
    ,
    t.isInline = function() {
        if (this.mapOpts.inline !== void 0)
            return this.mapOpts.inline;
        var e = this.mapOpts.annotation;
        return e !== void 0 && e !== !0 ? !1 : this.previous().length ? this.previous().some(function(e) {
            return e.inline
        }) : !0
    }
    ,
    t.isMap = function() {
        return this.opts.map === void 0 ? this.previous().length > 0 : !!this.opts.map
    }
    ,
    t.isSourcesContent = function() {
        return this.mapOpts.sourcesContent === void 0 ? this.previous().length ? this.previous().some(function(e) {
            return e.withContent()
        }) : !0 : this.mapOpts.sourcesContent
    }
    ,
    t.outputFile = function() {
        return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : `to.css`
    }
    ,
    t.path = function(e) {
        if (this.mapOpts.absolute || e.charCodeAt(0) === 60 || /^\w+:\/\//.test(e))
            return e;
        var t = this.memoizedPaths.get(e);
        if (t)
            return t;
        var n = this.opts.to ? oh(this.opts.to) : `.`;
        typeof this.mapOpts.annotation == `string` && (n = oh(ch(n, this.mapOpts.annotation)));
        var r = sh(n, e);
        return this.memoizedPaths.set(e, r),
        r
    }
    ,
    t.previous = function() {
        var e = this;
        if (!this.previousMaps)
            if (this.previousMaps = [],
            this.root)
                this.root.walk(function(t) {
                    if (t.source && t.source.input.map) {
                        var n = t.source.input.map;
                        e.previousMaps.includes(n) || e.previousMaps.push(n)
                    }
                });
            else {
                var t = new dh(this.originalCSS,this.opts);
                t.map && this.previousMaps.push(t.map)
            }
        return this.previousMaps
    }
    ,
    t.setSourcesContent = function() {
        var e = this
          , t = {};
        if (this.root)
            this.root.walk(function(n) {
                if (n.source) {
                    var r = n.source.input.from;
                    if (r && !t[r]) {
                        t[r] = !0;
                        var i = e.usesFileUrls ? e.toFileUrl(r) : e.toUrl(e.path(r));
                        e.map.setSourceContent(i, n.source.input.css)
                    }
                }
            });
        else if (this.css) {
            var n = this.opts.from ? this.toUrl(this.path(this.opts.from)) : `<no source>`;
            this.map.setSourceContent(n, this.css)
        }
    }
    ,
    t.sourcePath = function(e) {
        return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(e.source.input.from) : this.toUrl(this.path(e.source.input.from))
    }
    ,
    t.toBase64 = function(e) {
        return Buffer ? Buffer.from(e).toString(`base64`) : window.btoa(unescape(encodeURIComponent(e)))
    }
    ,
    t.toFileUrl = function(e) {
        var t = this.memoizedFileURLs.get(e);
        if (t)
            return t;
        if (uh) {
            var n = uh(e).toString();
            return this.memoizedFileURLs.set(e, n),
            n
        } else
            throw Error("`map.absolute` option is not available in this PostCSS build")
    }
    ,
    t.toUrl = function(e) {
        var t = this.memoizedURLs.get(e);
        if (t)
            return t;
        lh === `\\` && (e = e.replace(/\\/g, `/`));
        var n = encodeURI(e).replace(/[#?]/g, encodeURIComponent);
        return this.memoizedURLs.set(e, n),
        n
    }
    ,
    e
}
)()
  , hh = (function(e) {
    rn(t, e);
    function t(t) {
        var n = e.call(this, t) || this;
        return n.type = `comment`,
        n
    }
    return t
}
)(km)
  , gh = hh;
hh.default = hh;
var _h = mm.isClean, vh = mm.my, yh = jm, bh = gh, xh = km, Sh, Ch, wh, Th;
function Eh(e) {
    return e.map(function(e) {
        return e.nodes &&= Eh(e.nodes),
        delete e.source,
        e
    })
}
function Dh(e) {
    if (e[_h] = !1,
    e.proxyOf.nodes)
        for (var t = A(e.proxyOf.nodes), n; !(n = t()).done; ) {
            var r = n.value;
            Dh(r)
        }
}
var Oh = (function(e) {
    rn(t, e);
    function t() {
        return e.apply(this, arguments) || this
    }
    var n = t.prototype;
    return n.append = function() {
        for (var e = A([...arguments]), t; !(t = e()).done; )
            for (var n = t.value, r = A(this.normalize(n, this.last)), i; !(i = r()).done; ) {
                var a = i.value;
                this.proxyOf.nodes.push(a)
            }
        return this.markDirty(),
        this
    }
    ,
    n.cleanRaws = function(t) {
        if (e.prototype.cleanRaws.call(this, t),
        this.nodes)
            for (var n = A(this.nodes), r; !(r = n()).done; )
                r.value.cleanRaws(t)
    }
    ,
    n.each = function(e) {
        if (this.proxyOf.nodes) {
            for (var t = this.getIterator(), n, r; this.indexes[t] < this.proxyOf.nodes.length && (n = this.indexes[t],
            r = e(this.proxyOf.nodes[n], n),
            r !== !1); )
                this.indexes[t] += 1;
            return delete this.indexes[t],
            r
        }
    }
    ,
    n.every = function(e) {
        return this.nodes.every(e)
    }
    ,
    n.getIterator = function() {
        this.lastEach ||= 0,
        this.indexes ||= {},
        this.lastEach += 1;
        var e = this.lastEach;
        return this.indexes[e] = 0,
        e
    }
    ,
    n.getProxyProcessor = function() {
        return {
            get: function(e, t) {
                return t === `proxyOf` ? e : e[t] ? t === `each` || typeof t == `string` && t.startsWith(`walk`) ? function() {
                    var n = [...arguments], r;
                    return (r = e)[t].apply(r, [].concat(n.map(function(e) {
                        return typeof e == `function` ? function(t, n) {
                            return e(t.toProxy(), n)
                        }
                        : e
                    })))
                }
                : t === `every` || t === `some` ? function(n) {
                    return e[t](function(e) {
                        var t = [...arguments].slice(1);
                        return n.apply(void 0, [e.toProxy()].concat(t))
                    })
                }
                : t === `root` ? function() {
                    return e.root().toProxy()
                }
                : t === `nodes` ? e.nodes.map(function(e) {
                    return e.toProxy()
                }) : t === `first` || t === `last` ? e[t].toProxy() : e[t] : e[t]
            },
            set: function(e, t, n) {
                return e[t] === n ? !0 : (e[t] = n,
                (t === `name` || t === `params` || t === `selector`) && e.markDirty(),
                !0)
            }
        }
    }
    ,
    n.index = function(e) {
        return typeof e == `number` ? e : (e.proxyOf && (e = e.proxyOf),
        this.proxyOf.nodes.indexOf(e))
    }
    ,
    n.insertAfter = function(e, t) {
        var n = this.index(e)
          , r = this.normalize(t, this.proxyOf.nodes[n]).reverse();
        n = this.index(e);
        for (var i = A(r), a; !(a = i()).done; ) {
            var o = a.value;
            this.proxyOf.nodes.splice(n + 1, 0, o)
        }
        var s;
        for (var c in this.indexes)
            s = this.indexes[c],
            n < s && (this.indexes[c] = s + r.length);
        return this.markDirty(),
        this
    }
    ,
    n.insertBefore = function(e, t) {
        var n = this.index(e)
          , r = n === 0 ? `prepend` : !1
          , i = this.normalize(t, this.proxyOf.nodes[n], r).reverse();
        n = this.index(e);
        for (var a = A(i), o; !(o = a()).done; ) {
            var s = o.value;
            this.proxyOf.nodes.splice(n, 0, s)
        }
        var c;
        for (var l in this.indexes)
            c = this.indexes[l],
            n <= c && (this.indexes[l] = c + i.length);
        return this.markDirty(),
        this
    }
    ,
    n.normalize = function(e, n) {
        var r = this;
        if (typeof e == `string`)
            e = Eh(Sh(e).nodes);
        else if (e === void 0)
            e = [];
        else if (Array.isArray(e)) {
            e = e.slice(0);
            for (var i = A(e), a; !(a = i()).done; ) {
                var o = a.value;
                o.parent && o.parent.removeChild(o, `ignore`)
            }
        } else if (e.type === `root` && this.type !== `document`) {
            e = e.nodes.slice(0);
            for (var s = A(e), c; !(c = s()).done; ) {
                var l = c.value;
                l.parent && l.parent.removeChild(l, `ignore`)
            }
        } else if (e.type)
            e = [e];
        else if (e.prop) {
            if (e.value === void 0)
                throw Error(`Value field is missed in node creation`);
            typeof e.value != `string` && (e.value = String(e.value)),
            e = [new yh(e)]
        } else if (e.selector)
            e = [new Ch(e)];
        else if (e.name)
            e = [new wh(e)];
        else if (e.text)
            e = [new bh(e)];
        else
            throw Error(`Unknown node type in node creation`);
        return e.map(function(e) {
            return e[vh] || t.rebuild(e),
            e = e.proxyOf,
            e.parent && e.parent.removeChild(e),
            e[_h] && Dh(e),
            e.raws.before === void 0 && n && n.raws.before !== void 0 && (e.raws.before = n.raws.before.replace(/\S/g, ``)),
            e.parent = r.proxyOf,
            e
        })
    }
    ,
    n.prepend = function() {
        var e = [...arguments];
        e = e.reverse();
        for (var t = A(e), n; !(n = t()).done; ) {
            for (var r = n.value, i = this.normalize(r, this.first, `prepend`).reverse(), a = A(i), o; !(o = a()).done; ) {
                var s = o.value;
                this.proxyOf.nodes.unshift(s)
            }
            for (var c in this.indexes)
                this.indexes[c] = this.indexes[c] + i.length
        }
        return this.markDirty(),
        this
    }
    ,
    n.push = function(e) {
        return e.parent = this,
        this.proxyOf.nodes.push(e),
        this
    }
    ,
    n.removeAll = function() {
        for (var e = A(this.proxyOf.nodes), t; !(t = e()).done; ) {
            var n = t.value;
            n.parent = void 0
        }
        return this.proxyOf.nodes = [],
        this.markDirty(),
        this
    }
    ,
    n.removeChild = function(e) {
        e = this.index(e),
        this.proxyOf.nodes[e].parent = void 0,
        this.proxyOf.nodes.splice(e, 1);
        var t;
        for (var n in this.indexes)
            t = this.indexes[n],
            t >= e && (this.indexes[n] = t - 1);
        return this.markDirty(),
        this
    }
    ,
    n.replaceValues = function(e, t, n) {
        return n || (n = t,
        t = {}),
        this.walkDecls(function(r) {
            t.props && !t.props.includes(r.prop) || t.fast && !r.value.includes(t.fast) || (r.value = r.value.replace(e, n))
        }),
        this.markDirty(),
        this
    }
    ,
    n.some = function(e) {
        return this.nodes.some(e)
    }
    ,
    n.walk = function(e) {
        return this.each(function(t, n) {
            var r;
            try {
                r = e(t, n)
            } catch (e) {
                throw t.addToError(e)
            }
            return r !== !1 && t.walk && (r = t.walk(e)),
            r
        })
    }
    ,
    n.walkAtRules = function(e, t) {
        return t ? O(e, RegExp) ? this.walk(function(n, r) {
            if (n.type === `atrule` && e.test(n.name))
                return t(n, r)
        }) : this.walk(function(n, r) {
            if (n.type === `atrule` && n.name === e)
                return t(n, r)
        }) : (t = e,
        this.walk(function(e, n) {
            if (e.type === `atrule`)
                return t(e, n)
        }))
    }
    ,
    n.walkComments = function(e) {
        return this.walk(function(t, n) {
            if (t.type === `comment`)
                return e(t, n)
        })
    }
    ,
    n.walkDecls = function(e, t) {
        return t ? O(e, RegExp) ? this.walk(function(n, r) {
            if (n.type === `decl` && e.test(n.prop))
                return t(n, r)
        }) : this.walk(function(n, r) {
            if (n.type === `decl` && n.prop === e)
                return t(n, r)
        }) : (t = e,
        this.walk(function(e, n) {
            if (e.type === `decl`)
                return t(e, n)
        }))
    }
    ,
    n.walkRules = function(e, t) {
        return t ? O(e, RegExp) ? this.walk(function(n, r) {
            if (n.type === `rule` && e.test(n.selector))
                return t(n, r)
        }) : this.walk(function(n, r) {
            if (n.type === `rule` && n.selector === e)
                return t(n, r)
        }) : (t = e,
        this.walk(function(e, n) {
            if (e.type === `rule`)
                return t(e, n)
        }))
    }
    ,
    E(t, [{
        key: `first`,
        get: function() {
            if (this.proxyOf.nodes)
                return this.proxyOf.nodes[0]
        }
    }, {
        key: `last`,
        get: function() {
            if (this.proxyOf.nodes)
                return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
    }]),
    t
}
)(xh);
Oh.registerParse = function(e) {
    Sh = e
}
,
Oh.registerRule = function(e) {
    Ch = e
}
,
Oh.registerAtRule = function(e) {
    wh = e
}
,
Oh.registerRoot = function(e) {
    Th = e
}
;
var kh = Oh;
Oh.default = Oh,
Oh.rebuild = function(e) {
    e.type === `atrule` ? Object.setPrototypeOf(e, wh.prototype) : e.type === `rule` ? Object.setPrototypeOf(e, Ch.prototype) : e.type === `decl` ? Object.setPrototypeOf(e, yh.prototype) : e.type === `comment` ? Object.setPrototypeOf(e, bh.prototype) : e.type === `root` && Object.setPrototypeOf(e, Th.prototype),
    e[vh] = !0,
    e.nodes && e.nodes.forEach(function(e) {
        Oh.rebuild(e)
    })
}
;
var Ah = kh, jh, Mh, Nh = (function(e) {
    rn(t, e);
    function t(t) {
        var n = e.call(this, D({
            type: `document`
        }, t)) || this;
        return n.nodes ||= [],
        n
    }
    var n = t.prototype;
    return n.toResult = function(e) {
        return e === void 0 && (e = {}),
        new jh(new Mh,this,e).stringify()
    }
    ,
    t
}
)(Ah);
Nh.registerLazyResult = function(e) {
    jh = e
}
,
Nh.registerProcessor = function(e) {
    Mh = e
}
;
var Ph = Nh;
Nh.default = Nh;
var Fh = (function() {
    function e(e, t) {
        if (t === void 0 && (t = {}),
        this.type = `warning`,
        this.text = e,
        t.node && t.node.source) {
            var n = t.node.rangeBy(t);
            this.line = n.start.line,
            this.column = n.start.column,
            this.endLine = n.end.line,
            this.endColumn = n.end.column
        }
        for (var r in t)
            this[r] = t[r]
    }
    var t = e.prototype;
    return t.toString = function() {
        return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
        }).message : this.plugin ? this.plugin + `: ` + this.text : this.text
    }
    ,
    e
}
)()
  , Ih = Fh;
Fh.default = Fh;
var Lh = Ih
  , Rh = (function() {
    function e(e, t, n) {
        this.processor = e,
        this.messages = [],
        this.root = t,
        this.opts = n,
        this.css = void 0,
        this.map = void 0
    }
    var t = e.prototype;
    return t.toString = function() {
        return this.css
    }
    ,
    t.warn = function(e, t) {
        t === void 0 && (t = {}),
        t.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (t.plugin = this.lastPlugin.postcssPlugin);
        var n = new Lh(e,t);
        return this.messages.push(n),
        n
    }
    ,
    t.warnings = function() {
        return this.messages.filter(function(e) {
            return e.type === `warning`
        })
    }
    ,
    E(e, [{
        key: `content`,
        get: function() {
            return this.css
        }
    }]),
    e
}
)()
  , zh = Rh;
Rh.default = Rh;
var Bh = 39
  , Vh = 34
  , Hh = 92
  , Uh = 47
  , Wh = 10
  , Gh = 32
  , Kh = 12
  , qh = 9
  , Jh = 13
  , Yh = 91
  , Xh = 93
  , Zh = 40
  , Qh = 41
  , $h = 123
  , eg = 125
  , tg = 59
  , ng = 42
  , rg = 58
  , ig = 64
  , ag = /[\t\n\f\r "#'()/;[\\\]{}]/g
  , og = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g
  , sg = /.[\r\n"'(/\\]/
  , cg = /[\da-f]/i
  , lg = function(e, t) {
    t === void 0 && (t = {});
    var n = e.css.valueOf(), r = t.ignoreErrors, i, a, o, s, c, l, u, d, f, p, m = n.length, h = 0, g = [], _ = [];
    function v() {
        return h
    }
    function y(t) {
        throw e.error(`Unclosed ` + t, h)
    }
    function b() {
        return _.length === 0 && h >= m
    }
    function x(e) {
        if (_.length)
            return _.pop();
        if (!(h >= m)) {
            var t = e ? e.ignoreUnclosed : !1;
            switch (i = n.charCodeAt(h),
            i) {
            case Wh:
            case Gh:
            case qh:
            case Jh:
            case Kh:
                a = h;
                do
                    a += 1,
                    i = n.charCodeAt(a);
                while (i === Gh || i === Wh || i === qh || i === Jh || i === Kh);
                p = [`space`, n.slice(h, a)],
                h = a - 1;
                break;
            case Yh:
            case Xh:
            case $h:
            case eg:
            case rg:
            case tg:
            case Qh:
                var v = String.fromCharCode(i);
                p = [v, v, h];
                break;
            case Zh:
                if (d = g.length ? g.pop()[1] : ``,
                f = n.charCodeAt(h + 1),
                d === `url` && f !== Bh && f !== Vh && f !== Gh && f !== Wh && f !== qh && f !== Kh && f !== Jh) {
                    a = h;
                    do {
                        if (l = !1,
                        a = n.indexOf(`)`, a + 1),
                        a === -1)
                            if (r || t) {
                                a = h;
                                break
                            } else
                                y(`bracket`);
                        for (u = a; n.charCodeAt(u - 1) === Hh; )
                            --u,
                            l = !l
                    } while (l);
                    p = [`brackets`, n.slice(h, a + 1), h, a],
                    h = a
                } else
                    a = n.indexOf(`)`, h + 1),
                    s = n.slice(h, a + 1),
                    a === -1 || sg.test(s) ? p = [`(`, `(`, h] : (p = [`brackets`, s, h, a],
                    h = a);
                break;
            case Bh:
            case Vh:
                o = i === Bh ? `'` : `"`,
                a = h;
                do {
                    if (l = !1,
                    a = n.indexOf(o, a + 1),
                    a === -1)
                        if (r || t) {
                            a = h + 1;
                            break
                        } else
                            y(`string`);
                    for (u = a; n.charCodeAt(u - 1) === Hh; )
                        --u,
                        l = !l
                } while (l);
                p = [`string`, n.slice(h, a + 1), h, a],
                h = a;
                break;
            case ig:
                ag.lastIndex = h + 1,
                ag.test(n),
                a = ag.lastIndex === 0 ? n.length - 1 : ag.lastIndex - 2,
                p = [`at-word`, n.slice(h, a + 1), h, a],
                h = a;
                break;
            case Hh:
                for (a = h,
                c = !0; n.charCodeAt(a + 1) === Hh; )
                    a += 1,
                    c = !c;
                if (i = n.charCodeAt(a + 1),
                c && i !== Uh && i !== Gh && i !== Wh && i !== qh && i !== Jh && i !== Kh && (a += 1,
                cg.test(n.charAt(a)))) {
                    for (; cg.test(n.charAt(a + 1)); )
                        a += 1;
                    n.charCodeAt(a + 1) === Gh && (a += 1)
                }
                p = [`word`, n.slice(h, a + 1), h, a],
                h = a;
                break;
            default:
                i === Uh && n.charCodeAt(h + 1) === ng ? (a = n.indexOf(`*/`, h + 2) + 1,
                a === 0 && (r || t ? a = n.length : y(`comment`)),
                p = [`comment`, n.slice(h, a + 1), h, a],
                h = a) : (og.lastIndex = h + 1,
                og.test(n),
                a = og.lastIndex === 0 ? n.length - 1 : og.lastIndex - 2,
                p = [`word`, n.slice(h, a + 1), h, a],
                g.push(p),
                h = a);
                break
            }
            return h++,
            p
        }
    }
    function S(e) {
        _.push(e)
    }
    return {
        back: S,
        endOfFile: b,
        nextToken: x,
        position: v
    }
}
  , ug = kh
  , dg = (function(e) {
    rn(t, e);
    function t(t) {
        var n = e.call(this, t) || this;
        return n.type = `atrule`,
        n
    }
    var n = t.prototype;
    return n.append = function() {
        var t = [...arguments], n;
        return this.proxyOf.nodes || (this.nodes = []),
        (n = e.prototype.append).call.apply(n, [this].concat(t))
    }
    ,
    n.prepend = function() {
        var t = [...arguments], n;
        return this.proxyOf.nodes || (this.nodes = []),
        (n = e.prototype.prepend).call.apply(n, [this].concat(t))
    }
    ,
    t
}
)(ug)
  , fg = dg;
dg.default = dg,
ug.registerAtRule(dg);
var pg = kh, mg, hg, gg = (function(e) {
    rn(t, e);
    function t(t) {
        var n = e.call(this, t) || this;
        return n.type = `root`,
        n.nodes ||= [],
        n
    }
    var n = t.prototype;
    return n.normalize = function(t, n, r) {
        var i = e.prototype.normalize.call(this, t);
        if (n) {
            if (r === `prepend`)
                this.nodes.length > 1 ? n.raws.before = this.nodes[1].raws.before : delete n.raws.before;
            else if (this.first !== n)
                for (var a = A(i), o; !(o = a()).done; ) {
                    var s = o.value;
                    s.raws.before = n.raws.before
                }
        }
        return i
    }
    ,
    n.removeChild = function(t, n) {
        var r = this.index(t);
        return !n && r === 0 && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[r].raws.before),
        e.prototype.removeChild.call(this, t)
    }
    ,
    n.toResult = function(e) {
        return e === void 0 && (e = {}),
        new mg(new hg,this,e).stringify()
    }
    ,
    t
}
)(pg);
gg.registerLazyResult = function(e) {
    mg = e
}
,
gg.registerProcessor = function(e) {
    hg = e
}
;
var _g = gg;
gg.default = gg,
pg.registerRoot(gg);
var vg = {
    comma: function(e) {
        return vg.split(e, [`,`], !0)
    },
    space: function(e) {
        return vg.split(e, [` `, `
`, `	`])
    },
    split: function(e, t, n) {
        for (var r = [], i = ``, a = !1, o = 0, s = !1, c = ``, l = !1, u = A(e), d; !(d = u()).done; ) {
            var f = d.value;
            l ? l = !1 : f === `\\` ? l = !0 : s ? f === c && (s = !1) : f === `"` || f === `'` ? (s = !0,
            c = f) : f === `(` ? o += 1 : f === `)` ? o > 0 && --o : o === 0 && t.includes(f) && (a = !0),
            a ? (i !== `` && r.push(i.trim()),
            i = ``,
            a = !1) : i += f
        }
        return (n || i !== ``) && r.push(i.trim()),
        r
    }
}
  , yg = vg;
vg.default = vg;
var bg = kh
  , xg = yg
  , Sg = (function(e) {
    rn(t, e);
    function t(t) {
        var n = e.call(this, t) || this;
        return n.type = `rule`,
        n.nodes ||= [],
        n
    }
    return E(t, [{
        key: `selectors`,
        get: function() {
            return xg.comma(this.selector)
        },
        set: function(e) {
            var t = this.selector ? this.selector.match(/,\s*/) : null
              , n = t ? t[0] : `,` + this.raw(`between`, `beforeOpen`);
            this.selector = e.join(n)
        }
    }]),
    t
}
)(bg)
  , Cg = Sg;
Sg.default = Sg,
bg.registerRule(Sg);
var wg = jm
  , Tg = lg
  , Eg = gh
  , Dg = fg
  , Og = _g
  , kg = Cg
  , Ag = {
    empty: !0,
    space: !0
};
function jg(e) {
    for (var t = e.length - 1; t >= 0; t--) {
        var n = e[t]
          , r = n[3] || n[2];
        if (r)
            return r
    }
}
var Mg = (function() {
    function e(e) {
        this.input = e,
        this.root = new Og,
        this.current = this.root,
        this.spaces = ``,
        this.semicolon = !1,
        this.createTokenizer(),
        this.root.source = {
            input: e,
            start: {
                column: 1,
                line: 1,
                offset: 0
            }
        }
    }
    var t = e.prototype;
    return t.atrule = function(e) {
        var t = new Dg;
        t.name = e[1].slice(1),
        t.name === `` && this.unnamedAtrule(t, e),
        this.init(t, e[2]);
        for (var n, r, i, a = !1, o = !1, s = [], c = []; !this.tokenizer.endOfFile(); ) {
            if (e = this.tokenizer.nextToken(),
            n = e[0],
            n === `(` || n === `[` ? c.push(n === `(` ? `)` : `]`) : n === `{` && c.length > 0 ? c.push(`}`) : n === c[c.length - 1] && c.pop(),
            c.length === 0)
                if (n === `;`) {
                    t.source.end = this.getPosition(e[2]),
                    t.source.end.offset++,
                    this.semicolon = !0;
                    break
                } else if (n === `{`) {
                    o = !0;
                    break
                } else if (n === `}`) {
                    if (s.length > 0) {
                        for (i = s.length - 1,
                        r = s[i]; r && r[0] === `space`; )
                            r = s[--i];
                        r && (t.source.end = this.getPosition(r[3] || r[2]),
                        t.source.end.offset++)
                    }
                    this.end(e);
                    break
                } else
                    s.push(e);
            else
                s.push(e);
            if (this.tokenizer.endOfFile()) {
                a = !0;
                break
            }
        }
        t.raws.between = this.spacesAndCommentsFromEnd(s),
        s.length ? (t.raws.afterName = this.spacesAndCommentsFromStart(s),
        this.raw(t, `params`, s),
        a && (e = s[s.length - 1],
        t.source.end = this.getPosition(e[3] || e[2]),
        t.source.end.offset++,
        this.spaces = t.raws.between,
        t.raws.between = ``)) : (t.raws.afterName = ``,
        t.params = ``),
        o && (t.nodes = [],
        this.current = t)
    }
    ,
    t.checkMissedSemicolon = function(e) {
        var t = this.colon(e);
        if (t !== !1) {
            for (var n = 0, r, i = t - 1; i >= 0 && (r = e[i],
            !(r[0] !== `space` && (n += 1,
            n === 2))); i--)
                ;
            throw this.input.error(`Missed semicolon`, r[0] === `word` ? r[3] + 1 : r[2])
        }
    }
    ,
    t.colon = function(e) {
        for (var t = 0, n, r, i, a = A(e.entries()), o; !(o = a()).done; ) {
            var s = o.value
              , c = s[0];
            if (n = s[1],
            r = n[0],
            r === `(` && (t += 1),
            r === `)` && --t,
            t === 0 && r === `:`)
                if (!i)
                    this.doubleColon(n);
                else if (i[0] === `word` && i[1] === `progid`)
                    continue;
                else
                    return c;
            i = n
        }
        return !1
    }
    ,
    t.comment = function(e) {
        var t = new Eg;
        this.init(t, e[2]),
        t.source.end = this.getPosition(e[3] || e[2]),
        t.source.end.offset++;
        var n = e[1].slice(2, -2);
        if (/^\s*$/.test(n))
            t.text = ``,
            t.raws.left = n,
            t.raws.right = ``;
        else {
            var r = n.match(/^(\s*)([^]*\S)(\s*)$/);
            t.text = r[2],
            t.raws.left = r[1],
            t.raws.right = r[3]
        }
    }
    ,
    t.createTokenizer = function() {
        this.tokenizer = Tg(this.input)
    }
    ,
    t.decl = function(e, t) {
        var n = new wg;
        this.init(n, e[0][2]);
        var r = e[e.length - 1];
        for (r[0] === `;` && (this.semicolon = !0,
        e.pop()),
        n.source.end = this.getPosition(r[3] || r[2] || jg(e)),
        n.source.end.offset++; e[0][0] !== `word`; )
            e.length === 1 && this.unknownWord(e),
            n.raws.before += e.shift()[1];
        for (n.source.start = this.getPosition(e[0][2]),
        n.prop = ``; e.length; ) {
            var i = e[0][0];
            if (i === `:` || i === `space` || i === `comment`)
                break;
            n.prop += e.shift()[1]
        }
        n.raws.between = ``;
        for (var a; e.length; )
            if (a = e.shift(),
            a[0] === `:`) {
                n.raws.between += a[1];
                break
            } else
                a[0] === `word` && /\w/.test(a[1]) && this.unknownWord([a]),
                n.raws.between += a[1];
        (n.prop[0] === `_` || n.prop[0] === `*`) && (n.raws.before += n.prop[0],
        n.prop = n.prop.slice(1));
        for (var o = [], s; e.length && (s = e[0][0],
        !(s !== `space` && s !== `comment`)); )
            o.push(e.shift());
        this.precheckMissedSemicolon(e);
        for (var c = e.length - 1; c >= 0; c--) {
            if (a = e[c],
            a[1].toLowerCase() === `!important`) {
                n.important = !0;
                var l = this.stringFrom(e, c);
                l = this.spacesFromEnd(e) + l,
                l !== ` !important` && (n.raws.important = l);
                break
            } else if (a[1].toLowerCase() === `important`) {
                for (var u = e.slice(0), d = ``, f = c; f > 0; f--) {
                    var p = u[f][0];
                    if (d.trim().indexOf(`!`) === 0 && p !== `space`)
                        break;
                    d = u.pop()[1] + d
                }
                d.trim().indexOf(`!`) === 0 && (n.important = !0,
                n.raws.important = d,
                e = u)
            }
            if (a[0] !== `space` && a[0] !== `comment`)
                break
        }
        e.some(function(e) {
            return e[0] !== `space` && e[0] !== `comment`
        }) && (n.raws.between += o.map(function(e) {
            return e[1]
        }).join(``),
        o = []),
        this.raw(n, `value`, o.concat(e), t),
        n.value.includes(`:`) && !t && this.checkMissedSemicolon(e)
    }
    ,
    t.doubleColon = function(e) {
        throw this.input.error(`Double colon`, {
            offset: e[2]
        }, {
            offset: e[2] + e[1].length
        })
    }
    ,
    t.emptyRule = function(e) {
        var t = new kg;
        this.init(t, e[2]),
        t.selector = ``,
        t.raws.between = ``,
        this.current = t
    }
    ,
    t.end = function(e) {
        this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon),
        this.semicolon = !1,
        this.current.raws.after = (this.current.raws.after || ``) + this.spaces,
        this.spaces = ``,
        this.current.parent ? (this.current.source.end = this.getPosition(e[2]),
        this.current.source.end.offset++,
        this.current = this.current.parent) : this.unexpectedClose(e)
    }
    ,
    t.endFile = function() {
        this.current.parent && this.unclosedBlock(),
        this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon),
        this.current.raws.after = (this.current.raws.after || ``) + this.spaces,
        this.root.source.end = this.getPosition(this.tokenizer.position())
    }
    ,
    t.freeSemicolon = function(e) {
        if (this.spaces += e[1],
        this.current.nodes) {
            var t = this.current.nodes[this.current.nodes.length - 1];
            t && t.type === `rule` && !t.raws.ownSemicolon && (t.raws.ownSemicolon = this.spaces,
            this.spaces = ``)
        }
    }
    ,
    t.getPosition = function(e) {
        var t = this.input.fromOffset(e);
        return {
            column: t.col,
            line: t.line,
            offset: e
        }
    }
    ,
    t.init = function(e, t) {
        this.current.push(e),
        e.source = {
            input: this.input,
            start: this.getPosition(t)
        },
        e.raws.before = this.spaces,
        this.spaces = ``,
        e.type !== `comment` && (this.semicolon = !1)
    }
    ,
    t.other = function(e) {
        for (var t = !1, n = null, r = !1, i = null, a = [], o = e[1].startsWith(`--`), s = [], c = e; c; ) {
            if (n = c[0],
            s.push(c),
            n === `(` || n === `[`)
                i ||= c,
                a.push(n === `(` ? `)` : `]`);
            else if (o && r && n === `{`)
                i ||= c,
                a.push(`}`);
            else if (a.length === 0)
                if (n === `;`)
                    if (r) {
                        this.decl(s, o);
                        return
                    } else
                        break;
                else if (n === `{`) {
                    this.rule(s);
                    return
                } else if (n === `}`) {
                    this.tokenizer.back(s.pop()),
                    t = !0;
                    break
                } else
                    n === `:` && (r = !0);
            else
                n === a[a.length - 1] && (a.pop(),
                a.length === 0 && (i = null));
            c = this.tokenizer.nextToken()
        }
        if (this.tokenizer.endOfFile() && (t = !0),
        a.length > 0 && this.unclosedBracket(i),
        t && r) {
            if (!o)
                for (; s.length && (c = s[s.length - 1][0],
                !(c !== `space` && c !== `comment`)); )
                    this.tokenizer.back(s.pop());
            this.decl(s, o)
        } else
            this.unknownWord(s)
    }
    ,
    t.parse = function() {
        for (var e; !this.tokenizer.endOfFile(); )
            switch (e = this.tokenizer.nextToken(),
            e[0]) {
            case `space`:
                this.spaces += e[1];
                break;
            case `;`:
                this.freeSemicolon(e);
                break;
            case `}`:
                this.end(e);
                break;
            case `comment`:
                this.comment(e);
                break;
            case `at-word`:
                this.atrule(e);
                break;
            case `{`:
                this.emptyRule(e);
                break;
            default:
                this.other(e);
                break
            }
        this.endFile()
    }
    ,
    t.precheckMissedSemicolon = function() {}
    ,
    t.raw = function(e, t, n, r) {
        for (var i, a, o = n.length, s = ``, c = !0, l, u, d = 0; d < o; d += 1)
            i = n[d],
            a = i[0],
            a === `space` && d === o - 1 && !r ? c = !1 : a === `comment` ? (u = n[d - 1] ? n[d - 1][0] : `empty`,
            l = n[d + 1] ? n[d + 1][0] : `empty`,
            !Ag[u] && !Ag[l] ? s.slice(-1) === `,` ? c = !1 : s += i[1] : c = !1) : s += i[1];
        if (!c) {
            var f = n.reduce(function(e, t) {
                return e + t[1]
            }, ``);
            e.raws[t] = {
                raw: f,
                value: s
            }
        }
        e[t] = s
    }
    ,
    t.rule = function(e) {
        e.pop();
        var t = new kg;
        this.init(t, e[0][2]),
        t.raws.between = this.spacesAndCommentsFromEnd(e),
        this.raw(t, `selector`, e),
        this.current = t
    }
    ,
    t.spacesAndCommentsFromEnd = function(e) {
        for (var t, n = ``; e.length && (t = e[e.length - 1][0],
        !(t !== `space` && t !== `comment`)); )
            n = e.pop()[1] + n;
        return n
    }
    ,
    t.spacesAndCommentsFromStart = function(e) {
        for (var t, n = ``; e.length && (t = e[0][0],
        !(t !== `space` && t !== `comment`)); )
            n += e.shift()[1];
        return n
    }
    ,
    t.spacesFromEnd = function(e) {
        for (var t, n = ``; e.length && (t = e[e.length - 1][0],
        t === `space`); )
            n = e.pop()[1] + n;
        return n
    }
    ,
    t.stringFrom = function(e, t) {
        for (var n = ``, r = t; r < e.length; r++)
            n += e[r][1];
        return e.splice(t, e.length - t),
        n
    }
    ,
    t.unclosedBlock = function() {
        var e = this.current.source.start;
        throw this.input.error(`Unclosed block`, e.line, e.column)
    }
    ,
    t.unclosedBracket = function(e) {
        throw this.input.error(`Unclosed bracket`, {
            offset: e[2]
        }, {
            offset: e[2] + 1
        })
    }
    ,
    t.unexpectedClose = function(e) {
        throw this.input.error(`Unexpected }`, {
            offset: e[2]
        }, {
            offset: e[2] + 1
        })
    }
    ,
    t.unknownWord = function(e) {
        throw this.input.error(`Unknown word`, {
            offset: e[0][2]
        }, {
            offset: e[0][2] + e[0][1].length
        })
    }
    ,
    t.unnamedAtrule = function(e, t) {
        throw this.input.error(`At-rule without name`, {
            offset: t[2]
        }, {
            offset: t[2] + t[1].length
        })
    }
    ,
    e
}
)()
  , Ng = kh
  , Pg = Mg
  , Fg = rh;
function Ig(e, t) {
    var n = new Pg(new Fg(e,t));
    try {
        n.parse()
    } catch (e) {
        throw e
    }
    return n.root
}
var Lg = Ig;
Ig.default = Ig,
Ng.registerParse(Ig);
var Rg = mm.isClean
  , zg = mm.my
  , Bg = mh
  , Vg = xm
  , Hg = kh
  , Ug = Ph
  , Wg = zh
  , Gg = Lg
  , Kg = _g
  , qg = {
    atrule: `AtRule`,
    comment: `Comment`,
    decl: `Declaration`,
    document: `Document`,
    root: `Root`,
    rule: `Rule`
}
  , Jg = {
    AtRule: !0,
    AtRuleExit: !0,
    Comment: !0,
    CommentExit: !0,
    Declaration: !0,
    DeclarationExit: !0,
    Document: !0,
    DocumentExit: !0,
    Once: !0,
    OnceExit: !0,
    postcssPlugin: !0,
    prepare: !0,
    Root: !0,
    RootExit: !0,
    Rule: !0,
    RuleExit: !0
}
  , Yg = {
    Once: !0,
    postcssPlugin: !0,
    prepare: !0
}
  , Xg = 0;
function Zg(e) {
    return (e === void 0 ? `undefined` : k(e)) === `object` && typeof e.then == `function`
}
function Qg(e) {
    var t = !1
      , n = qg[e.type];
    return e.type === `decl` ? t = e.prop.toLowerCase() : e.type === `atrule` && (t = e.name.toLowerCase()),
    t && e.append ? [n, n + `-` + t, Xg, n + `Exit`, n + `Exit-` + t] : t ? [n, n + `-` + t, n + `Exit`, n + `Exit-` + t] : e.append ? [n, Xg, n + `Exit`] : [n, n + `Exit`]
}
function $g(e) {
    return {
        eventIndex: 0,
        events: e.type === `document` ? [`Document`, Xg, `DocumentExit`] : e.type === `root` ? [`Root`, Xg, `RootExit`] : Qg(e),
        iterator: 0,
        node: e,
        visitorIndex: 0,
        visitors: []
    }
}
function e_(e) {
    return e[Rg] = !1,
    e.nodes && e.nodes.forEach(function(e) {
        return e_(e)
    }),
    e
}
var t_ = {}
  , n_ = (function() {
    function e(t, n, r) {
        var i = this;
        this.stringified = !1,
        this.processed = !1;
        var a;
        if ((n === void 0 ? `undefined` : k(n)) === `object` && n !== null && (n.type === `root` || n.type === `document`))
            a = e_(n);
        else if (O(n, e) || O(n, Wg))
            a = e_(n.root),
            n.map && (r.map === void 0 && (r.map = {}),
            r.map.inline || (r.map.inline = !1),
            r.map.prev = n.map);
        else {
            var o = Gg;
            r.syntax && (o = r.syntax.parse),
            r.parser && (o = r.parser),
            o.parse && (o = o.parse);
            try {
                a = o(n, r)
            } catch (e) {
                this.processed = !0,
                this.error = e
            }
            a && !a[zg] && Hg.rebuild(a)
        }
        this.result = new Wg(t,a,r),
        this.helpers = D({}, t_, {
            postcss: t_,
            result: this.result
        }),
        this.plugins = this.processor.plugins.map(function(e) {
            return (e === void 0 ? `undefined` : k(e)) === `object` && e.prepare ? D({}, e, e.prepare(i.result)) : e
        })
    }
    var t = e.prototype;
    return t.async = function() {
        return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing ||= this.runAsync(),
        this.processing)
    }
    ,
    t.catch = function(e) {
        return this.async().catch(e)
    }
    ,
    t.finally = function(e) {
        return this.async().then(e, e)
    }
    ,
    t.getAsyncError = function() {
        throw Error(`Use process(css).then(cb) to work with async plugins`)
    }
    ,
    t.handleError = function(e, t) {
        var n = this.result.lastPlugin;
        try {
            t && t.addToError(e),
            this.error = e,
            e.name === `CssSyntaxError` && !e.plugin ? (e.plugin = n.postcssPlugin,
            e.setMessage()) : n.postcssVersion
        } catch {}
        return e
    }
    ,
    t.prepareVisitors = function() {
        var e = this;
        this.listeners = {};
        for (var t = function(t, n, r) {
            e.listeners[n] || (e.listeners[n] = []),
            e.listeners[n].push([t, r])
        }, n = A(this.plugins), r; !(r = n()).done; ) {
            var i = r.value;
            if ((i === void 0 ? `undefined` : k(i)) === `object`)
                for (var a in i) {
                    if (!Jg[a] && /^[A-Z]/.test(a))
                        throw Error(`Unknown event ` + a + ` in ` + i.postcssPlugin + `. Try to update PostCSS (` + this.processor.version + ` now).`);
                    if (!Yg[a])
                        if (k(i[a]) === `object`)
                            for (var o in i[a])
                                o === `*` ? t(i, a, i[a][o]) : t(i, a + `-` + o.toLowerCase(), i[a][o]);
                        else
                            typeof i[a] == `function` && t(i, a, i[a])
                }
        }
        this.hasListener = Object.keys(this.listeners).length > 0
    }
    ,
    t.runAsync = function() {
        var e = this;
        return $t(function() {
            var t, n, r, i, a, o, s, c, l, u, d, f;
            return dn(this, function(p) {
                switch (p.label) {
                case 0:
                    e.plugin = 0,
                    t = 0,
                    p.label = 1;
                case 1:
                    if (!(t < e.plugins.length))
                        return [3, 6];
                    if (n = e.plugins[t],
                    r = e.runOnRoot(n),
                    !Zg(r))
                        return [3, 5];
                    p.label = 2;
                case 2:
                    return p.trys.push([2, 4, , 5]),
                    [4, r];
                case 3:
                    return p.sent(),
                    [3, 5];
                case 4:
                    throw i = p.sent(),
                    e.handleError(i);
                case 5:
                    return t++,
                    [3, 1];
                case 6:
                    if (e.prepareVisitors(),
                    !e.hasListener)
                        return [3, 18];
                    a = e.result.root,
                    p.label = 7;
                case 7:
                    if (a[Rg])
                        return [3, 14];
                    a[Rg] = !0,
                    o = [$g(a)],
                    p.label = 8;
                case 8:
                    if (!(o.length > 0))
                        return [3, 13];
                    if (s = e.visitTick(o),
                    !Zg(s))
                        return [3, 12];
                    p.label = 9;
                case 9:
                    return p.trys.push([9, 11, , 12]),
                    [4, s];
                case 10:
                    return p.sent(),
                    [3, 12];
                case 11:
                    throw c = p.sent(),
                    l = o[o.length - 1].node,
                    e.handleError(c, l);
                case 12:
                    return [3, 8];
                case 13:
                    return [3, 7];
                case 14:
                    if (!e.listeners.OnceExit)
                        return [3, 18];
                    u = function() {
                        var t, n, r, i, o;
                        return dn(this, function(s) {
                            switch (s.label) {
                            case 0:
                                t = f.value,
                                n = t[0],
                                r = t[1],
                                e.result.lastPlugin = n,
                                s.label = 1;
                            case 1:
                                return s.trys.push([1, 6, , 7]),
                                a.type === `document` ? (i = a.nodes.map(function(t) {
                                    return r(t, e.helpers)
                                }),
                                [4, Promise.all(i)]) : [3, 3];
                            case 2:
                                return s.sent(),
                                [3, 5];
                            case 3:
                                return [4, r(a, e.helpers)];
                            case 4:
                                s.sent(),
                                s.label = 5;
                            case 5:
                                return [3, 7];
                            case 6:
                                throw o = s.sent(),
                                e.handleError(o);
                            case 7:
                                return [2]
                            }
                        })
                    }
                    ,
                    d = A(e.listeners.OnceExit),
                    p.label = 15;
                case 15:
                    return (f = d()).done ? [3, 18] : [5, fn(u())];
                case 16:
                    p.sent(),
                    p.label = 17;
                case 17:
                    return [3, 15];
                case 18:
                    return e.processed = !0,
                    [2, e.stringify()]
                }
            })
        })()
    }
    ,
    t.runOnRoot = function(e) {
        var t = this;
        this.result.lastPlugin = e;
        try {
            if ((e === void 0 ? `undefined` : k(e)) === `object` && e.Once) {
                if (this.result.root.type === `document`) {
                    var n = this.result.root.nodes.map(function(n) {
                        return e.Once(n, t.helpers)
                    });
                    return Zg(n[0]) ? Promise.all(n) : n
                }
                return e.Once(this.result.root, this.helpers)
            } else if (typeof e == `function`)
                return e(this.result.root, this.result)
        } catch (e) {
            throw this.handleError(e)
        }
    }
    ,
    t.stringify = function() {
        if (this.error)
            throw this.error;
        if (this.stringified)
            return this.result;
        this.stringified = !0,
        this.sync();
        var e = this.result.opts
          , t = Vg;
        e.syntax && (t = e.syntax.stringify),
        e.stringifier && (t = e.stringifier),
        t.stringify && (t = t.stringify);
        var n = new Bg(t,this.result.root,this.result.opts).generate();
        return this.result.css = n[0],
        this.result.map = n[1],
        this.result
    }
    ,
    t.sync = function() {
        if (this.error)
            throw this.error;
        if (this.processed)
            return this.result;
        if (this.processed = !0,
        this.processing)
            throw this.getAsyncError();
        for (var e = A(this.plugins), t; !(t = e()).done; ) {
            var n = t.value;
            if (Zg(this.runOnRoot(n)))
                throw this.getAsyncError()
        }
        if (this.prepareVisitors(),
        this.hasListener) {
            for (var r = this.result.root; !r[Rg]; )
                r[Rg] = !0,
                this.walkSync(r);
            if (this.listeners.OnceExit)
                if (r.type === `document`)
                    for (var i = A(r.nodes), a; !(a = i()).done; ) {
                        var o = a.value;
                        this.visitSync(this.listeners.OnceExit, o)
                    }
                else
                    this.visitSync(this.listeners.OnceExit, r)
        }
        return this.result
    }
    ,
    t.then = function(e, t) {
        return this.async().then(e, t)
    }
    ,
    t.toString = function() {
        return this.css
    }
    ,
    t.visitSync = function(e, t) {
        for (var n = A(e), r; !(r = n()).done; ) {
            var i = r.value
              , a = i[0]
              , o = i[1];
            this.result.lastPlugin = a;
            var s = void 0;
            try {
                s = o(t, this.helpers)
            } catch (e) {
                throw this.handleError(e, t.proxyOf)
            }
            if (t.type !== `root` && t.type !== `document` && !t.parent)
                return !0;
            if (Zg(s))
                throw this.getAsyncError()
        }
    }
    ,
    t.visitTick = function(e) {
        var t = e[e.length - 1]
          , n = t.node
          , r = t.visitors;
        if (n.type !== `root` && n.type !== `document` && !n.parent) {
            e.pop();
            return
        }
        if (r.length > 0 && t.visitorIndex < r.length) {
            var i = r[t.visitorIndex]
              , a = i[0]
              , o = i[1];
            t.visitorIndex += 1,
            t.visitorIndex === r.length && (t.visitors = [],
            t.visitorIndex = 0),
            this.result.lastPlugin = a;
            try {
                return o(n.toProxy(), this.helpers)
            } catch (e) {
                throw this.handleError(e, n)
            }
        }
        if (t.iterator !== 0) {
            for (var s = t.iterator, c; c = n.nodes[n.indexes[s]]; )
                if (n.indexes[s] += 1,
                !c[Rg]) {
                    c[Rg] = !0,
                    e.push($g(c));
                    return
                }
            t.iterator = 0,
            delete n.indexes[s]
        }
        for (var l = t.events; t.eventIndex < l.length; ) {
            var u = l[t.eventIndex];
            if (t.eventIndex += 1,
            u === Xg) {
                n.nodes && n.nodes.length && (n[Rg] = !0,
                t.iterator = n.getIterator());
                return
            } else if (this.listeners[u]) {
                t.visitors = this.listeners[u];
                return
            }
        }
        e.pop()
    }
    ,
    t.walkSync = function(e) {
        var t = this;
        e[Rg] = !0;
        for (var n = A(Qg(e)), r; !(r = n()).done; ) {
            var i = r.value;
            if (i === Xg)
                e.nodes && e.each(function(e) {
                    e[Rg] || t.walkSync(e)
                });
            else {
                var a = this.listeners[i];
                if (a && this.visitSync(a, e.toProxy()))
                    return
            }
        }
    }
    ,
    t.warnings = function() {
        return this.sync().warnings()
    }
    ,
    E(e, [{
        key: `content`,
        get: function() {
            return this.stringify().content
        }
    }, {
        key: `css`,
        get: function() {
            return this.stringify().css
        }
    }, {
        key: `map`,
        get: function() {
            return this.stringify().map
        }
    }, {
        key: `messages`,
        get: function() {
            return this.sync().messages
        }
    }, {
        key: `opts`,
        get: function() {
            return this.result.opts
        }
    }, {
        key: `processor`,
        get: function() {
            return this.result.processor
        }
    }, {
        key: `root`,
        get: function() {
            return this.sync().root
        }
    }, {
        key: Symbol.toStringTag,
        get: function() {
            return `LazyResult`
        }
    }]),
    e
}
)();
n_.registerPostcss = function(e) {
    t_ = e
}
;
var r_ = n_;
n_.default = n_,
Kg.registerLazyResult(n_),
Ug.registerLazyResult(n_);
var i_ = mh
  , a_ = xm
  , o_ = Lg
  , s_ = zh
  , c_ = (function() {
    function e(e, t, n) {
        t = t.toString(),
        this.stringified = !1,
        this._processor = e,
        this._css = t,
        this._opts = n,
        this._map = void 0;
        var r, i = a_;
        this.result = new s_(this._processor,r,this._opts),
        this.result.css = t;
        var a = this;
        Object.defineProperty(this.result, "root", {
            get: function() {
                return a.root
            }
        });
        var o = new i_(i,r,this._opts,t);
        if (o.isMap()) {
            var s = o.generate()
              , c = s[0]
              , l = s[1];
            c && (this.result.css = c),
            l && (this.result.map = l)
        } else
            o.clearAnnotation(),
            this.result.css = o.css
    }
    var t = e.prototype;
    return t.async = function() {
        return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
    }
    ,
    t.catch = function(e) {
        return this.async().catch(e)
    }
    ,
    t.finally = function(e) {
        return this.async().then(e, e)
    }
    ,
    t.sync = function() {
        if (this.error)
            throw this.error;
        return this.result
    }
    ,
    t.then = function(e, t) {
        return this.async().then(e, t)
    }
    ,
    t.toString = function() {
        return this._css
    }
    ,
    t.warnings = function() {
        return []
    }
    ,
    E(e, [{
        key: `content`,
        get: function() {
            return this.result.css
        }
    }, {
        key: `css`,
        get: function() {
            return this.result.css
        }
    }, {
        key: `map`,
        get: function() {
            return this.result.map
        }
    }, {
        key: `messages`,
        get: function() {
            return []
        }
    }, {
        key: `opts`,
        get: function() {
            return this.result.opts
        }
    }, {
        key: `processor`,
        get: function() {
            return this.result.processor
        }
    }, {
        key: `root`,
        get: function() {
            if (this._root)
                return this._root;
            var e, t = o_;
            try {
                e = t(this._css, this._opts)
            } catch (e) {
                this.error = e
            }
            if (this.error)
                throw this.error;
            return this._root = e,
            e
        }
    }, {
        key: Symbol.toStringTag,
        get: function() {
            return `NoWorkResult`
        }
    }]),
    e
}
)()
  , l_ = c_;
c_.default = c_;
var u_ = l_
  , d_ = r_
  , f_ = Ph
  , p_ = _g
  , m_ = (function() {
    function e(e) {
        e === void 0 && (e = []),
        this.version = `8.4.38`,
        this.plugins = this.normalize(e)
    }
    var t = e.prototype;
    return t.normalize = function(e) {
        for (var t = [], n = A(e), r; !(r = n()).done; ) {
            var i = r.value;
            if (i.postcss === !0 ? i = i() : i.postcss && (i = i.postcss),
            (i === void 0 ? `undefined` : k(i)) === `object` && Array.isArray(i.plugins))
                t = t.concat(i.plugins);
            else if ((i === void 0 ? `undefined` : k(i)) === `object` && i.postcssPlugin)
                t.push(i);
            else if (typeof i == `function`)
                t.push(i);
            else if (!((i === void 0 ? `undefined` : k(i)) === `object` && (i.parse || i.stringify)))
                throw Error(i + ` is not a PostCSS plugin`)
        }
        return t
    }
    ,
    t.process = function(e, t) {
        return t === void 0 && (t = {}),
        !this.plugins.length && !t.parser && !t.stringifier && !t.syntax ? new u_(this,e,t) : new d_(this,e,t)
    }
    ,
    t.use = function(e) {
        return this.plugins = this.plugins.concat(this.normalize([e])),
        this
    }
    ,
    e
}
)()
  , h_ = m_;
m_.default = m_,
p_.registerProcessor(m_),
f_.registerProcessor(m_);
var g_ = jm
  , __ = Hm
  , v_ = gh
  , y_ = fg
  , b_ = rh
  , x_ = _g
  , S_ = Cg;
function C_(e, t) {
    if (Array.isArray(e))
        return e.map(function(e) {
            return C_(e)
        });
    var n = e.inputs
      , r = on(e, [`inputs`]);
    if (n) {
        t = [];
        for (var i = A(n), a; !(a = i()).done; ) {
            var o = a.value
              , s = D({}, o, {
                __proto__: b_.prototype
            });
            s.map &&= D({}, s.map, {
                __proto__: __.prototype
            }),
            t.push(s)
        }
    }
    if (r.nodes &&= e.nodes.map(function(e) {
        return C_(e, t)
    }),
    r.source) {
        var c = r.source
          , l = c.inputId;
        r.source = on(c, [`inputId`]),
        l != null && (r.source.input = t[l])
    }
    if (r.type === `root`)
        return new x_(r);
    if (r.type === `decl`)
        return new g_(r);
    if (r.type === `rule`)
        return new S_(r);
    if (r.type === `comment`)
        return new v_(r);
    if (r.type === `atrule`)
        return new y_(r);
    throw Error(`Unknown node type: ` + e.type)
}
var w_ = C_;
C_.default = C_;
var T_ = pm
  , E_ = jm
  , D_ = r_
  , O_ = kh
  , k_ = h_
  , A_ = xm
  , j_ = w_
  , M_ = Ph
  , N_ = Ih
  , P_ = gh
  , F_ = fg
  , I_ = zh
  , L_ = rh
  , R_ = Lg
  , z_ = yg
  , B_ = Cg
  , V_ = _g
  , H_ = km;
function H() {
    var e = [...arguments];
    return e.length === 1 && Array.isArray(e[0]) && (e = e[0]),
    new k_(e)
}
H.plugin = function(e, t) {
    var n = !1;
    function r() {
        var r = [...arguments];
        console && console.warn && !n && (n = !0,
        {}.LANG && {}.LANG.startsWith(`cn`));
        var i = t.apply(void 0, [].concat(r));
        return i.postcssPlugin = e,
        i.postcssVersion = new k_().version,
        i
    }
    var i;
    return Object.defineProperty(r, "postcss", {
        get: function() {
            return i ||= r(),
            i
        }
    }),
    r.process = function(e, t, n) {
        return H([r(n)]).process(e, t)
    }
    ,
    r
}
,
H.stringify = A_,
H.parse = R_,
H.fromJSON = j_,
H.list = z_,
H.comment = function(e) {
    return new P_(e)
}
,
H.atRule = function(e) {
    return new F_(e)
}
,
H.decl = function(e) {
    return new E_(e)
}
,
H.rule = function(e) {
    return new B_(e)
}
,
H.root = function(e) {
    return new V_(e)
}
,
H.document = function(e) {
    return new M_(e)
}
,
H.CssSyntaxError = T_,
H.Declaration = E_,
H.Container = O_,
H.Processor = k_,
H.Document = M_,
H.Comment = P_,
H.Warning = N_,
H.AtRule = F_,
H.Result = I_,
H.Input = L_,
H.Rule = B_,
H.Root = V_,
H.Node = H_,
D_.registerPostcss(H);
var U_ = H;
H.default = H;
var W_ = im(U_);
W_.stringify,
W_.fromJSON,
W_.plugin,
W_.parse,
W_.list,
W_.document,
W_.comment,
W_.atRule,
W_.rule,
W_.decl,
W_.root,
W_.CssSyntaxError,
W_.Declaration,
W_.Container,
W_.Processor,
W_.Document,
W_.Comment,
W_.Warning,
W_.AtRule,
W_.Result,
W_.Input,
W_.Rule,
W_.Root,
W_.Node;
var G_ = Object.defineProperty
  , K_ = function(e, t, n) {
    return t in e ? G_(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
    }) : e[t] = n
}
  , q_ = function(e, t, n) {
    return K_(e, (t === void 0 ? `undefined` : k(t)) === `symbol` ? t : t + ``, n)
};
function J_(e, t, n) {
    try {
        if (!(t in e))
            return function() {}
            ;
        var r = e[t]
          , i = n(r);
        return typeof i == `function` && (i.prototype = i.prototype || {},
        Object.defineProperties(i, {
            __rrweb_original__: {
                enumerable: !1,
                value: r
            }
        })),
        e[t] = i,
        function() {
            e[t] = r
        }
    } catch {
        return function() {}
    }
}
var Y_ = (function() {
    function e(e) {
        q_(this, `fileName`),
        q_(this, `functionName`),
        q_(this, `lineNumber`),
        q_(this, `columnNumber`),
        this.fileName = e.fileName || ``,
        this.functionName = e.functionName || ``,
        this.lineNumber = e.lineNumber,
        this.columnNumber = e.columnNumber
    }
    var t = e.prototype;
    return t.toString = function() {
        var e = this.lineNumber || ``
          , t = this.columnNumber || ``;
        return this.functionName ? this.functionName + ` (` + this.fileName + `:` + e + `:` + t + `)` : this.fileName + `:` + e + `:` + t
    }
    ,
    e
}
)()
  , X_ = /(^|@)\S+:\d+/
  , Z_ = /^\s*at .*(\S+:\d+|\(native\))/m
  , Q_ = /^(eval@)?(\[native code])?$/
  , $_ = {
    parse: function(e) {
        return e ? e.stacktrace !== void 0 || e[`opera#sourceloc`] !== void 0 ? this.parseOpera(e) : e.stack && e.stack.match(Z_) ? this.parseV8OrIE(e) : e.stack ? this.parseFFOrSafari(e) : [] : []
    },
    extractLocation: function(e) {
        if (e.indexOf(`:`) === -1)
            return [e];
        var t = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(e.replace(/[()]/g, ``));
        if (!t)
            throw Error(`Cannot parse given url: ` + e);
        return [t[1], t[2] || void 0, t[3] || void 0]
    },
    parseV8OrIE: function(e) {
        return e.stack.split(`
`).filter(function(e) {
            return !!e.match(Z_)
        }, this).map(function(e) {
            e.indexOf(`(eval `) > -1 && (e = e.replace(/eval code/g, `eval`).replace(/(\(eval at [^()]*)|(\),.*$)/g, ``));
            var t = e.replace(/^\s+/, ``).replace(/\(eval code/g, `(`)
              , n = t.match(/ (\((.+):(\d+):(\d+)\)$)/);
            t = n ? t.replace(n[0], ``) : t;
            var r = t.split(/\s+/).slice(1)
              , i = this.extractLocation(n ? n[1] : r.pop());
            return new Y_({
                functionName: r.join(` `) || void 0,
                fileName: [`eval`, `<anonymous>`].indexOf(i[0]) > -1 ? void 0 : i[0],
                lineNumber: i[1],
                columnNumber: i[2]
            })
        }, this)
    },
    parseFFOrSafari: function(e) {
        return e.stack.split(`
`).filter(function(e) {
            return !e.match(Q_)
        }, this).map(function(e) {
            if (e.indexOf(` > eval`) > -1 && (e = e.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, `:$1`)),
            e.indexOf(`@`) === -1 && e.indexOf(`:`) === -1)
                return new Y_({
                    functionName: e
                });
            var t = /((.*".+"[^@]*)?[^@]*)(?:@)/
              , n = e.match(t)
              , r = n && n[1] ? n[1] : void 0
              , i = this.extractLocation(e.replace(t, ``));
            return new Y_({
                functionName: r,
                fileName: i[0],
                lineNumber: i[1],
                columnNumber: i[2]
            })
        }, this)
    },
    parseOpera: function(e) {
        return !e.stacktrace || e.message.indexOf(`
`) > -1 && e.message.split(`
`).length > e.stacktrace.split(`
`).length ? this.parseOpera9(e) : e.stack ? this.parseOpera11(e) : this.parseOpera10(e)
    },
    parseOpera9: function(e) {
        for (var t = /Line (\d+).*script (?:in )?(\S+)/i, n = e.message.split(`
`), r = [], i = 2, a = n.length; i < a; i += 2) {
            var o = t.exec(n[i]);
            o && r.push(new Y_({
                fileName: o[2],
                lineNumber: parseFloat(o[1])
            }))
        }
        return r
    },
    parseOpera10: function(e) {
        for (var t = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i, n = e.stacktrace.split(`
`), r = [], i = 0, a = n.length; i < a; i += 2) {
            var o = t.exec(n[i]);
            o && r.push(new Y_({
                functionName: o[3] || void 0,
                fileName: o[2],
                lineNumber: parseFloat(o[1])
            }))
        }
        return r
    },
    parseOpera11: function(e) {
        return e.stack.split(`
`).filter(function(e) {
            return !!e.match(X_) && !e.match(/^Error created at/)
        }, this).map(function(e) {
            var t = e.split(`@`)
              , n = this.extractLocation(t.pop());
            return new Y_({
                functionName: (t.shift() || ``).replace(/<anonymous function(: (\w+))?>/, `$2`).replace(/\([^)]*\)/g, ``) || void 0,
                fileName: n[0],
                lineNumber: n[1],
                columnNumber: n[2]
            })
        }, this)
    }
};
function ev(e) {
    if (!e || !e.outerHTML)
        return ``;
    for (var t = ``; e.parentElement; ) {
        var n = e.localName;
        if (!n)
            break;
        n = n.toLowerCase();
        var r = e.parentElement
          , i = [];
        if (r.children && r.children.length > 0)
            for (var a = 0; a < r.children.length; a++) {
                var o = r.children[a];
                o.localName && o.localName.toLowerCase && o.localName.toLowerCase() === n && i.push(o)
            }
        i.length > 1 && (n += `:eq(` + i.indexOf(e) + `)`),
        t = n + (t ? `>` + t : ``),
        e = r
    }
    return t
}
function tv(e) {
    return Object.prototype.toString.call(e) === `[object Object]`
}
function nv(e, t) {
    if (t === 0)
        return !0;
    for (var n = A(Object.keys(e)), r; !(r = n()).done; ) {
        var i = r.value;
        if (tv(e[i]) && nv(e[i], t - 1))
            return !0
    }
    return !1
}
function rv(e, t) {
    var n = {
        numOfKeysLimit: 50,
        depthOfLimit: 4
    };
    Object.assign(n, t);
    var r = []
      , i = [];
    return JSON.stringify(e, function(e, t) {
        if (r.length > 0) {
            var n = r.indexOf(this);
            ~n ? r.splice(n + 1) : r.push(this),
            ~n ? i.splice(n, 1 / 0, e) : i.push(e),
            ~r.indexOf(t) && (t = r[0] === t ? `[Circular ~]` : `[Circular ~.` + i.slice(0, r.indexOf(t)).join(`.`) + `]`)
        } else
            r.push(t);
        if (t === null)
            return t;
        if (t === void 0)
            return `undefined`;
        if (a(t))
            return o(t);
        if ((t === void 0 ? `undefined` : k(t)) === `bigint`)
            return t.toString() + `n`;
        if (O(t, Event)) {
            var s = {};
            for (var c in t) {
                var l = t[c];
                Array.isArray(l) ? s[c] = ev(l.length ? l[0] : null) : s[c] = l
            }
            return s
        } else if (O(t, Node))
            return O(t, HTMLElement) ? t ? t.outerHTML : `` : t.nodeName;
        else if (O(t, Error))
            return t.stack ? t.stack + `
End of stack for Error object` : t.name + `: ` + t.message;
        return t
    });
    function a(e) {
        return !!(tv(e) && Object.keys(e).length > n.numOfKeysLimit || typeof e == `function` || tv(e) && nv(e, n.depthOfLimit))
    }
    function o(e) {
        var t = e.toString();
        return n.stringLengthLimit && t.length > n.stringLengthLimit && (t = `` + t.slice(0, n.stringLengthLimit) + `...`),
        t
    }
}
var iv = {
    level: [`assert`, `clear`, `count`, `countReset`, `debug`, `dir`, `dirxml`, `error`, `group`, `groupCollapsed`, `groupEnd`, `info`, `log`, `table`, `time`, `timeEnd`, `timeLog`, `trace`, `warn`],
    lengthThreshold: 1e3,
    logger: `console`
};
function av(e, t, n) {
    var r = n ? Object.assign({}, iv, n) : iv
      , i = r.logger;
    if (!i)
        return function() {}
        ;
    var a = typeof i == `string` ? t[i] : i
      , o = 0
      , s = !1
      , c = [];
    if (r.level.includes(`error`)) {
        var l = function(t) {
            var n = t.message
              , i = t.error;
            e({
                level: `error`,
                trace: $_.parse(i).map(function(e) {
                    return e.toString()
                }),
                payload: [rv(n, r.stringifyOptions)]
            })
        };
        t.addEventListener(`error`, l),
        c.push(function() {
            t.removeEventListener(`error`, l)
        });
        var u = function(t) {
            var n, i;
            O(t.reason, Error) ? (n = t.reason,
            i = [rv(`Uncaught (in promise) ` + n.name + `: ` + n.message, r.stringifyOptions)]) : (n = Error(),
            i = [rv(`Uncaught (in promise)`, r.stringifyOptions), rv(t.reason, r.stringifyOptions)]),
            e({
                level: `error`,
                trace: $_.parse(n).map(function(e) {
                    return e.toString()
                }),
                payload: i
            })
        };
        t.addEventListener(`unhandledrejection`, u),
        c.push(function() {
            t.removeEventListener(`unhandledrejection`, u)
        })
    }
    for (var d = A(r.level), f; !(f = d()).done; ) {
        var p = f.value;
        c.push(m(a, p))
    }
    return function() {
        c.forEach(function(e) {
            return e()
        })
    }
    ;
    function m(t, n) {
        var i = this;
        return t[n] ? J_(t, n, function(t) {
            var a = i;
            return function() {
                var i = [...arguments];
                if (t.apply(a, i),
                !(n === `assert` && i[0]) && !s) {
                    s = !0;
                    try {
                        var c = $_.parse(Error()).map(function(e) {
                            return e.toString()
                        }).splice(1)
                          , l = (n === `assert` ? i.slice(1) : i).map(function(e) {
                            return rv(e, r.stringifyOptions)
                        });
                        o++,
                        o < r.lengthThreshold ? e({
                            level: n,
                            trace: c,
                            payload: l
                        }) : o === r.lengthThreshold && e({
                            level: `warn`,
                            trace: [],
                            payload: [rv(`The number of log records reached the threshold.`)]
                        })
                    } catch (e) {
                        t.apply(void 0, [`rrweb logger error:`, e].concat(i))
                    } finally {
                        s = !1
                    }
                }
            }
        }) : function() {}
    }
}
var ov = `rrweb/console@1`, sv = function(e) {
    return {
        name: ov,
        observer: av,
        options: e
    }
}, cv = T.setImmediate, lv, uv, dv, fv = Object.prototype.toString, pv = cv === void 0 ? setTimeout : function(e) {
    return cv(e)
}
;
try {
    Object.defineProperty({}, "x", {}),
    lv = function(e, t, n, r) {
        return Object.defineProperty(e, t, {
            value: n,
            writable: !0,
            configurable: r !== !1
        })
    }
} catch {
    lv = function(e, t, n) {
        return e[t] = n,
        e
    }
}
dv = (function() {
    var e, t, n;
    function r(e, t) {
        this.fn = e,
        this.self = t,
        this.next = void 0
    }
    return {
        add: function(i, a) {
            n = new r(i,a),
            t ? t.next = n : e = n,
            t = n,
            n = void 0
        },
        drain: function() {
            var n = e;
            for (e = t = uv = void 0; n; )
                n.fn.call(n.self),
                n = n.next
        }
    }
}
)();
function mv(e, t) {
    dv.add(e, t),
    uv ||= pv(dv.drain)
}
function hv(e) {
    var t, n = typeof e;
    return e !== null && (n === `object` || n === `function`) && (t = e.then),
    typeof t == `function` ? t : !1
}
function gv() {
    for (var e = 0; e < this.chain.length; e++)
        _v(this, this.state === 1 ? this.chain[e].success : this.chain[e].failure, this.chain[e]);
    this.chain.length = 0
}
function _v(e, t, n) {
    var r, i;
    try {
        t === !1 ? n.reject(e.msg) : (r = t === !0 ? e.msg : t.call(void 0, e.msg),
        r === n.promise ? n.reject(TypeError(`Promise-chain cycle`)) : (i = hv(r)) ? i.call(r, n.resolve, n.reject) : n.resolve(r))
    } catch (e) {
        n.reject(e)
    }
}
function vv(e) {
    var t, n = this;
    if (!n.triggered) {
        n.triggered = !0,
        n.def && (n = n.def);
        try {
            (t = hv(e)) ? mv(function() {
                var r = new xv(n);
                try {
                    t.call(e, function() {
                        vv.apply(r, arguments)
                    }, function() {
                        yv.apply(r, arguments)
                    })
                } catch (e) {
                    yv.call(r, e)
                }
            }) : (n.msg = e,
            n.state = 1,
            n.chain.length > 0 && mv(gv, n))
        } catch (e) {
            yv.call(new xv(n), e)
        }
    }
}
function yv(e) {
    var t = this;
    t.triggered || (t.triggered = !0,
    t.def && (t = t.def),
    t.msg = e,
    t.state = 2,
    t.chain.length > 0 && mv(gv, t))
}
function bv(e, t, n, r) {
    for (var i = 0; i < t.length; i++)
        (function(i) {
            e.resolve(t[i]).then(function(e) {
                n(i, e)
            }, r)
        }
        )(i)
}
function xv(e) {
    this.def = e,
    this.triggered = !1
}
function Sv(e) {
    this.promise = e,
    this.state = 0,
    this.triggered = !1,
    this.chain = [],
    this.msg = void 0
}
function Cv(e) {
    if (typeof e != `function`)
        throw TypeError(`Not a function`);
    if (this.__NPO__ !== 0)
        throw TypeError(`Not a promise`);
    this.__NPO__ = 1;
    var t = new Sv(this);
    this.then = function(e, n) {
        var r = {
            success: typeof e == `function` ? e : !0,
            failure: typeof n == `function` ? n : !1
        };
        return r.promise = new this.constructor(function(e, t) {
            if (typeof e != `function` || typeof t != `function`)
                throw TypeError(`Not a function`);
            r.resolve = e,
            r.reject = t
        }
        ),
        t.chain.push(r),
        t.state !== 0 && mv(gv, t),
        r.promise
    }
    ,
    this.catch = function(e) {
        return this.then(void 0, e)
    }
    ;
    try {
        e.call(void 0, function(e) {
            vv.call(t, e)
        }, function(e) {
            yv.call(t, e)
        })
    } catch (e) {
        yv.call(t, e)
    }
}
var wv = lv({}, `constructor`, Cv, !1);
Cv.prototype = wv,
lv(wv, `__NPO__`, 0, !1),
lv(Cv, `resolve`, function(e) {
    var t = this;
    return e && typeof e == `object` && e.__NPO__ === 1 ? e : new t(function(t, n) {
        if (typeof t != `function` || typeof n != `function`)
            throw TypeError(`Not a function`);
        t(e)
    }
    )
}),
lv(Cv, `reject`, function(e) {
    return new this(function(t, n) {
        if (typeof t != `function` || typeof n != `function`)
            throw TypeError(`Not a function`);
        n(e)
    }
    )
}),
lv(Cv, `all`, function(e) {
    var t = this;
    return fv.call(e) === `[object Array]` ? e.length === 0 ? t.resolve([]) : new t(function(n, r) {
        if (typeof n != `function` || typeof r != `function`)
            throw TypeError(`Not a function`);
        var i = e.length
          , a = Array(i)
          , o = 0;
        bv(t, e, function(e, t) {
            a[e] = t,
            ++o === i && n(a)
        }, r)
    }
    ) : t.reject(TypeError(`Not an array`))
}),
lv(Cv, `race`, function(e) {
    var t = this;
    return fv.call(e) === `[object Array]` ? new t(function(n, r) {
        if (typeof n != `function` || typeof r != `function`)
            throw TypeError(`Not a function`);
        bv(t, e, function(e, t) {
            n(t)
        }, r)
    }
    ) : t.reject(TypeError(`Not an array`))
});
var U = typeof Promise < `u` && Promise.toString().indexOf(`[native code]`) !== -1 ? Promise : Cv
  , Tv = 1440 * 60 * 1e3
  , Ev = 8 * 1e3
  , Dv = Array.prototype
  , Ov = Function.prototype
  , kv = Object.prototype
  , Av = Dv.slice
  , jv = kv.toString
  , Mv = kv.hasOwnProperty
  , Nv = T.console
  , Pv = T.navigator
  , W = T.document
  , Fv = T.opera
  , Iv = T.screen
  , Lv = Pv.userAgent
  , Rv = Ov.bind
  , zv = Dv.forEach
  , Bv = Dv.indexOf
  , Vv = Dv.map
  , Hv = Array.isArray
  , Uv = {}
  , G = {
    trim: function(e) {
        return e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, ``)
    }
}
  , K = {
    log: function() {
        if (Kt.DEBUG && !G.isUndefined(Nv) && Nv)
            try {
                Nv.log.apply(Nv, arguments)
            } catch {
                G.each(arguments, function(e) {
                    Nv.log(e)
                })
            }
    },
    warn: function() {
        if (Kt.DEBUG && !G.isUndefined(Nv) && Nv) {
            var e = [`Mixpanel warning:`].concat(G.toArray(arguments));
            try {
                Nv.warn.apply(Nv, e)
            } catch {
                G.each(e, function(e) {
                    Nv.warn(e)
                })
            }
        }
    },
    error: function() {
        if (Kt.DEBUG && !G.isUndefined(Nv) && Nv) {
            var e = [`Mixpanel error:`].concat(G.toArray(arguments));
            try {
                Nv.error.apply(Nv, e)
            } catch {
                G.each(e, function(e) {
                    Nv.error(e)
                })
            }
        }
    },
    critical: function() {
        if (!G.isUndefined(Nv) && Nv) {
            var e = [`Mixpanel error:`].concat(G.toArray(arguments));
            try {
                Nv.error.apply(Nv, e)
            } catch {
                G.each(e, function(e) {
                    Nv.error(e)
                })
            }
        }
    }
}
  , Wv = function(e, t) {
    return function() {
        return arguments[0] = `[` + t + `] ` + arguments[0],
        e.apply(K, arguments)
    }
}
  , Gv = function(e) {
    return {
        log: Wv(K.log, e),
        error: Wv(K.error, e),
        critical: Wv(K.critical, e)
    }
}
  , Kv = function(e) {
    return function() {
        try {
            return e.apply(this, arguments)
        } catch (e) {
            K.critical(`Implementation error. Please turn on debug and contact support@mixpanel.com.`),
            Kt.DEBUG && K.critical(e)
        }
    }
}
  , qv = function(e) {
    var t = e.prototype;
    for (var n in t)
        typeof t[n] == `function` && (t[n] = Kv(t[n]))
};
G.bind = function(e, t) {
    var n, r;
    if (Rv && e.bind === Rv)
        return Rv.apply(e, Av.call(arguments, 1));
    if (!G.isFunction(e))
        throw TypeError();
    return n = Av.call(arguments, 2),
    r = function() {
        if (!(this instanceof r))
            return e.apply(t, n.concat(Av.call(arguments)));
        var i = {};
        i.prototype = e.prototype;
        var a = new i;
        i.prototype = null;
        var o = e.apply(a, n.concat(Av.call(arguments)));
        return Object(o) === o ? o : a
    }
    ,
    r
}
,
G.each = function(e, t, n) {
    if (e != null) {
        if (zv && e.forEach === zv)
            e.forEach(t, n);
        else if (e.length === +e.length) {
            for (var r = 0, i = e.length; r < i; r++)
                if (r in e && t.call(n, e[r], r, e) === Uv)
                    return
        } else
            for (var a in e)
                if (Mv.call(e, a) && t.call(n, e[a], a, e) === Uv)
                    return
    }
}
,
G.extend = function(e) {
    return G.each(Av.call(arguments, 1), function(t) {
        for (var n in t)
            t[n] !== void 0 && (e[n] = t[n])
    }),
    e
}
,
G.isArray = Hv || function(e) {
    return jv.call(e) === `[object Array]`
}
,
G.isFunction = function(e) {
    return typeof e == `function`
}
,
G.isArguments = function(e) {
    return !!(e && Mv.call(e, `callee`))
}
,
G.toArray = function(e) {
    return e ? e.toArray ? e.toArray() : G.isArray(e) || G.isArguments(e) ? Av.call(e) : G.values(e) : []
}
,
G.map = function(e, t, n) {
    if (Vv && e.map === Vv)
        return e.map(t, n);
    var r = [];
    return G.each(e, function(e) {
        r.push(t.call(n, e))
    }),
    r
}
,
G.keys = function(e) {
    var t = [];
    return e === null || G.each(e, function(e, n) {
        t[t.length] = n
    }),
    t
}
,
G.values = function(e) {
    var t = [];
    return e === null || G.each(e, function(e) {
        t[t.length] = e
    }),
    t
}
,
G.include = function(e, t) {
    var n = !1;
    return e === null ? n : Bv && e.indexOf === Bv ? e.indexOf(t) != -1 : (G.each(e, function(e) {
        if (n ||= e === t)
            return Uv
    }),
    n)
}
,
G.includes = function(e, t) {
    return e.indexOf(t) !== -1
}
,
G.inherit = function(e, t) {
    return e.prototype = new t,
    e.prototype.constructor = e,
    e.superclass = t.prototype,
    e
}
,
G.isObject = function(e) {
    return e === Object(e) && !G.isArray(e)
}
,
G.isEmptyObject = function(e) {
    if (G.isObject(e)) {
        for (var t in e)
            if (Mv.call(e, t))
                return !1;
        return !0
    }
    return !1
}
,
G.isUndefined = function(e) {
    return e === void 0
}
,
G.isString = function(e) {
    return jv.call(e) == `[object String]`
}
,
G.isDate = function(e) {
    return jv.call(e) == `[object Date]`
}
,
G.isNumber = function(e) {
    return jv.call(e) == `[object Number]`
}
,
G.isElement = function(e) {
    return !!(e && e.nodeType === 1)
}
,
G.encodeDates = function(e) {
    return G.each(e, function(t, n) {
        G.isDate(t) ? e[n] = G.formatDate(t) : G.isObject(t) && (e[n] = G.encodeDates(t))
    }),
    e
}
,
G.timestamp = function() {
    return Date.now = Date.now || function() {
        return +new Date
    }
    ,
    Date.now()
}
,
G.formatDate = function(e) {
    function t(e) {
        return e < 10 ? `0` + e : e
    }
    return e.getUTCFullYear() + `-` + t(e.getUTCMonth() + 1) + `-` + t(e.getUTCDate()) + `T` + t(e.getUTCHours()) + `:` + t(e.getUTCMinutes()) + `:` + t(e.getUTCSeconds())
}
,
G.strip_empty_properties = function(e) {
    var t = {};
    return G.each(e, function(e, n) {
        G.isString(e) && e.length > 0 && (t[n] = e)
    }),
    t
}
,
G.truncate = function(e, t) {
    var n;
    return typeof e == `string` ? n = e.slice(0, t) : G.isArray(e) ? (n = [],
    G.each(e, function(e) {
        n.push(G.truncate(e, t))
    })) : G.isObject(e) ? (n = {},
    G.each(e, function(e, r) {
        n[r] = G.truncate(e, t)
    })) : n = e,
    n
}
,
G.JSONEncode = (function() {
    return function(e) {
        var t = e
          , n = function(e) {
            var t = /[\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g
              , n = {
                "\b": `\\b`,
                "	": `\\t`,
                "\n": `\\n`,
                "\f": `\\f`,
                "\r": `\\r`,
                '"': `\\"`,
                "\\": `\\\\`
            };
            return t.lastIndex = 0,
            t.test(e) ? `"` + e.replace(t, function(e) {
                var t = n[e];
                return typeof t == `string` ? t : `\\u` + (`0000` + e.charCodeAt(0).toString(16)).slice(-4)
            }) + `"` : `"` + e + `"`
        }
          , r = function(e, t) {
            var i = ``
              , a = `    `
              , o = 0
              , s = ``
              , c = ``
              , l = 0
              , u = i
              , d = []
              , f = t[e];
            switch (f && typeof f == `object` && typeof f.toJSON == `function` && (f = f.toJSON(e)),
            typeof f) {
            case `string`:
                return n(f);
            case `number`:
                return isFinite(f) ? String(f) : `null`;
            case `boolean`:
            case `null`:
                return String(f);
            case `object`:
                if (!f)
                    return `null`;
                if (i += a,
                d = [],
                jv.apply(f) === `[object Array]`) {
                    for (l = f.length,
                    o = 0; o < l; o += 1)
                        d[o] = r(o, f) || `null`;
                    return c = d.length === 0 ? `[]` : i ? `[
` + i + d.join(`,
` + i) + `
` + u + `]` : `[` + d.join(`,`) + `]`,
                    i = u,
                    c
                }
                for (s in f)
                    Mv.call(f, s) && (c = r(s, f),
                    c && d.push(n(s) + (i ? `: ` : `:`) + c));
                return c = d.length === 0 ? `{}` : i ? `{` + d.join(`,`) + u + `}` : `{` + d.join(`,`) + `}`,
                i = u,
                c
            }
        };
        return r(``, {
            "": t
        })
    }
}
)(),
G.JSONDecode = (function() {
    var e, t, n = {
        '"': `"`,
        "\\": `\\`,
        "/": `/`,
        b: `\b`,
        f: `\f`,
        n: `
`,
        r: `\r`,
        t: `	`
    }, r, i = function(t) {
        var n = SyntaxError(t);
        throw n.at = e,
        n.text = r,
        n
    }, a = function(n) {
        return n && n !== t && i(`Expected '` + n + `' instead of '` + t + `'`),
        t = r.charAt(e),
        e += 1,
        t
    }, o = function() {
        var e, n = ``;
        for (t === `-` && (n = `-`,
        a(`-`)); t >= `0` && t <= `9`; )
            n += t,
            a();
        if (t === `.`)
            for (n += `.`; a() && t >= `0` && t <= `9`; )
                n += t;
        if (t === `e` || t === `E`)
            for (n += t,
            a(),
            (t === `-` || t === `+`) && (n += t,
            a()); t >= `0` && t <= `9`; )
                n += t,
                a();
        if (e = +n,
        !isFinite(e))
            i(`Bad number`);
        else
            return e
    }, s = function() {
        var e, r, o = ``, s;
        if (t === `"`)
            for (; a(); ) {
                if (t === `"`)
                    return a(),
                    o;
                if (t === `\\`)
                    if (a(),
                    t === `u`) {
                        for (s = 0,
                        r = 0; r < 4 && (e = parseInt(a(), 16),
                        isFinite(e)); r += 1)
                            s = s * 16 + e;
                        o += String.fromCharCode(s)
                    } else if (typeof n[t] == `string`)
                        o += n[t];
                    else
                        break;
                else
                    o += t
            }
        i(`Bad string`)
    }, c = function() {
        for (; t && t <= ` `; )
            a()
    }, l = function() {
        switch (t) {
        case `t`:
            return a(`t`),
            a(`r`),
            a(`u`),
            a(`e`),
            !0;
        case `f`:
            return a(`f`),
            a(`a`),
            a(`l`),
            a(`s`),
            a(`e`),
            !1;
        case `n`:
            return a(`n`),
            a(`u`),
            a(`l`),
            a(`l`),
            null
        }
        i(`Unexpected "` + t + `"`)
    }, u, d = function() {
        var e = [];
        if (t === `[`) {
            if (a(`[`),
            c(),
            t === `]`)
                return a(`]`),
                e;
            for (; t; ) {
                if (e.push(u()),
                c(),
                t === `]`)
                    return a(`]`),
                    e;
                a(`,`),
                c()
            }
        }
        i(`Bad array`)
    }, f = function() {
        var e, n = {};
        if (t === `{`) {
            if (a(`{`),
            c(),
            t === `}`)
                return a(`}`),
                n;
            for (; t; ) {
                if (e = s(),
                c(),
                a(`:`),
                Object.hasOwnProperty.call(n, e) && i(`Duplicate key "` + e + `"`),
                n[e] = u(),
                c(),
                t === `}`)
                    return a(`}`),
                    n;
                a(`,`),
                c()
            }
        }
        i(`Bad object`)
    };
    return u = function() {
        switch (c(),
        t) {
        case `{`:
            return f();
        case `[`:
            return d();
        case `"`:
            return s();
        case `-`:
            return o();
        default:
            return t >= `0` && t <= `9` ? o() : l()
        }
    }
    ,
    function(n) {
        var a;
        return r = n,
        e = 0,
        t = ` `,
        a = u(),
        c(),
        t && i(`Syntax error`),
        a
    }
}
)(),
G.base64Encode = function(e) {
    var t = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=`, n, r, i, a, o, s, c, l, u = 0, d = 0, f = ``, p = [];
    if (!e)
        return e;
    e = G.utf8Encode(e);
    do
        n = e.charCodeAt(u++),
        r = e.charCodeAt(u++),
        i = e.charCodeAt(u++),
        l = n << 16 | r << 8 | i,
        a = l >> 18 & 63,
        o = l >> 12 & 63,
        s = l >> 6 & 63,
        c = l & 63,
        p[d++] = t.charAt(a) + t.charAt(o) + t.charAt(s) + t.charAt(c);
    while (u < e.length);
    switch (f = p.join(``),
    e.length % 3) {
    case 1:
        f = f.slice(0, -2) + `==`;
        break;
    case 2:
        f = f.slice(0, -1) + `=`;
        break
    }
    return f
}
,
G.utf8Encode = function(e) {
    e = (e + ``).replace(/\r\n/g, `
`).replace(/\r/g, `
`);
    var t = ``, n, r, i = 0, a;
    for (n = r = 0,
    i = e.length,
    a = 0; a < i; a++) {
        var o = e.charCodeAt(a)
          , s = null;
        o < 128 ? r++ : s = o > 127 && o < 2048 ? String.fromCharCode(o >> 6 | 192, o & 63 | 128) : String.fromCharCode(o >> 12 | 224, o >> 6 & 63 | 128, o & 63 | 128),
        s !== null && (r > n && (t += e.substring(n, r)),
        t += s,
        n = r = a + 1)
    }
    return r > n && (t += e.substring(n, e.length)),
    t
}
,
G.UUID = function() {
    try {
        return T.crypto.randomUUID()
    } catch {
        for (var e = Array(36), t = 0; t < 36; t++)
            e[t] = Math.floor(Math.random() * 16);
        return e[14] = 4,
        e[19] = e[19] &= -5,
        e[19] = e[19] |= 8,
        e[8] = e[13] = e[18] = e[23] = `-`,
        G.map(e, function(e) {
            return e.toString(16)
        }).join(``)
    }
}
;
var Jv = [`ahrefsbot`, `ahrefssiteaudit`, `amazonbot`, `baiduspider`, `bingbot`, `bingpreview`, `chrome-lighthouse`, `facebookexternal`, `petalbot`, `pinterest`, `screaming frog`, `yahoo! slurp`, `yandex`, `adsbot-google`, `apis-google`, `duplexweb-google`, `feedfetcher-google`, `google favicon`, `google web preview`, `google-read-aloud`, `googlebot`, `googleweblight`, `mediapartners-google`, `storebot-google`];
G.isBlockedUA = function(e) {
    var t;
    for (e = e.toLowerCase(),
    t = 0; t < Jv.length; t++)
        if (e.indexOf(Jv[t]) !== -1)
            return !0;
    return !1
}
,
G.HTTPBuildQuery = function(e, t) {
    var n, r, i = [];
    return G.isUndefined(t) && (t = `&`),
    G.each(e, function(e, t) {
        n = encodeURIComponent(e.toString()),
        r = encodeURIComponent(t),
        i[i.length] = r + `=` + n
    }),
    i.join(t)
}
,
G.getQueryParam = function(e, t) {
    t = t.replace(/[[]/g, `\\[`).replace(/[\]]/g, `\\]`);
    var n = `[\\?&]` + t + `=([^&#]*)`
      , r = new RegExp(n).exec(e);
    if (r === null || r && typeof r[1] != `string` && r[1].length)
        return ``;
    var i = r[1];
    try {
        i = decodeURIComponent(i)
    } catch {
        K.error(`Skipping decoding for malformed query param: ` + i)
    }
    return i.replace(/\+/g, ` `)
}
,
G.cookie = {
    get: function(e) {
        for (var t = e + `=`, n = W.cookie.split(`;`), r = 0; r < n.length; r++) {
            for (var i = n[r]; i.charAt(0) == ` `; )
                i = i.substring(1, i.length);
            if (i.indexOf(t) === 0)
                return decodeURIComponent(i.substring(t.length, i.length))
        }
        return null
    },
    parse: function(e) {
        var t;
        try {
            t = G.JSONDecode(G.cookie.get(e)) || {}
        } catch {}
        return t
    },
    set_seconds: function(e, t, n, r, i, a, o) {
        var s = ``
          , c = ``
          , l = ``;
        if (o)
            s = `; domain=` + o;
        else if (r) {
            var u = dy(W.location.hostname);
            s = u ? `; domain=.` + u : ``
        }
        if (n) {
            var d = new Date;
            d.setTime(d.getTime() + n * 1e3),
            c = `; expires=` + d.toGMTString()
        }
        a && (i = !0,
        l = `; SameSite=None`),
        i && (l += `; secure`),
        W.cookie = e + `=` + encodeURIComponent(t) + c + `; path=/` + s + l
    },
    set: function(e, t, n, r, i, a, o) {
        var s = ``
          , c = ``
          , l = ``;
        if (o)
            s = `; domain=` + o;
        else if (r) {
            var u = dy(W.location.hostname);
            s = u ? `; domain=.` + u : ``
        }
        if (n) {
            var d = new Date;
            d.setTime(d.getTime() + n * 24 * 60 * 60 * 1e3),
            c = `; expires=` + d.toGMTString()
        }
        a && (i = !0,
        l = `; SameSite=None`),
        i && (l += `; secure`);
        var f = e + `=` + encodeURIComponent(t) + c + `; path=/` + s + l;
        return W.cookie = f,
        f
    },
    remove: function(e, t, n) {
        G.cookie.set(e, ``, -1, t, !1, !1, n)
    }
};
var Yv = function(e) {
    var t = !0;
    try {
        var n = `__mplss_` + sy(8)
          , r = `xyz`;
        e.setItem(n, r),
        e.getItem(n) !== r && (t = !1),
        e.removeItem(n)
    } catch {
        t = !1
    }
    return t
}
  , Xv = null
  , Zv = function(e, t) {
    return Xv !== null && !t ? Xv : Xv = Yv(e || T.localStorage)
}
  , Qv = null
  , $v = function(e, t) {
    return Qv !== null && !t ? Qv : Qv = Yv(e || T.sessionStorage)
};
function ey(e, t, n) {
    var r = function(e) {
        K.error(t + ` error: ` + e)
    };
    return {
        is_supported: function(r) {
            var i = n(e, r);
            return i || K.error(t + ` unsupported`),
            i
        },
        error: r,
        get: function(t) {
            try {
                return e.getItem(t)
            } catch (e) {
                r(e)
            }
            return null
        },
        parse: function(t) {
            try {
                return G.JSONDecode(e.getItem(t)) || {}
            } catch {}
            return null
        },
        set: function(t, n) {
            try {
                e.setItem(t, n)
            } catch (e) {
                r(e)
            }
        },
        remove: function(t) {
            try {
                e.removeItem(t)
            } catch (e) {
                r(e)
            }
        }
    }
}
var ty = null
  , ny = null;
try {
    ty = T.localStorage,
    ny = T.sessionStorage
} catch {}
G.localStorage = ey(ty, `localStorage`, Zv),
G.sessionStorage = ey(ny, `sessionStorage`, $v),
G.register_event = (function() {
    var e = function(e, n, r, i, a) {
        if (!e) {
            K.error(`No valid element provided to register_event`);
            return
        }
        if (e.addEventListener && !i)
            e.addEventListener(n, r, !!a);
        else {
            var o = `on` + n
              , s = e[o];
            e[o] = t(e, r, s)
        }
    };
    function t(e, t, r) {
        return function(i) {
            if (i ||= n(T.event),
            i) {
                var a = !0, o, s;
                return G.isFunction(r) && (o = r(i)),
                s = t.call(e, i),
                (!1 === o || !1 === s) && (a = !1),
                a
            }
        }
    }
    function n(e) {
        return e && (e.preventDefault = n.preventDefault,
        e.stopPropagation = n.stopPropagation),
        e
    }
    return n.preventDefault = function() {
        this.returnValue = !1
    }
    ,
    n.stopPropagation = function() {
        this.cancelBubble = !0
    }
    ,
    e
}
)();
var ry = RegExp(`^(\\w*)\\[(\\w+)([=~\\|\\^\\$\\*]?)=?"?([^\\]"]*)"?\\]$`);
G.dom_query = (function() {
    function e(e) {
        return e.all ? e.all : e.getElementsByTagName(`*`)
    }
    var t = /[\t\r\n]/g;
    function n(e, n) {
        var r = ` ` + n + ` `;
        return (` ` + e.className + ` `).replace(t, ` `).indexOf(r) >= 0
    }
    function r(t) {
        if (!W.getElementsByTagName)
            return [];
        var r = t.split(` `), i, a, o, s, c, l, u, d, f, p, m = [W];
        for (l = 0; l < r.length; l++) {
            if (i = r[l].replace(/^\s+/, ``).replace(/\s+$/, ``),
            i.indexOf(`#`) > -1) {
                a = i.split(`#`),
                o = a[0];
                var h = a[1]
                  , g = W.getElementById(h);
                if (!g || o && g.nodeName.toLowerCase() != o)
                    return [];
                m = [g];
                continue
            }
            if (i.indexOf(`.`) > -1) {
                a = i.split(`.`),
                o = a[0];
                var _ = a[1];
                for (o ||= `*`,
                s = [],
                c = 0,
                u = 0; u < m.length; u++)
                    for (f = o == `*` ? e(m[u]) : m[u].getElementsByTagName(o),
                    d = 0; d < f.length; d++)
                        s[c++] = f[d];
                for (m = [],
                p = 0,
                u = 0; u < s.length; u++)
                    s[u].className && G.isString(s[u].className) && n(s[u], _) && (m[p++] = s[u]);
                continue
            }
            var v = i.match(ry);
            if (v) {
                o = v[1];
                var y = v[2]
                  , b = v[3]
                  , x = v[4];
                for (o ||= `*`,
                s = [],
                c = 0,
                u = 0; u < m.length; u++)
                    for (f = o == `*` ? e(m[u]) : m[u].getElementsByTagName(o),
                    d = 0; d < f.length; d++)
                        s[c++] = f[d];
                m = [],
                p = 0;
                var S;
                switch (b) {
                case `=`:
                    S = function(e) {
                        return e.getAttribute(y) == x
                    }
                    ;
                    break;
                case `~`:
                    S = function(e) {
                        return e.getAttribute(y).match(RegExp(`\\b` + x + `\\b`))
                    }
                    ;
                    break;
                case `|`:
                    S = function(e) {
                        return e.getAttribute(y).match(RegExp(`^` + x + `-?`))
                    }
                    ;
                    break;
                case `^`:
                    S = function(e) {
                        return e.getAttribute(y).indexOf(x) === 0
                    }
                    ;
                    break;
                case `$`:
                    S = function(e) {
                        return e.getAttribute(y).lastIndexOf(x) == e.getAttribute(y).length - x.length
                    }
                    ;
                    break;
                case `*`:
                    S = function(e) {
                        return e.getAttribute(y).indexOf(x) > -1
                    }
                    ;
                    break;
                default:
                    S = function(e) {
                        return e.getAttribute(y)
                    }
                }
                for (m = [],
                p = 0,
                u = 0; u < s.length; u++)
                    S(s[u]) && (m[p++] = s[u]);
                continue
            }
            for (o = i,
            s = [],
            c = 0,
            u = 0; u < m.length; u++)
                for (f = m[u].getElementsByTagName(o),
                d = 0; d < f.length; d++)
                    s[c++] = f[d];
            m = s
        }
        return m
    }
    return function(e) {
        return G.isElement(e) ? [e] : G.isObject(e) && !G.isUndefined(e.length) ? e : r.call(this, e)
    }
}
)();
var iy = [`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `utm_id`, `utm_source_platform`, `utm_campaign_id`, `utm_creative_format`, `utm_marketing_tactic`]
  , ay = [`dclid`, `fbclid`, `gclid`, `ko_click_id`, `li_fat_id`, `msclkid`, `sccid`, `ttclid`, `twclid`, `wbraid`];
G.info = {
    campaignParams: function(e) {
        var t = ``
          , n = {};
        return G.each(iy, function(r) {
            t = G.getQueryParam(W.URL, r),
            t.length ? n[r] = t : e !== void 0 && (n[r] = e)
        }),
        n
    },
    clickParams: function() {
        var e = ``
          , t = {};
        return G.each(ay, function(n) {
            e = G.getQueryParam(W.URL, n),
            e.length && (t[n] = e)
        }),
        t
    },
    marketingParams: function() {
        return G.extend(G.info.campaignParams(), G.info.clickParams())
    },
    searchEngine: function(e) {
        return e.search(`https?://(.*)google.([^/?]*)`) === 0 ? `google` : e.search(`https?://(.*)bing.com`) === 0 ? `bing` : e.search(`https?://(.*)yahoo.com`) === 0 ? `yahoo` : e.search(`https?://(.*)duckduckgo.com`) === 0 ? `duckduckgo` : null
    },
    searchInfo: function(e) {
        var t = G.info.searchEngine(e)
          , n = t == `yahoo` ? `p` : `q`
          , r = {};
        if (t !== null) {
            r.$search_engine = t;
            var i = G.getQueryParam(e, n);
            i.length && (r.mp_keyword = i)
        }
        return r
    },
    browser: function(e, t, n) {
        return t ||= ``,
        n || G.includes(e, ` OPR/`) ? G.includes(e, `Mini`) ? `Opera Mini` : `Opera` : /(BlackBerry|PlayBook|BB10)/i.test(e) ? `BlackBerry` : G.includes(e, `IEMobile`) || G.includes(e, `WPDesktop`) ? `Internet Explorer Mobile` : G.includes(e, `SamsungBrowser/`) ? `Samsung Internet` : G.includes(e, `Edge`) || G.includes(e, `Edg/`) ? `Microsoft Edge` : G.includes(e, `FBIOS`) ? `Facebook Mobile` : G.includes(e, `Whale/`) ? `Whale Browser` : G.includes(e, `Chrome`) ? `Chrome` : G.includes(e, `CriOS`) ? `Chrome iOS` : G.includes(e, `UCWEB`) || G.includes(e, `UCBrowser`) ? `UC Browser` : G.includes(e, `FxiOS`) ? `Firefox iOS` : G.includes(t, `Apple`) ? G.includes(e, `Mobile`) ? `Mobile Safari` : `Safari` : G.includes(e, `Android`) ? `Android Mobile` : G.includes(e, `Konqueror`) ? `Konqueror` : G.includes(e, `Firefox`) ? `Firefox` : G.includes(e, `MSIE`) || G.includes(e, `Trident/`) ? `Internet Explorer` : G.includes(e, `Gecko`) ? `Mozilla` : ``
    },
    browserVersion: function(e, t, n) {
        var r = {
            "Internet Explorer Mobile": /rv:(\d+(\.\d+)?)/,
            "Microsoft Edge": /Edge?\/(\d+(\.\d+)?)/,
            Chrome: /Chrome\/(\d+(\.\d+)?)/,
            "Chrome iOS": /CriOS\/(\d+(\.\d+)?)/,
            "UC Browser": /(UCBrowser|UCWEB)\/(\d+(\.\d+)?)/,
            Safari: /Version\/(\d+(\.\d+)?)/,
            "Mobile Safari": /Version\/(\d+(\.\d+)?)/,
            Opera: /(Opera|OPR)\/(\d+(\.\d+)?)/,
            Firefox: /Firefox\/(\d+(\.\d+)?)/,
            "Firefox iOS": /FxiOS\/(\d+(\.\d+)?)/,
            Konqueror: /Konqueror:(\d+(\.\d+)?)/,
            BlackBerry: /BlackBerry (\d+(\.\d+)?)/,
            "Android Mobile": /android\s(\d+(\.\d+)?)/,
            "Samsung Internet": /SamsungBrowser\/(\d+(\.\d+)?)/,
            "Internet Explorer": /(rv:|MSIE )(\d+(\.\d+)?)/,
            Mozilla: /rv:(\d+(\.\d+)?)/,
            "Whale Browser": /Whale\/(\d+(\.\d+)?)/
        }[G.info.browser(e, t, n)];
        if (r === void 0)
            return null;
        var i = e.match(r);
        return i ? parseFloat(i[i.length - 2]) : null
    },
    os: function() {
        var e = Lv;
        return /Windows/i.test(e) ? /Phone/.test(e) || /WPDesktop/.test(e) ? `Windows Phone` : `Windows` : /(iPhone|iPad|iPod)/.test(e) ? `iOS` : /Android/.test(e) ? `Android` : /(BlackBerry|PlayBook|BB10)/i.test(e) ? `BlackBerry` : /Mac/i.test(e) ? `Mac OS X` : /Linux/.test(e) ? `Linux` : /CrOS/.test(e) ? `Chrome OS` : ``
    },
    device: function(e) {
        return /Windows Phone/i.test(e) || /WPDesktop/.test(e) ? `Windows Phone` : /iPad/.test(e) ? `iPad` : /iPod/.test(e) ? `iPod Touch` : /iPhone/.test(e) ? `iPhone` : /(BlackBerry|PlayBook|BB10)/i.test(e) ? `BlackBerry` : /Android/.test(e) ? `Android` : ``
    },
    referringDomain: function(e) {
        var t = e.split(`/`);
        return t.length >= 3 ? t[2] : ``
    },
    currentUrl: function() {
        return T.location.href
    },
    properties: function(e) {
        return typeof e != `object` && (e = {}),
        G.extend(G.strip_empty_properties({
            $os: G.info.os(),
            $browser: G.info.browser(Lv, Pv.vendor, Fv),
            $referrer: W.referrer,
            $referring_domain: G.info.referringDomain(W.referrer),
            $device: G.info.device(Lv)
        }), {
            $current_url: G.info.currentUrl(),
            $browser_version: G.info.browserVersion(Lv, Pv.vendor, Fv),
            $screen_height: Iv.height,
            $screen_width: Iv.width,
            mp_lib: `web`,
            $lib_version: Kt.LIB_VERSION,
            $insert_id: sy(),
            time: G.timestamp() / 1e3
        }, G.strip_empty_properties(e))
    },
    people_properties: function() {
        return G.extend(G.strip_empty_properties({
            $os: G.info.os(),
            $browser: G.info.browser(Lv, Pv.vendor, Fv)
        }), {
            $browser_version: G.info.browserVersion(Lv, Pv.vendor, Fv)
        })
    },
    mpPageViewProperties: function() {
        return G.strip_empty_properties({
            current_page_title: W.title,
            current_domain: T.location.hostname,
            current_url_path: T.location.pathname,
            current_url_protocol: T.location.protocol,
            current_url_search: T.location.search
        })
    }
};
var oy = function(e, t) {
    var n = null
      , r = [];
    return function(i) {
        var a = this;
        return r.push(i),
        n ||= new U(function(i) {
            setTimeout(function() {
                var t = e.apply(a, [r]);
                n = null,
                r = [],
                i(t)
            }, t)
        }
        ),
        n
    }
}
  , sy = function(e) {
    var t = Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10);
    return e ? t.substring(0, e) : t
}
  , cy = function() {
    var e = G.UUID().replace(/-/g, ``)
      , t = G.UUID().replace(/-/g, ``).substring(0, 16);
    return `00-` + e + `-` + t + `-01`
}
  , ly = /[a-z0-9][a-z0-9-]*\.[a-z]+$/i
  , uy = /[a-z0-9][a-z0-9-]+\.[a-z.]{2,6}$/i
  , dy = function(e) {
    var t = uy
      , n = e.split(`.`)
      , r = n[n.length - 1];
    (r.length > 4 || r === `com` || r === `org`) && (t = ly);
    var i = e.match(t);
    return i ? i[0] : ``
}
  , fy = function() {
    var e = T.navigator.onLine;
    return G.isUndefined(e) || e
}
  , py = function() {}
  , my = function(e, t) {
    for (var n = !1, r = 0; r < t.length; r++)
        if (e.match(t[r])) {
            n = !0;
            break
        }
    return n
}
  , hy = null
  , gy = null;
typeof JSON < `u` && (hy = JSON.stringify,
gy = JSON.parse),
hy ||= G.JSONEncode,
gy ||= G.JSONDecode;
var _y = function(e, t, n) {
    if (!T.CompressionStream)
        return !1;
    var r = G.info.browser(e, t, n)
      , i = G.info.browserVersion(e, t, n);
    return !((r === `Safari` || r === `Mobile Safari`) && i >= 16.4 && i < 16.6)
};
G.info = G.info,
G.info.browser = G.info.browser,
G.info.browserVersion = G.info.browserVersion,
G.info.device = G.info.device,
G.info.properties = G.info.properties,
G.isBlockedUA = G.isBlockedUA,
G.isEmptyObject = G.isEmptyObject,
G.isObject = G.isObject,
G.JSONDecode = G.JSONDecode,
G.JSONEncode = G.JSONEncode,
G.toArray = G.toArray,
G.NPO = Cv;
var vy = `mixpanelBrowserDb`
  , yy = `mixpanelRecordingEvents`
  , by = `mixpanelRecordingRegistry`
  , xy = 1
  , Sy = [yy, by]
  , Cy = function(e) {
    this.dbPromise = null,
    this.storeName = e
};
Cy.prototype._openDb = function() {
    return new U(function(e, t) {
        var n = T.indexedDB.open(vy, xy);
        n.onerror = function() {
            t(n.error)
        }
        ,
        n.onsuccess = function() {
            e(n.result)
        }
        ,
        n.onupgradeneeded = function(e) {
            var t = e.target.result;
            Sy.forEach(function(e) {
                t.createObjectStore(e)
            })
        }
    }
    )
}
,
Cy.prototype.init = function() {
    return T.indexedDB ? (this.dbPromise ||= this._openDb(),
    this.dbPromise.then(function(e) {
        return e instanceof T.IDBDatabase ? U.resolve() : U.reject(e)
    })) : U.reject(`indexedDB is not supported in this browser`)
}
,
Cy.prototype.isInitialized = function() {
    return !!this.dbPromise
}
,
Cy.prototype.makeTransaction = function(e, t) {
    var n = this.storeName
      , r = function(r) {
        return new U(function(i, a) {
            var o = r.transaction(n, e);
            o.oncomplete = function() {
                i(o)
            }
            ,
            o.onabort = o.onerror = function() {
                a(o.error)
            }
            ,
            t(o.objectStore(n))
        }
        )
    };
    return this.dbPromise.then(r).catch(function(e) {
        return e && e.name === `InvalidStateError` ? (this.dbPromise = this._openDb(),
        this.dbPromise.then(r)) : U.reject(e)
    }
    .bind(this))
}
,
Cy.prototype.setItem = function(e, t) {
    return this.makeTransaction(`readwrite`, function(n) {
        n.put(t, e)
    })
}
,
Cy.prototype.getItem = function(e) {
    var t;
    return this.makeTransaction(`readonly`, function(n) {
        t = n.get(e)
    }).then(function() {
        return t.result
    })
}
,
Cy.prototype.removeItem = function(e) {
    return this.makeTransaction(`readwrite`, function(t) {
        t.delete(e)
    })
}
,
Cy.prototype.getAll = function() {
    var e;
    return this.makeTransaction(`readonly`, function(t) {
        e = t.getAll()
    }).then(function() {
        return e.result
    })
}
;
var wy = `__mp_opt_in_out_`;
function Ty(e, t) {
    Ly(!0, e, t)
}
function Ey(e, t) {
    Ly(!1, e, t)
}
function Dy(e, t) {
    return Fy(e, t) === `1`
}
function Oy(e, t) {
    if (Iy(t))
        return K.warn(`This browser has "Do Not Track" enabled. This will prevent the Mixpanel SDK from sending any data. To ignore the "Do Not Track" browser setting, initialize the Mixpanel instance with the config "ignore_dnt: true"`),
        !0;
    var n = Fy(e, t) === `0`;
    return n && K.warn(`You are opted out of Mixpanel tracking. This will prevent the Mixpanel SDK from sending any data.`),
    n
}
function ky(e) {
    return Ry(e, function(e) {
        return this.get_config(e)
    })
}
function Ay(e) {
    return Ry(e, function(e) {
        return this._get_config(e)
    })
}
function jy(e) {
    return Ry(e, function(e) {
        return this._get_config(e)
    })
}
function My(e, t) {
    t ||= {},
    Ny(t).remove(Py(e, t), !!t.crossSubdomainCookie, t.cookieDomain)
}
function Ny(e) {
    return e ||= {},
    e.persistenceType === `localStorage` ? G.localStorage : G.cookie
}
function Py(e, t) {
    return t ||= {},
    (t.persistencePrefix || wy) + e
}
function Fy(e, t) {
    return Ny(t).get(Py(e, t))
}
function Iy(e) {
    if (e && e.ignoreDnt)
        return !1;
    var t = e && e.window || T
      , n = t.navigator || {}
      , r = !1;
    return G.each([n.doNotTrack, n.msDoNotTrack, t.doNotTrack], function(e) {
        G.includes([!0, 1, `1`, `yes`], e) && (r = !0)
    }),
    r
}
function Ly(e, t, n) {
    if (!G.isString(t) || !t.length) {
        K.error(`gdpr.` + (e ? `optIn` : `optOut`) + ` called with an invalid token`);
        return
    }
    n ||= {},
    Ny(n).set(Py(t, n), +!!e, G.isNumber(n.cookieExpiration) ? n.cookieExpiration : null, !!n.crossSubdomainCookie, !!n.secureCookie, !!n.crossSiteCookie, n.cookieDomain),
    n.track && e && n.track(n.trackEventName || `$opt_in`, n.trackProperties, {
        send_immediately: !0
    })
}
function Ry(e, t) {
    return function() {
        var n = !1;
        try {
            var r = t.call(this, `token`)
              , i = t.call(this, `ignore_dnt`)
              , a = t.call(this, `opt_out_tracking_persistence_type`)
              , o = t.call(this, `opt_out_tracking_cookie_prefix`)
              , s = t.call(this, `window`);
            r && (n = Oy(r, {
                ignoreDnt: i,
                persistenceType: a,
                persistencePrefix: o,
                window: s
            }))
        } catch (e) {
            K.error(`Unexpected error when checking tracking opt-out status: ` + e)
        }
        if (!n)
            return e.apply(this, arguments);
        var c = arguments[arguments.length - 1];
        typeof c == `function` && c(0)
    }
}
var zy = Gv(`lock`)
  , By = function(e, t) {
    t ||= {},
    this.storageKey = e,
    this.storage = t.storage || T.localStorage,
    this.pollIntervalMS = t.pollIntervalMS || 100,
    this.timeoutMS = t.timeoutMS || 2e3,
    this.promiseImpl = t.promiseImpl || U
};
By.prototype.withLock = function(e, t) {
    var n = this.promiseImpl;
    return new n(G.bind(function(n, r) {
        var i = t || new Date().getTime() + `|` + Math.random()
          , a = new Date().getTime()
          , o = this.storageKey
          , s = this.pollIntervalMS
          , c = this.timeoutMS
          , l = this.storage
          , u = o + `:X`
          , d = o + `:Y`
          , f = o + `:Z`
          , p = function(e) {
            if (new Date().getTime() - a > c) {
                zy.error(`Timeout waiting for mutex on ` + o + `; clearing lock. [` + i + `]`),
                l.removeItem(f),
                l.removeItem(d),
                g();
                return
            }
            setTimeout(function() {
                try {
                    e()
                } catch (e) {
                    r(e)
                }
            }, s * (Math.random() + .1))
        }
          , m = function(e, t) {
            e() ? t() : p(function() {
                m(e, t)
            })
        }
          , h = function() {
            var e = l.getItem(d);
            return e && e !== i ? !1 : (l.setItem(d, i),
            l.getItem(d) === i ? !0 : (Zv(l, !0) || r(Error(`localStorage support dropped while acquiring lock`)),
            !1))
        }
          , g = function() {
            l.setItem(u, i),
            m(h, function() {
                if (l.getItem(u) === i) {
                    _();
                    return
                }
                p(function() {
                    if (l.getItem(d) !== i) {
                        g();
                        return
                    }
                    m(function() {
                        return !l.getItem(f)
                    }, _)
                })
            })
        }
          , _ = function() {
            l.setItem(f, `1`);
            var t = function() {
                l.removeItem(f),
                l.getItem(d) === i && l.removeItem(d),
                l.getItem(u) === i && l.removeItem(u)
            };
            e().then(function(e) {
                t(),
                n(e)
            }).catch(function(e) {
                t(),
                r(e)
            })
        };
        try {
            if (Zv(l, !0))
                g();
            else
                throw Error(`localStorage support check failed`)
        } catch (e) {
            r(e)
        }
    }, this))
}
;
var Vy = function(e) {
    this.storage = e || T.localStorage
};
Vy.prototype.init = function() {
    return U.resolve()
}
,
Vy.prototype.isInitialized = function() {
    return !0
}
,
Vy.prototype.setItem = function(e, t) {
    return new U(G.bind(function(n, r) {
        try {
            this.storage.setItem(e, hy(t))
        } catch (e) {
            r(e)
        }
        n()
    }, this))
}
,
Vy.prototype.getItem = function(e) {
    return new U(G.bind(function(t, n) {
        var r;
        try {
            r = gy(this.storage.getItem(e))
        } catch (e) {
            n(e)
        }
        t(r)
    }, this))
}
,
Vy.prototype.removeItem = function(e) {
    return new U(G.bind(function(t, n) {
        try {
            this.storage.removeItem(e)
        } catch (e) {
            n(e)
        }
        t()
    }, this))
}
;
var Hy = Gv(`batch`)
  , Uy = function(e, t) {
    t ||= {},
    this.storageKey = e,
    this.usePersistence = t.usePersistence,
    this.usePersistence && (this.queueStorage = t.queueStorage || new Vy,
    this.lock = new By(e,{
        storage: t.sharedLockStorage || T.localStorage,
        timeoutMS: t.sharedLockTimeoutMS
    })),
    this.reportError = t.errorReporter || G.bind(Hy.error, Hy),
    this.pid = t.pid || null,
    this.memQueue = [],
    this.initialized = !1,
    t.enqueueThrottleMs ? this.enqueuePersisted = oy(G.bind(this._enqueuePersisted, this), t.enqueueThrottleMs) : this.enqueuePersisted = G.bind(function(e) {
        return this._enqueuePersisted([e])
    }, this)
};
Uy.prototype.ensureInit = function() {
    return this.initialized || !this.usePersistence ? U.resolve() : this.queueStorage.init().then(G.bind(function() {
        this.initialized = !0
    }, this)).catch(G.bind(function(e) {
        this.reportError(`Error initializing queue persistence. Disabling persistence`, e),
        this.initialized = !0,
        this.usePersistence = !1
    }, this))
}
,
Uy.prototype.enqueue = function(e, t) {
    var n = {
        id: sy(),
        flushAfter: new Date().getTime() + t * 2,
        payload: e
    };
    return this.usePersistence ? this.enqueuePersisted(n) : (this.memQueue.push(n),
    U.resolve(!0))
}
,
Uy.prototype._enqueuePersisted = function(e) {
    var t = G.bind(function() {
        return this.ensureInit().then(G.bind(function() {
            return this.readFromStorage()
        }, this)).then(G.bind(function(t) {
            return this.saveToStorage(t.concat(e))
        }, this)).then(G.bind(function(t) {
            return t && (this.memQueue = this.memQueue.concat(e)),
            t
        }, this)).catch(G.bind(function(t) {
            return this.reportError(`Error enqueueing items`, t, e),
            !1
        }, this))
    }, this);
    return this.lock.withLock(t, this.pid).catch(G.bind(function(e) {
        return this.reportError(`Error acquiring storage lock`, e),
        !1
    }, this))
}
,
Uy.prototype.fillBatch = function(e) {
    var t = this.memQueue.slice(0, e);
    return this.usePersistence && t.length < e ? this.ensureInit().then(G.bind(function() {
        return this.readFromStorage()
    }, this)).then(G.bind(function(n) {
        if (n.length) {
            var r = {};
            G.each(t, function(e) {
                r[e.id] = !0
            });
            for (var i = 0; i < n.length; i++) {
                var a = n[i];
                if (new Date().getTime() > a.flushAfter && !r[a.id] && (a.orphaned = !0,
                t.push(a),
                t.length >= e))
                    break
            }
        }
        return t
    }, this)) : U.resolve(t)
}
;
var Wy = function(e, t) {
    var n = [];
    return G.each(e, function(e) {
        e.id && !t[e.id] && n.push(e)
    }),
    n
};
Uy.prototype.removeItemsByID = function(e) {
    var t = {};
    if (G.each(e, function(e) {
        t[e] = !0
    }),
    this.memQueue = Wy(this.memQueue, t),
    this.usePersistence) {
        var n = G.bind(function() {
            return this.ensureInit().then(G.bind(function() {
                return this.readFromStorage()
            }, this)).then(G.bind(function(e) {
                return e = Wy(e, t),
                this.saveToStorage(e)
            }, this)).then(G.bind(function() {
                return this.readFromStorage()
            }, this)).then(G.bind(function(e) {
                for (var n = 0; n < e.length; n++) {
                    var r = e[n];
                    if (r.id && t[r.id])
                        throw Error(`Item not removed from storage`)
                }
                return !0
            }, this)).catch(G.bind(function(t) {
                return this.reportError(`Error removing items`, t, e),
                !1
            }, this))
        }, this);
        return this.lock.withLock(n, this.pid).catch(G.bind(function(e) {
            return this.reportError(`Error acquiring storage lock`, e),
            Zv(this.lock.storage, !0) ? !1 : n().then(G.bind(function(e) {
                return e || this.queueStorage.removeItem(this.storageKey).then(function() {
                    return e
                })
            }, this)).catch(G.bind(function(e) {
                return this.reportError(`Error clearing queue`, e),
                !1
            }, this))
        }, this))
    } else
        return U.resolve(!0)
}
;
var Gy = function(e, t) {
    var n = [];
    return G.each(e, function(e) {
        var r = e.id;
        if (r in t) {
            var i = t[r];
            i !== null && (e.payload = i,
            n.push(e))
        } else
            n.push(e)
    }),
    n
};
Uy.prototype.updatePayloads = function(e) {
    return this.memQueue = Gy(this.memQueue, e),
    this.usePersistence ? this.lock.withLock(G.bind(function() {
        return this.ensureInit().then(G.bind(function() {
            return this.readFromStorage()
        }, this)).then(G.bind(function(t) {
            return t = Gy(t, e),
            this.saveToStorage(t)
        }, this)).catch(G.bind(function(t) {
            return this.reportError(`Error updating items`, e, t),
            !1
        }, this))
    }, this), this.pid).catch(G.bind(function(e) {
        return this.reportError(`Error acquiring storage lock`, e),
        !1
    }, this)) : U.resolve(!0)
}
,
Uy.prototype.readFromStorage = function() {
    return this.ensureInit().then(G.bind(function() {
        return this.queueStorage.getItem(this.storageKey)
    }, this)).then(G.bind(function(e) {
        return e && (G.isArray(e) || (this.reportError(`Invalid storage entry:`, e),
        e = null)),
        e || []
    }, this)).catch(G.bind(function(e) {
        return this.reportError(`Error retrieving queue`, e),
        []
    }, this))
}
,
Uy.prototype.saveToStorage = function(e) {
    return this.ensureInit().then(G.bind(function() {
        return this.queueStorage.setItem(this.storageKey, e)
    }, this)).then(function() {
        return !0
    }).catch(G.bind(function(e) {
        return this.reportError(`Error saving queue`, e),
        !1
    }, this))
}
,
Uy.prototype.clear = function() {
    return this.memQueue = [],
    this.usePersistence ? this.ensureInit().then(G.bind(function() {
        return this.queueStorage.removeItem(this.storageKey)
    }, this)) : U.resolve()
}
;
var Ky = 600 * 1e3
  , qy = Gv(`batch`)
  , Jy = function(e, t) {
    this.errorReporter = t.errorReporter,
    this.queue = new Uy(e,{
        errorReporter: G.bind(this.reportError, this),
        queueStorage: t.queueStorage,
        sharedLockStorage: t.sharedLockStorage,
        sharedLockTimeoutMS: t.sharedLockTimeoutMS,
        usePersistence: t.usePersistence,
        enqueueThrottleMs: t.enqueueThrottleMs
    }),
    this.libConfig = t.libConfig,
    this.sendRequest = t.sendRequestFunc,
    this.beforeSendHook = t.beforeSendHook,
    this.stopAllBatching = t.stopAllBatchingFunc,
    this.batchSize = this.libConfig.batch_size,
    this.flushInterval = this.libConfig.batch_flush_interval_ms,
    this.stopped = !this.libConfig.batch_autostart,
    this.consecutiveRemovalFailures = 0,
    this.itemIdsSentSuccessfully = {},
    this.flushOnlyOnInterval = t.flushOnlyOnInterval || !1,
    this._flushPromise = null
};
Jy.prototype.enqueue = function(e) {
    return this.queue.enqueue(e, this.flushInterval)
}
,
Jy.prototype.start = function() {
    return this.stopped = !1,
    this.consecutiveRemovalFailures = 0,
    this.flush()
}
,
Jy.prototype.stop = function() {
    this.stopped = !0,
    this.timeoutID &&= (clearTimeout(this.timeoutID),
    null)
}
,
Jy.prototype.clear = function() {
    return this.queue.clear()
}
,
Jy.prototype.resetBatchSize = function() {
    this.batchSize = this.libConfig.batch_size
}
,
Jy.prototype.resetFlush = function() {
    this.scheduleFlush(this.libConfig.batch_flush_interval_ms)
}
,
Jy.prototype.scheduleFlush = function(e) {
    this.flushInterval = e,
    this.stopped || (this.timeoutID = setTimeout(G.bind(function() {
        this.stopped || (this._flushPromise = this.flush())
    }, this), this.flushInterval))
}
,
Jy.prototype.sendRequestPromise = function(e, t) {
    return new U(G.bind(function(n) {
        this.sendRequest(e, t, n)
    }, this))
}
,
Jy.prototype.flush = function(e) {
    if (this.requestInProgress)
        return qy.log(`Flush: Request already in progress`),
        U.resolve();
    this.requestInProgress = !0,
    e ||= {};
    var t = this.libConfig.batch_request_timeout_ms
      , n = new Date().getTime()
      , r = this.batchSize;
    return this.queue.fillBatch(r).then(G.bind(function(i) {
        var a = i.length === r
          , o = []
          , s = {};
        if (G.each(i, function(e) {
            var t = e.payload;
            if (this.beforeSendHook && !e.orphaned && (t = this.beforeSendHook(t)),
            t) {
                t.event && t.properties && (t.properties = G.extend({}, t.properties, {
                    mp_sent_by_lib_version: Kt.LIB_VERSION
                }));
                var n = !0
                  , r = e.id;
                r ? (this.itemIdsSentSuccessfully[r] || 0) > 5 && (this.reportError(`[dupe] item ID sent too many times, not sending`, {
                    item: e,
                    batchSize: i.length,
                    timesSent: this.itemIdsSentSuccessfully[r]
                }),
                n = !1) : this.reportError(`[dupe] found item with no ID`, {
                    item: e
                }),
                n && o.push(t)
            }
            s[e.id] = t
        }, this),
        o.length < 1)
            return this.requestInProgress = !1,
            this.resetFlush(),
            U.resolve();
        var c = G.bind(function() {
            return this.queue.removeItemsByID(G.map(i, function(e) {
                return e.id
            })).then(G.bind(function(e) {
                return G.each(i, G.bind(function(e) {
                    var t = e.id;
                    t ? (this.itemIdsSentSuccessfully[t] = this.itemIdsSentSuccessfully[t] || 0,
                    this.itemIdsSentSuccessfully[t]++,
                    this.itemIdsSentSuccessfully[t] > 5 && this.reportError(`[dupe] item ID sent too many times`, {
                        item: e,
                        batchSize: i.length,
                        timesSent: this.itemIdsSentSuccessfully[t]
                    })) : this.reportError(`[dupe] found item with no ID while removing`, {
                        item: e
                    })
                }, this)),
                e ? (this.consecutiveRemovalFailures = 0,
                this.flushOnlyOnInterval && !a ? (this.resetFlush(),
                U.resolve()) : this.flush()) : (++this.consecutiveRemovalFailures > 5 ? (this.reportError(`Too many queue failures; disabling batching system.`),
                this.stopAllBatching()) : this.resetFlush(),
                U.resolve())
            }, this))
        }, this)
          , l = G.bind(function(a) {
            this.requestInProgress = !1;
            try {
                if (e.unloading)
                    return this.queue.updatePayloads(s);
                if (G.isObject(a) && a.error === `timeout` && new Date().getTime() - n >= t)
                    return this.reportError(`Network timeout; retrying`),
                    this.flush();
                if (G.isObject(a) && (a.httpStatusCode >= 500 || a.httpStatusCode === 429 || a.httpStatusCode <= 0 && !fy() || a.error === `timeout`)) {
                    var o = this.flushInterval * 2;
                    return a.retryAfter && (o = parseInt(a.retryAfter, 10) * 1e3 || o),
                    o = Math.min(Ky, o),
                    this.reportError(`Error; retry in ` + o + ` ms`),
                    this.scheduleFlush(o),
                    U.resolve()
                } else if (G.isObject(a) && a.httpStatusCode === 413)
                    if (i.length > 1) {
                        var l = Math.max(1, Math.floor(r / 2));
                        return this.batchSize = Math.min(this.batchSize, l, i.length - 1),
                        this.reportError(`413 response; reducing batch size to ` + this.batchSize),
                        this.resetFlush(),
                        U.resolve()
                    } else
                        return this.reportError(`Single-event request too large; dropping`, i),
                        this.resetBatchSize(),
                        c();
                else
                    return c()
            } catch (e) {
                this.reportError(`Error handling API response`, e),
                this.resetFlush()
            }
        }, this)
          , u = {
            method: `POST`,
            verbose: !0,
            ignore_json_errors: !0,
            timeout_ms: t
        };
        return e.unloading && (u.transport = `sendBeacon`),
        qy.log(`MIXPANEL REQUEST:`, o),
        this.sendRequestPromise(o, u).then(l)
    }, this)).catch(G.bind(function(e) {
        this.reportError(`Error flushing request queue`, e),
        this.resetFlush()
    }, this))
}
,
Jy.prototype.reportError = function(e, t) {
    if (qy.error.apply(qy.error, arguments),
    this.errorReporter)
        try {
            t instanceof Error || (t = Error(e)),
            this.errorReporter(e, t)
        } catch (e) {
            qy.error(e)
        }
}
;
var Yy = function(e) {
    var t = Date.now();
    return !e || t > e.maxExpires || t > e.idleExpires
}
  , Xy = 250
  , Zy = `change`
  , Qy = `click`
  , $y = `hashchange`
  , eb = `input`
  , tb = `load`
  , nb = `mp_locationchange`
  , rb = `popstate`
  , ib = `scrollend`
  , ab = `scroll`
  , ob = `select`
  , sb = `submit`
  , cb = `toggle`
  , lb = `visibilitychange`
  , ub = [`clientX`, `clientY`, `offsetX`, `offsetY`, `pageX`, `pageY`, `screenX`, `screenY`, `x`, `y`]
  , db = [`mp-include`]
  , fb = [`mp-no-track`]
  , pb = fb.concat([`mp-sensitive`])
  , mb = [`aria-label`, `aria-labelledby`, `aria-describedby`, `href`, `name`, `role`, `title`, `type`]
  , hb = {
    button: !0,
    checkbox: !0,
    combobox: !0,
    grid: !0,
    link: !0,
    listbox: !0,
    menu: !0,
    menubar: !0,
    menuitem: !0,
    menuitemcheckbox: !0,
    menuitemradio: !0,
    navigation: !0,
    option: !0,
    radio: !0,
    radiogroup: !0,
    searchbox: !0,
    slider: !0,
    spinbutton: !0,
    switch: !0,
    tab: !0,
    tablist: !0,
    textbox: !0,
    tree: !0,
    treegrid: !0,
    treeitem: !0
}
  , gb = {
    base: !0,
    head: !0,
    html: !0,
    link: !0,
    meta: !0,
    script: !0,
    style: !0,
    title: !0,
    br: !0,
    hr: !0,
    wbr: !0,
    noscript: !0,
    picture: !0,
    source: !0,
    template: !0,
    track: !0
}
  , _b = {
    article: !0,
    div: !0,
    h1: !0,
    h2: !0,
    h3: !0,
    h4: !0,
    h5: !0,
    h6: !0,
    p: !0,
    section: !0,
    span: !0
}
  , vb = [`onclick`, `onmousedown`, `onmouseup`, `onpointerdown`, `onpointerup`, `ontouchend`, `ontouchstart`]
  , yb = 5
  , q = Gv(`autocapture`);
function bb(e) {
    for (var t = {}, n = xb(e).split(` `), r = 0; r < n.length; r++) {
        var i = n[r];
        i && (t[i] = !0)
    }
    return t
}
function xb(e) {
    switch (typeof e.className) {
    case `string`:
        return e.className;
    case `object`:
        return e.className.baseVal || e.getAttribute(`class`) || ``;
    default:
        return ``
    }
}
function Sb(e) {
    if (e.previousElementSibling)
        return e.previousElementSibling;
    do
        e = e.previousSibling;
    while (e && !kb(e));
    return e
}
function Cb(e, t, n, r, i, a) {
    var o = {
        $classes: xb(e).split(` `),
        $tag_name: e.tagName.toLowerCase()
    }
      , s = e.id;
    s && (o.$id = s),
    Ib(e, t, i, a) && G.each(mb.concat(r), function(t) {
        if (e.hasAttribute(t) && !n[t]) {
            var r = e.getAttribute(t);
            Lb(r) && (o[`$attr-` + t] = r)
        }
    });
    for (var c = 1, l = 1, u = e; u = Sb(u); )
        c++,
        u.tagName === e.tagName && l++;
    return o.$nth_child = c,
    o.$nth_of_type = l,
    o
}
function wb(e, t) {
    var n = t.allowElementCallback
      , r = t.allowSelectors || []
      , i = t.blockAttrs || []
      , a = t.blockElementCallback
      , o = t.blockSelectors || []
      , s = t.captureTextContent || !1
      , c = t.captureExtraAttrs || []
      , l = t.capturedForHeatMap || !1
      , u = {};
    G.each(i, function(e) {
        u[e] = !0
    });
    var d = null
      , f = e.target === void 0 ? e.srcElement : e.target;
    if (jb(f) && (f = f.parentNode),
    Pb(f, e) && Db(f, e, n, r) && !Ob(f, e, a, o)) {
        for (var p = [f], m = f; m.parentNode && !Ab(m, `body`); )
            p.push(m.parentNode),
            m = m.parentNode;
        var h = [], g, _ = !1;
        if (G.each(p, function(t) {
            var i = Ib(t, e, n, r);
            !u.href && t.tagName.toLowerCase() === `a` && (g = t.getAttribute(`href`),
            g = i && Lb(g) && g),
            Ob(t, e, a, o) && (_ = !0),
            h.push(Cb(t, e, u, c, n, r))
        }, this),
        !_) {
            var v = W.documentElement;
            if (d = {
                $event_type: e.type,
                $host: T.location.host,
                $pathname: T.location.pathname,
                $elements: h,
                $el_attr__href: g,
                $viewportHeight: Math.max(v.clientHeight, T.innerHeight || 0),
                $viewportWidth: Math.max(v.clientWidth, T.innerWidth || 0),
                $pageHeight: W.body.offsetHeight || 0,
                $pageWidth: W.body.offsetWidth || 0
            },
            G.each(c, function(e) {
                if (!u[e] && f.hasAttribute(e)) {
                    var t = f.getAttribute(e);
                    Lb(t) && (d[`$el_attr__` + e] = t)
                }
            }),
            s && (y = Tb(f, e, n, r),
            y && y.length && (d.$el_text = y)),
            e.type === Qy && (G.each(ub, function(t) {
                t in e && (d[`$` + t] = e[t])
            }),
            l && (d.$captured_for_heatmap = !0),
            f = Eb(e)),
            s) {
                var y = Tb(f, e, n, r);
                y && y.length && (d.$el_text = y)
            }
            if (f) {
                if (!Db(f, e, n, r) || Ob(f, e, a, o))
                    return null;
                var b = Cb(f, e, u, c, n, r);
                d.$target = b,
                d.$el_classes = b.$classes,
                G.extend(d, G.strip_empty_properties({
                    $el_id: b.$id,
                    $el_tag_name: b.$tag_name
                }))
            }
        }
    }
    return d
}
function Tb(e, t, n, r) {
    var i = ``;
    return Ib(e, t, n, r) && e.childNodes && e.childNodes.length && G.each(e.childNodes, function(e) {
        jb(e) && e.textContent && (i += G.trim(e.textContent).split(/(\s+)/).filter(Lb).join(``).replace(/[\r\n]/g, ` `).replace(/[ ]+/g, ` `).substring(0, 255))
    }),
    G.trim(i)
}
function Eb(e) {
    for (var t = e.target, n = e.composedPath(), r = 0; r < n.length; r++) {
        var i = n[r];
        if (Ab(i, `a`) || Ab(i, `button`) || Ab(i, `input`) || Ab(i, `select`) || i.getAttribute && i.getAttribute(`role`) === `button`) {
            t = i;
            break
        }
        if (i === t)
            break
    }
    return t
}
function Db(e, t, n, r) {
    if (n)
        try {
            if (!n(e, t))
                return !1
        } catch (e) {
            return q.critical(`Error while checking element in allowElementCallback`, e),
            !1
        }
    if (!r.length)
        return !0;
    for (var i = 0; i < r.length; i++) {
        var a = r[i];
        try {
            if (e.matches(a))
                return !0
        } catch (e) {
            q.critical(`Error while checking selector: ` + a, e)
        }
    }
    return !1
}
function Ob(e, t, n, r) {
    var i;
    if (n)
        try {
            if (n(e, t))
                return !0
        } catch (e) {
            return q.critical(`Error while checking element in blockElementCallback`, e),
            !0
        }
    if (r && r.length)
        for (i = 0; i < r.length; i++) {
            var a = r[i];
            try {
                if (e.matches(a))
                    return !0
            } catch (e) {
                q.critical(`Error while checking selector: ` + a, e)
            }
        }
    var o = bb(e);
    for (i = 0; i < fb.length; i++)
        if (o[fb[i]])
            return !0;
    return !1
}
function kb(e) {
    return e && e.nodeType === 1
}
function Ab(e, t) {
    return e && e.tagName && e.tagName.toLowerCase() === t.toLowerCase()
}
function jb(e) {
    return e && e.nodeType === 3
}
function Mb() {
    try {
        return !!W.createElement(`div`).matches
    } catch {
        return !1
    }
}
function Nb() {
    return typeof WeakSet < `u`
}
function Pb(e, t) {
    if (!e || Ab(e, `html`) || !kb(e))
        return !1;
    switch (e.tagName.toLowerCase()) {
    case `form`:
        return t.type === sb;
    case `input`:
        return [`button`, `submit`].indexOf(e.getAttribute(`type`)) === -1 ? t.type === Zy : t.type === Qy;
    case `select`:
    case `textarea`:
        return t.type === Zy;
    default:
        return t.type === Qy
    }
}
function Fb(e) {
    var t = (e.name || e.id || ``).toString().toLowerCase();
    return !!(typeof t == `string` && /^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(t.replace(/[^a-zA-Z0-9]/g, ``)))
}
function Ib(e, t, n, r) {
    var i;
    if (!Db(e, t, n, r))
        return !1;
    for (var a = e; a.parentNode && !Ab(a, `body`); a = a.parentNode) {
        var o = bb(a);
        for (i = 0; i < pb.length; i++)
            if (o[pb[i]])
                return !1
    }
    var s = bb(e);
    for (i = 0; i < db.length; i++)
        if (s[db[i]])
            return !0;
    if (Ab(e, `input`) || Ab(e, `select`) || Ab(e, `textarea`) || e.getAttribute(`contenteditable`) === `true`)
        return !1;
    var c = e.type || ``;
    if (typeof c == `string`)
        switch (c.toLowerCase()) {
        case `hidden`:
            return !1;
        case `password`:
            return !1
        }
    return !Fb(e)
}
function Lb(e) {
    return !(e === null || G.isUndefined(e) || typeof e == `string` && (e = G.trim(e),
    /^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$/.test((e || ``).replace(/[- ]/g, ``)) || /(^\d{3}-?\d{2}-?\d{4}$)/.test(e)))
}
function Rb(e) {
    var t = `onscrollend`in T
      , n = Kv(e)
      , r = ib;
    if (!t) {
        var i = null
          , a = 100;
        n = Kv(function() {
            clearTimeout(i),
            i = setTimeout(e, a)
        }),
        r = ab
    }
    return {
        listener: n,
        eventType: r
    }
}
function zb(e) {
    for (var t = 0; t < vb.length; t++)
        if (e.hasAttribute(vb[t]))
            return !0;
    return !1
}
function Bb(e) {
    var t = e.getAttribute(`role`);
    return t ? hb[t.trim().split(/\s+/)[0].toLowerCase()] : !1
}
function Vb(e) {
    var t = e.tagName.toLowerCase();
    return !!(t === `button` || t === `input` || t === `select` || t === `textarea` || t === `details` || t === `dialog` || e.isContentEditable || e.onclick || e.onmousedown || e.onmouseup || e.ontouchstart || e.ontouchend || zb(e) || Bb(e) || t === `a` && e.hasAttribute(`href`) || e.hasAttribute(`tabindex`))
}
function Hb(e) {
    if (!e || !e.tagName)
        return !0;
    var t = e.tagName.toLowerCase();
    if (gb[t])
        return !0;
    if (Vb(e))
        return !1;
    for (var n = e.parentElement, r = 0; n && r < yb; ) {
        if (Vb(n))
            return !1;
        if (n.getRootNode && n.getRootNode() !== W) {
            var i = n.getRootNode();
            if (i.host && Vb(i.host))
                return !1
        }
        n = n.parentElement,
        r++
    }
    return !!_b[t]
}
function Ub(e) {
    return `composedPath`in e ? e.composedPath() : []
}
function Wb(e) {
    var t = Ub(e);
    return t && t.length > 0 ? t[0] : e.target || e.srcElement
}
var Gb = `.mp-mask, .fs-mask, .amp-mask, .rr-mask, .ph-mask`
  , Kb = `data-rr-is-password`
  , qb = [`password`, `email`, `tel`, `hidden`];
function Jb(e) {
    return e ? Array.isArray(e) ? e : [e] : []
}
function Yb(e) {
    var t = {
        input: {
            maskingSelector: ``,
            unmaskingSelector: ``,
            maskAll: !0
        },
        text: {
            maskingSelector: ``,
            unmaskingSelector: ``,
            maskAll: !0
        }
    }
      , n = e.get_config(`record_mask_input_selector`)
      , r = e.get_config(`record_unmask_input_selector`)
      , i = e.get_config(`record_mask_all_inputs`);
    t.input.maskingSelector = Jb(n).join(`,`),
    t.input.unmaskingSelector = Jb(r).join(`,`),
    i !== void 0 && (t.input.maskAll = i);
    var a = e.get_config(`record_mask_text_selector`)
      , o = e.get_config(`record_unmask_text_selector`)
      , s = e.get_config(`record_mask_all_text`)
      , c = e.get_config(`record_mask_text_class`)
      , l = Jb(a);
    if (c)
        if (c instanceof RegExp)
            t.text._legacyClassRegex = c;
        else {
            var u = `.` + c;
            l.indexOf(u) === -1 && l.push(u)
        }
    return t.text.maskingSelector = l.join(`,`),
    t.text.unmaskingSelector = Jb(o).join(`,`),
    s === void 0 && a !== void 0 ? t.text.maskAll = !1 : s !== void 0 && (t.text.maskAll = s),
    t
}
function Xb(e, t) {
    return t ? !!e.closest(t) : !1
}
function Zb(e, t) {
    var n = (e.getAttribute(`type`) || ``).toLowerCase();
    if (qb.indexOf(n) !== -1)
        return !0;
    var r = (e.getAttribute(`autocomplete`) || ``).toLowerCase();
    return r && r !== `` && r !== `off` || e.hasAttribute(Kb) || Fb(e) ? !0 : t.input.maskAll ? !Xb(e, t.input.unmaskingSelector) : !!(Xb(e, t.input.maskingSelector) || Xb(e, Gb))
}
function Qb(e, t) {
    return e ? t.text._legacyClassRegex && rm(e, t.text._legacyClassRegex) ? !0 : t.text.maskAll ? !Xb(e, t.text.unmaskingSelector) : !!(Xb(e, t.text.maskingSelector) || Xb(e, Gb)) : !1
}
var $b = Gv(`network-plugin`);
function ex(e) {
    return Math.round(Date.now() - e.performance.now())
}
var tx = {
    initiatorTypes: [`audio`, `beacon`, `body`, `css`, `early-hint`, `embed`, `fetch`, `frame`, `iframe`, `icon`, `image`, `img`, `input`, `link`, `navigation`, `object`, `ping`, `script`, `track`, `video`, `xmlhttprequest`],
    ignoreRequestFn: function() {
        return !1
    },
    recordHeaders: {
        request: [],
        response: []
    },
    recordBodyUrls: {
        request: [],
        response: []
    },
    recordInitialRequests: !1
};
function nx(e) {
    return e.entryType === `navigation`
}
function rx(e) {
    return e.entryType === `resource`
}
function ix(e, t) {
    for (var n = e.length - 1; n >= 0; --n)
        if (t(e[n]))
            return e[n]
}
function ax(e, t, n) {
    if (!(t in e) || typeof e[t] != `function`)
        return function() {}
        ;
    var r = e[t];
    return e[t] = n(r),
    function() {
        e[t] = r
    }
}
var ox = 1024 * 1024;
function sx(e) {
    return !e || typeof e != `string` ? e : e.length > ox ? ($b.error(`Body truncated from ` + e.length + ` to ` + ox + ` characters`),
    e.substring(0, ox) + `... [truncated]`) : e
}
function cx(e, t, n) {
    if (!t.PerformanceObserver)
        return $b.error(`PerformanceObserver not supported`),
        function() {}
        ;
    n.recordInitialRequests && e({
        requests: t.performance.getEntries().filter(function(e) {
            return nx(e) || rx(e) && n.initiatorTypes.includes(e.initiatorType)
        }).map(function(e) {
            return {
                url: e.name,
                initiatorType: e.initiatorType,
                status: `responseStatus`in e ? e.responseStatus : void 0,
                startTime: Math.round(e.startTime),
                endTime: Math.round(e.responseEnd),
                timeOrigin: ex(t)
            }
        }),
        isInitial: !0
    });
    var r = new t.PerformanceObserver(function(r) {
        e({
            requests: r.getEntries().filter(function(e) {
                return rx(e) && n.initiatorTypes.includes(e.initiatorType) && e.initiatorType !== `xmlhttprequest` && e.initiatorType !== `fetch`
            }).map(function(e) {
                return {
                    url: e.name,
                    initiatorType: e.initiatorType,
                    status: `responseStatus`in e ? e.responseStatus : void 0,
                    startTime: Math.round(e.startTime),
                    endTime: Math.round(e.responseEnd),
                    timeOrigin: ex(t)
                }
            })
        })
    }
    );
    return r.observe({
        entryTypes: [`navigation`, `resource`]
    }),
    function() {
        r.disconnect()
    }
}
function lx(e, t, n) {
    return !t[e] || t[e].length === 0 ? !1 : t[e].includes(n.toLowerCase())
}
function ux(e, t, n) {
    return !t[e] || t[e].length === 0 ? !1 : my(n, t[e])
}
function dx(e) {
    if (e == null)
        return null;
    var t;
    if (typeof e == `string`)
        t = e;
    else if (e instanceof Document)
        t = e.textContent;
    else if (e instanceof FormData)
        t = G.HTTPBuildQuery(e);
    else if (G.isObject(e))
        try {
            t = JSON.stringify(e)
        } catch {
            return `Failed to stringify response object`
        }
    else
        return `Cannot read body of type ` + typeof e;
    return sx(t)
}
function fx(e) {
    return new Promise(function(t) {
        var n = setTimeout(function() {
            t(`Timeout while trying to read body`)
        }, 500);
        try {
            e.clone().text().then(function(e) {
                clearTimeout(n),
                t(sx(e))
            }, function(e) {
                clearTimeout(n),
                t(`Failed to read body: ` + String(e))
            })
        } catch (e) {
            clearTimeout(n),
            t(`Failed to read body: ` + String(e))
        }
    }
    )
}
function px(e, t, n, r, i, a) {
    if (a === void 0 && (a = 0),
    a > 10)
        return $b.error(`Cannot find performance entry`),
        Promise.resolve(null);
    var o = ix(e.performance.getEntriesByName(n), function(e) {
        return rx(e) && e.initiatorType === t && (!r || e.startTime >= r) && (!i || e.startTime <= i)
    });
    return o ? Promise.resolve(o) : new Promise(function(e) {
        setTimeout(e, 50 * a)
    }
    ).then(function() {
        return px(e, t, n, r, i, a + 1)
    })
}
function mx(e, t, n) {
    if (!n.initiatorTypes.includes(`xmlhttprequest`))
        return function() {}
        ;
    var r = ax(t.XMLHttpRequest.prototype, `open`, function(r) {
        return function(i, a, o, s, c) {
            o === void 0 && (o = !0);
            var l = this, u = new Request(a,{
                method: i
            }), d = {}, f, p, m = {}, h = l.setRequestHeader.bind(l);
            l.setRequestHeader = function(e, t) {
                return lx(`request`, n.recordHeaders, e) && (m[e] = t),
                h(e, t)
            }
            ,
            d.requestHeaders = m;
            var g = l.send.bind(l);
            l.send = function(e) {
                return ux(`request`, n.recordBodyUrls, u.url) && (d.requestBody = dx(e)),
                f = t.performance.now(),
                g(e)
            }
            ,
            l.addEventListener(`readystatechange`, function() {
                if (l.readyState === l.DONE) {
                    p = t.performance.now();
                    var r = {}
                      , i = l.getAllResponseHeaders();
                    i && i.trim().split(/[\r\n]+/).forEach(function(e) {
                        if (e) {
                            var t = e.indexOf(`: `);
                            if (t !== -1) {
                                var i = e.substring(0, t)
                                  , a = e.substring(t + 2);
                                i && lx(`response`, n.recordHeaders, i) && (r[i] = a)
                            }
                        }
                    }),
                    d.responseHeaders = r,
                    ux(`response`, n.recordBodyUrls, u.url) && (d.responseBody = dx(l.response)),
                    px(t, `xmlhttprequest`, u.url, f, p).then(function(n) {
                        if (!n) {
                            $b.error(`Failed to get performance entry for XHR request to ` + u.url);
                            return
                        }
                        e({
                            requests: [{
                                url: n.name,
                                method: u.method,
                                initiatorType: n.initiatorType,
                                status: l.status,
                                startTime: Math.round(n.startTime),
                                endTime: Math.round(n.responseEnd),
                                timeOrigin: ex(t),
                                requestHeaders: d.requestHeaders,
                                requestBody: d.requestBody,
                                responseHeaders: d.responseHeaders,
                                responseBody: d.responseBody
                            }]
                        })
                    }).catch(function(e) {
                        $b.error(`Error recording XHR request to ` + u.url + `: ` + String(e))
                    })
                }
            }),
            r.call(l, i, a, o, s, c)
        }
    });
    return function() {
        r()
    }
}
function hx(e, t, n) {
    if (!n.initiatorTypes.includes(`fetch`))
        return function() {}
        ;
    var r = ax(t, `fetch`, function(r) {
        return function() {
            var i = new Request(arguments[0],arguments[1]), a, o = {}, s, c, l, u = Promise.resolve(void 0), d = Promise.resolve(void 0);
            try {
                var f = {};
                i.headers.forEach(function(e, t) {
                    lx(`request`, n.recordHeaders, t) && (f[t] = e)
                }),
                o.requestHeaders = f,
                ux(`request`, n.recordBodyUrls, i.url) && (u = fx(i).then(function(e) {
                    o.requestBody = e
                })),
                s = t.performance.now(),
                l = r.apply(t, arguments).then(function(e) {
                    a = e,
                    c = t.performance.now();
                    var r = {};
                    return a.headers.forEach(function(e, t) {
                        lx(`response`, n.recordHeaders, t) && (r[t] = e)
                    }),
                    o.responseHeaders = r,
                    ux(`response`, n.recordBodyUrls, i.url) && (d = fx(a).then(function(e) {
                        o.responseBody = e
                    })),
                    a
                })
            } catch (e) {
                l = Promise.reject(e)
            }
            return Promise.all([u, d, l]).then(function() {
                return px(t, `fetch`, i.url, s, c)
            }).then(function(n) {
                if (!n) {
                    $b.error(`Failed to get performance entry for fetch request to ` + i.url);
                    return
                }
                e({
                    requests: [{
                        url: n.name,
                        method: i.method,
                        initiatorType: n.initiatorType,
                        status: a ? a.status : void 0,
                        startTime: Math.round(n.startTime),
                        endTime: Math.round(n.responseEnd),
                        timeOrigin: ex(t),
                        requestHeaders: o.requestHeaders,
                        requestBody: o.requestBody,
                        responseHeaders: o.responseHeaders,
                        responseBody: o.responseBody
                    }]
                })
            }).catch(function(e) {
                $b.error(`Error recording fetch request to ` + i.url + `: ` + String(e))
            }),
            l
        }
    });
    return function() {
        r()
    }
}
function gx(e, t, n) {
    if (!(`performance`in t))
        return function() {}
        ;
    var r = Object.assign({}, tx.recordHeaders, n.recordHeaders || {})
      , i = Object.assign({}, tx.recordBodyUrls, n.recordBodyUrls || {});
    n = Object.assign({}, n, {
        recordHeaders: r,
        recordBodyUrls: i
    });
    var a = Object.assign({}, tx, n)
      , o = function(t) {
        var n = t.requests.filter(function(e) {
            return !my(e.url, a.ignoreRequestUrls || []) && !a.ignoreRequestFn(e)
        });
        (n.length > 0 || t.isInitial) && e(Object.assign({}, t, {
            requests: n
        }))
    }
      , s = cx(o, t, a)
      , c = mx(o, t, a)
      , l = hx(o, t, a);
    return function() {
        s(),
        c(),
        l()
    }
}
var _x = `rrweb/network@1.mp`
  , vx = function(e) {
    return {
        name: _x,
        observer: gx,
        options: e
    }
}
  , yx = Gv(`recorder`)
  , bx = T.CompressionStream
  , xx = {
    batch_size: 1e3,
    batch_flush_interval_ms: 10 * 1e3,
    batch_request_timeout_ms: 90 * 1e3,
    batch_autostart: !0
}
  , Sx = new Set([z.MouseMove, z.MouseInteraction, z.Scroll, z.ViewportResize, z.Input, z.TouchMove, z.MediaInteraction, z.Drag, z.Selection]);
function Cx(e) {
    return e.type === R.IncrementalSnapshot && Sx.has(e.data.source)
}
var wx = function(e) {
    this._mixpanel = e.mixpanelInstance,
    this._onIdleTimeout = e.onIdleTimeout || py,
    this._onMaxLengthReached = e.onMaxLengthReached || py,
    this._onBatchSent = e.onBatchSent || py,
    this._rrwebRecord = e.rrwebRecord || null,
    this._stopRecording = null,
    this.replayId = e.replayId,
    this.batchStartUrl = e.batchStartUrl || null,
    this.replayStartUrl = e.replayStartUrl || null,
    this.idleExpires = e.idleExpires || null,
    this.maxExpires = e.maxExpires || null,
    this.replayStartTime = e.replayStartTime || null,
    this.lastEventTimestamp = e.lastEventTimestamp || null,
    this.seqNo = e.seqNo || 0,
    this.idleTimeoutId = null,
    this.maxTimeoutId = null,
    this.recordMaxMs = Tv,
    this.recordMinMs = 0;
    var t = Zv(e.sharedLockStorage, !0) && !this.getConfig(`disable_persistence`);
    this.batcherKey = `__mprec_` + this.getConfig(`name`) + `_` + this.getConfig(`token`) + `_` + this.replayId,
    this.queueStorage = new Cy(yy),
    this.batcher = new Jy(this.batcherKey,{
        errorReporter: this.reportError.bind(this),
        flushOnlyOnInterval: !0,
        libConfig: xx,
        sendRequestFunc: this.flushEventsWithOptOut.bind(this),
        queueStorage: this.queueStorage,
        sharedLockStorage: e.sharedLockStorage,
        usePersistence: t,
        stopAllBatchingFunc: this.stopRecording.bind(this),
        enqueueThrottleMs: Xy,
        sharedLockTimeoutMS: 10 * 1e3
    })
};
wx.prototype.getUserIdInfo = function() {
    if (this.finalFlushUserIdInfo)
        return this.finalFlushUserIdInfo;
    var e = {
        distinct_id: String(this._mixpanel.get_distinct_id())
    }
      , t = this._mixpanel.get_property(`$device_id`);
    t && (e.$device_id = t);
    var n = this._mixpanel.get_property(`$user_id`);
    return n && (e.$user_id = n),
    e
}
,
wx.prototype.unloadPersistedData = function() {
    return this.batcher.stop(),
    this.queueStorage.init().catch(function() {
        this.reportError(`Error initializing IndexedDB storage for unloading persisted data.`)
    }
    .bind(this)).then(function() {
        return this.getDurationMs() < this._getRecordMinMs() ? this.queueStorage.removeItem(this.batcherKey) : this.batcher.flush().then(function() {
            return this.queueStorage.removeItem(this.batcherKey)
        }
        .bind(this))
    }
    .bind(this))
}
,
wx.prototype.getConfig = function(e) {
    return this._mixpanel.get_config(e)
}
,
wx.prototype.get_config = function(e) {
    return this.getConfig(e)
}
,
wx.prototype.startRecording = function(e) {
    if (this._rrwebRecord === null) {
        this.reportError(`rrweb record function not provided. `);
        return
    }
    if (this._stopRecording !== null) {
        yx.log(`Recording already in progress, skipping startRecording.`);
        return
    }
    this.recordMaxMs = this.getConfig(`record_max_ms`),
    this.recordMaxMs > Tv && (this.recordMaxMs = Tv,
    yx.critical(`record_max_ms cannot be greater than ` + Tv + `ms. Capping value.`)),
    this.maxExpires ||= new Date().getTime() + this.recordMaxMs,
    this.recordMinMs = this._getRecordMinMs(),
    this.replayStartTime || (this.replayStartTime = new Date().getTime(),
    this.batchStartUrl = G.info.currentUrl(),
    this.replayStartUrl = G.info.currentUrl()),
    e || this.recordMinMs > 0 ? this.batcher.stop() : this.batcher.start();
    var t = function() {
        clearTimeout(this.idleTimeoutId);
        var e = this.getConfig(`record_idle_timeout_ms`);
        this.idleTimeoutId = setTimeout(this._onIdleTimeout, e),
        this.idleExpires = new Date().getTime() + e
    }
    .bind(this);
    t();
    var n = this.getConfig(`record_block_selector`);
    (n === `` || n === null) && (n = void 0);
    var r = Yb(this._mixpanel)
      , i = [];
    if (this.getConfig(`record_network`)) {
        var a = this.getConfig(`record_network_options`) || {}
          , o = (a.ignoreRequestUrls || []).slice();
        o.push(this._getApiRoute()),
        a.ignoreRequestUrls = o,
        i.push(vx(a))
    }
    this.getConfig(`record_console`) && i.push(sv({
        stringifyOptions: {
            stringLengthLimit: 1e3,
            numOfKeysLimit: 50,
            depthOfLimit: 2
        }
    }));
    try {
        this._stopRecording = this._rrwebRecord({
            emit: function(e) {
                if (this.idleExpires && this.idleExpires < e.timestamp) {
                    this._onIdleTimeout();
                    return
                }
                Cx(e) && (this.batcher.stopped && new Date().getTime() - this.replayStartTime >= this.recordMinMs && this.batcher.start(),
                t()),
                this.__enqueuePromise = this.batcher.enqueue(e),
                (this.lastEventTimestamp === null || e.timestamp > this.lastEventTimestamp) && (this.lastEventTimestamp = e.timestamp)
            }
            .bind(this),
            blockClass: this.getConfig(`record_block_class`),
            blockSelector: n,
            collectFonts: this.getConfig(`record_collect_fonts`),
            dataURLOptions: {
                type: `image/webp`,
                quality: .6
            },
            maskAllInputs: !0,
            maskTextSelector: `*`,
            maskInputFn: this._getMaskFn(Zb, r),
            maskTextFn: this._getMaskFn(Qb, r),
            recordCanvas: this.getConfig(`record_canvas`),
            sampling: {
                canvas: 15
            },
            plugins: i
        })
    } catch (e) {
        this.reportError(`Unexpected error when starting rrweb recording.`, e)
    }
    if (typeof this._stopRecording != `function`) {
        this.reportError(`rrweb failed to start, skipping this recording.`),
        this._stopRecording = null,
        this.stopRecording();
        return
    }
    var s = this.maxExpires - new Date().getTime();
    this.maxTimeoutId = setTimeout(this._onMaxLengthReached.bind(this), s)
}
,
wx.prototype.stopRecording = function(e) {
    if (this.finalFlushUserIdInfo = this.getUserIdInfo(),
    !this.isRrwebStopped()) {
        try {
            this._stopRecording()
        } catch (e) {
            this.reportError(`Error with rrweb stopRecording`, e)
        }
        this._stopRecording = null
    }
    var t;
    return this.batcher.stopped ? t = this.batcher.clear() : e || (t = this.batcher.flush()),
    this.batcher.stop(),
    clearTimeout(this.idleTimeoutId),
    clearTimeout(this.maxTimeoutId),
    t
}
,
wx.prototype.isRrwebStopped = function() {
    return this._stopRecording === null
}
,
wx.prototype.flushEventsWithOptOut = function(e, t, n) {
    var r = function(e) {
        e === 0 && (this.stopRecording(),
        n({
            error: `Tracking has been opted out, stopping recording.`
        }))
    }
    .bind(this);
    this._flushEvents(e, t, n, r)
}
,
wx.prototype.serialize = function() {
    var e;
    try {
        e = this._mixpanel.get_tab_id()
    } catch (t) {
        this.reportError(`Error getting tab ID for serialization `, t),
        e = null
    }
    return {
        replayId: this.replayId,
        seqNo: this.seqNo,
        replayStartTime: this.replayStartTime,
        batchStartUrl: this.batchStartUrl,
        replayStartUrl: this.replayStartUrl,
        lastEventTimestamp: this.lastEventTimestamp,
        idleExpires: this.idleExpires,
        maxExpires: this.maxExpires,
        tabId: e
    }
}
,
wx.deserialize = function(e, t) {
    return new wx(G.extend({}, t, {
        replayId: e.replayId,
        batchStartUrl: e.batchStartUrl,
        replayStartUrl: e.replayStartUrl,
        idleExpires: e.idleExpires,
        maxExpires: e.maxExpires,
        replayStartTime: e.replayStartTime,
        lastEventTimestamp: e.lastEventTimestamp,
        seqNo: e.seqNo,
        sharedLockStorage: t.sharedLockStorage
    }))
}
,
wx.prototype._getApiRoute = function() {
    return this.getConfig(`api_routes`).record
}
,
wx.prototype._sendRequest = function(e, t, n, r) {
    var i = function(t, n) {
        t.status === 200 && this.replayId === e && (this.seqNo++,
        this.batchStartUrl = G.info.currentUrl()),
        this._onBatchSent(),
        r({
            status: 0,
            httpStatusCode: t.status,
            responseBody: n,
            retryAfter: t.headers.get(`Retry-After`)
        })
    }
    .bind(this)
      , a = this._mixpanel.get_api_host && this._mixpanel.get_api_host(`record`) || this.getConfig(`api_host`);
    T.fetch(a + `/` + this._getApiRoute() + `?` + new URLSearchParams(t), {
        method: `POST`,
        headers: {
            Authorization: `Basic ` + btoa(this.getConfig(`token`) + `:`),
            "Content-Type": `application/octet-stream`
        },
        body: n
    }).then(function(e) {
        e.json().then(function(t) {
            i(e, t)
        }).catch(function(e) {
            r({
                error: e
            })
        })
    }).catch(function(e) {
        r({
            error: e,
            httpStatusCode: 0
        })
    })
}
,
wx.prototype._flushEvents = ky(function(e, t, n) {
    var r = e.length;
    if (r > 0) {
        for (var i = this.replayId, a = 1 / 0, o = -1 / 0, s = !1, c = 0; c < r; c++)
            a = Math.min(a, e[c].timestamp),
            o = Math.max(o, e[c].timestamp),
            e[c].type === R.FullSnapshot && (s = !0);
        if (this.seqNo === 0) {
            if (!s) {
                n({
                    error: `First batch does not contain a full snapshot. Aborting recording.`
                }),
                this.stopRecording(!0);
                return
            }
            this.replayStartTime = a
        } else
            this.replayStartTime ||= (this.reportError(`Replay start time not set but seqNo is not 0. Using current batch start time as a fallback.`),
            a);
        var l = o - this.replayStartTime
          , u = {
            $current_url: this.batchStartUrl,
            $lib_version: Kt.LIB_VERSION,
            batch_start_time: a / 1e3,
            mp_lib: `web`,
            replay_id: i,
            replay_length_ms: l,
            replay_start_time: this.replayStartTime / 1e3,
            replay_start_url: this.replayStartUrl,
            seq: this.seqNo
        }
          , d = JSON.stringify(e);
        if (Object.assign(u, this.getUserIdInfo()),
        _y(Lv, Pv.vendor, Fv)) {
            var f = new Blob([d],{
                type: `application/json`
            }).stream().pipeThrough(new bx(`gzip`));
            new Response(f).blob().then(function(e) {
                u.format = `gzip`,
                this._sendRequest(i, u, e, n)
            }
            .bind(this))
        } else
            u.format = `body`,
            this._sendRequest(i, u, d, n)
    }
}),
wx.prototype.reportError = function(e, t) {
    yx.error.apply(yx.error, arguments);
    try {
        !t && !(e instanceof Error) && (e = Error(e)),
        this.getConfig(`error_reporter`)(e, t)
    } catch (e) {
        yx.error(e)
    }
}
,
wx.prototype.getDurationMs = function() {
    return this.replayStartTime === null ? 0 : this.lastEventTimestamp === null ? new Date().getTime() - this.replayStartTime : this.lastEventTimestamp - this.replayStartTime
}
,
wx.prototype._getRecordMinMs = function() {
    var e = this.getConfig(`record_min_ms`);
    return e > Ev ? (yx.critical(`record_min_ms cannot be greater than ` + Ev + `ms. Capping value.`),
    Ev) : e
}
,
wx.prototype._getMaskFn = function(e, t) {
    return function(n, r) {
        if (!n.trim().length)
            return ``;
        var i = !0;
        try {
            i = e(r, t)
        } catch (e) {
            this.reportError(`Error checking if text should be masked, defaulting to masked`, e)
        }
        if (i) {
            var a = Math.min(n.length, 1e4);
            return `*`.repeat(a)
        } else
            return n
    }
    .bind(this)
}
;
var Tx = function(e) {
    this.idb = new Cy(by),
    this.errorReporter = e.errorReporter,
    this.mixpanelInstance = e.mixpanelInstance,
    this.sharedLockStorage = e.sharedLockStorage
};
Tx.prototype.isPersistenceEnabled = function() {
    return !this.mixpanelInstance.get_config(`disable_persistence`)
}
,
Tx.prototype.handleError = function(e) {
    this.errorReporter(`IndexedDB error: `, e)
}
,
Tx.prototype.setActiveRecording = function(e) {
    if (!this.isPersistenceEnabled())
        return U.resolve();
    var t = e.tabId;
    return t ? this.idb.init().then(function() {
        return this.idb.setItem(t, e)
    }
    .bind(this)).catch(this.handleError.bind(this)) : U.resolve()
}
,
Tx.prototype.getActiveRecording = function() {
    return this.isPersistenceEnabled() ? this.idb.init().then(function() {
        return this.idb.getItem(this.mixpanelInstance.get_tab_id())
    }
    .bind(this)).then(function(e) {
        return Yy(e) ? null : e
    }
    .bind(this)).catch(this.handleError.bind(this)) : U.resolve(null)
}
,
Tx.prototype.clearActiveRecording = function() {
    return this.isPersistenceEnabled() ? this.markActiveRecordingExpired() : this.deleteActiveRecording()
}
,
Tx.prototype.markActiveRecordingExpired = function() {
    return this.getActiveRecording().then(function(e) {
        if (e)
            return e.maxExpires = 0,
            this.setActiveRecording(e)
    }
    .bind(this)).catch(this.handleError.bind(this))
}
,
Tx.prototype.deleteActiveRecording = function() {
    return this.idb.isInitialized() ? this.idb.removeItem(this.mixpanelInstance.get_tab_id()).catch(this.handleError.bind(this)) : U.resolve()
}
,
Tx.prototype.flushInactiveRecordings = function() {
    return this.isPersistenceEnabled() ? this.idb.init().then(function() {
        return this.idb.getAll()
    }
    .bind(this)).then(function(e) {
        var t = e.filter(function(e) {
            return Yy(e)
        }).map(function(e) {
            return wx.deserialize(e, {
                mixpanelInstance: this.mixpanelInstance,
                sharedLockStorage: this.sharedLockStorage
            }).unloadPersistedData().then(function() {
                return this.idb.removeItem(e.tabId)
            }
            .bind(this)).catch(this.handleError.bind(this))
        }
        .bind(this));
        return U.all(t)
    }
    .bind(this)).catch(this.handleError.bind(this)) : U.resolve([])
}
;
var Ex = Gv(`recorder`)
  , Dx = function(e, t, n) {
    this.mixpanelInstance = e,
    this.rrwebRecord = t || Mp,
    this.sharedLockStorage = n,
    this.recordingRegistry = new Tx({
        mixpanelInstance: this.mixpanelInstance,
        errorReporter: Ex.error,
        sharedLockStorage: n
    }),
    this._flushInactivePromise = this.recordingRegistry.flushInactiveRecordings(),
    this.activeRecording = null,
    this.stopRecordingInProgress = !1
};
Dx.prototype.startRecording = function(e) {
    if (e ||= {},
    this.activeRecording && !this.activeRecording.isRrwebStopped()) {
        Ex.log(`Recording already in progress, skipping startRecording.`);
        return
    }
    var t = function() {
        Ex.log(`Idle timeout reached, restarting recording.`),
        this.resetRecording()
    }
    .bind(this)
      , n = function() {
        Ex.log(`Max recording length reached, stopping recording.`),
        this.resetRecording()
    }
    .bind(this)
      , r = function() {
        this.recordingRegistry.setActiveRecording(this.activeRecording.serialize()),
        this.__flushPromise = this.activeRecording.batcher._flushPromise
    }
    .bind(this)
      , i = {
        mixpanelInstance: this.mixpanelInstance,
        onBatchSent: r,
        onIdleTimeout: t,
        onMaxLengthReached: n,
        replayId: G.UUID(),
        rrwebRecord: this.rrwebRecord,
        sharedLockStorage: this.sharedLockStorage
    };
    return e.activeSerializedRecording ? this.activeRecording = wx.deserialize(e.activeSerializedRecording, i) : this.activeRecording = new wx(i),
    this.activeRecording.startRecording(e.shouldStopBatcher),
    this.recordingRegistry.setActiveRecording(this.activeRecording.serialize())
}
,
Dx.prototype.stopRecording = function() {
    return this.stopRecordingInProgress = !0,
    this._stopCurrentRecording(!1, !0).then(function() {
        return this.recordingRegistry.clearActiveRecording()
    }
    .bind(this)).then(function() {
        this.stopRecordingInProgress = !1
    }
    .bind(this))
}
,
Dx.prototype.pauseRecording = function() {
    return this._stopCurrentRecording(!1)
}
,
Dx.prototype._stopCurrentRecording = function(e, t) {
    if (this.activeRecording) {
        var n = this.activeRecording.stopRecording(e);
        return t && (this.activeRecording = null),
        n
    }
    return U.resolve()
}
,
Dx.prototype.resumeRecording = function(e) {
    return this.activeRecording && this.activeRecording.isRrwebStopped() ? (this.activeRecording.startRecording(!1),
    U.resolve(null)) : this.recordingRegistry.getActiveRecording().then(function(t) {
        return t && !this.stopRecordingInProgress ? this.startRecording({
            activeSerializedRecording: t
        }) : e ? this.startRecording({
            shouldStopBatcher: !1
        }) : (Ex.log(`No resumable recording found.`),
        null)
    }
    .bind(this))
}
,
Dx.prototype.resetRecording = function() {
    this.stopRecording(),
    this.startRecording({
        shouldStopBatcher: !0
    })
}
,
Dx.prototype.isRecording = function() {
    return this.activeRecording && !this.activeRecording.isRrwebStopped()
}
,
Dx.prototype.getActiveReplayId = function() {
    return this.isRecording() ? this.activeRecording.replayId : null
}
,
Object.defineProperty(Dx.prototype, "replayId", {
    get: function() {
        return this.getActiveReplayId()
    }
}),
T[Jt] = Dx;
function Ox(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, `default`) ? e.default : e
}
var kx = {
    exports: {}
}, Ax = kx.exports, jx;
function Mx() {
    return jx ? kx.exports : (jx = 1,
    (function(e, t) {
        (function(t, n) {
            e.exports = n()
        }
        )(Ax, function() {
            Array.isArray || (Array.isArray = function(e) {
                return Object.prototype.toString.call(e) === `[object Array]`
            }
            );
            function e(e) {
                for (var t = [], n = 0, r = e.length; n < r; n++)
                    t.indexOf(e[n]) === -1 && t.push(e[n]);
                return t
            }
            var t = {}
              , n = {
                "==": function(e, t) {
                    return e == t
                },
                "===": function(e, t) {
                    return e === t
                },
                "!=": function(e, t) {
                    return e != t
                },
                "!==": function(e, t) {
                    return e !== t
                },
                ">": function(e, t) {
                    return e > t
                },
                ">=": function(e, t) {
                    return e >= t
                },
                "<": function(e, t, n) {
                    return n === void 0 ? e < t : e < t && t < n
                },
                "<=": function(e, t, n) {
                    return n === void 0 ? e <= t : e <= t && t <= n
                },
                "!!": function(e) {
                    return t.truthy(e)
                },
                "!": function(e) {
                    return !t.truthy(e)
                },
                "%": function(e, t) {
                    return e % t
                },
                log: function(e) {
                    return e
                },
                in: function(e, t) {
                    return !t || t.indexOf === void 0 ? !1 : t.indexOf(e) !== -1
                },
                cat: function() {
                    return Array.prototype.join.call(arguments, ``)
                },
                substr: function(e, t, n) {
                    if (n < 0) {
                        var r = String(e).substr(t);
                        return r.substr(0, r.length + n)
                    }
                    return String(e).substr(t, n)
                },
                "+": function() {
                    return Array.prototype.reduce.call(arguments, function(e, t) {
                        return parseFloat(e, 10) + parseFloat(t, 10)
                    }, 0)
                },
                "*": function() {
                    return Array.prototype.reduce.call(arguments, function(e, t) {
                        return parseFloat(e, 10) * parseFloat(t, 10)
                    })
                },
                "-": function(e, t) {
                    return t === void 0 ? -e : e - t
                },
                "/": function(e, t) {
                    return e / t
                },
                min: function() {
                    return Math.min.apply(this, arguments)
                },
                max: function() {
                    return Math.max.apply(this, arguments)
                },
                merge: function() {
                    return Array.prototype.reduce.call(arguments, function(e, t) {
                        return e.concat(t)
                    }, [])
                },
                var: function(e, t) {
                    var n = t === void 0 ? null : t
                      , r = this;
                    if (e === void 0 || e === `` || e === null)
                        return r;
                    for (var i = String(e).split(`.`), a = 0; a < i.length; a++)
                        if (r == null || (r = r[i[a]],
                        r === void 0))
                            return n;
                    return r
                },
                missing: function() {
                    for (var e = [], n = Array.isArray(arguments[0]) ? arguments[0] : arguments, r = 0; r < n.length; r++) {
                        var i = n[r]
                          , a = t.apply({
                            var: i
                        }, this);
                        (a === null || a === ``) && e.push(i)
                    }
                    return e
                },
                missing_some: function(e, n) {
                    var r = t.apply({
                        missing: n
                    }, this);
                    return n.length - r.length >= e ? [] : r
                }
            };
            return t.is_logic = function(e) {
                return typeof e == `object` && !!e && !Array.isArray(e) && Object.keys(e).length === 1
            }
            ,
            t.truthy = function(e) {
                return Array.isArray(e) && e.length === 0 ? !1 : !!e
            }
            ,
            t.get_operator = function(e) {
                return Object.keys(e)[0]
            }
            ,
            t.get_values = function(e) {
                return e[t.get_operator(e)]
            }
            ,
            t.apply = function(e, r) {
                if (Array.isArray(e))
                    return e.map(function(e) {
                        return t.apply(e, r)
                    });
                if (!t.is_logic(e))
                    return e;
                var i = t.get_operator(e), a = e[i], o, s, c, l, u;
                if (Array.isArray(a) || (a = [a]),
                i === `if` || i == `?:`) {
                    for (o = 0; o < a.length - 1; o += 2)
                        if (t.truthy(t.apply(a[o], r)))
                            return t.apply(a[o + 1], r);
                    return a.length === o + 1 ? t.apply(a[o], r) : null
                } else if (i === `and`) {
                    for (o = 0; o < a.length; o += 1)
                        if (s = t.apply(a[o], r),
                        !t.truthy(s))
                            return s;
                    return s
                } else if (i === `or`) {
                    for (o = 0; o < a.length; o += 1)
                        if (s = t.apply(a[o], r),
                        t.truthy(s))
                            return s;
                    return s
                } else if (i === `filter`)
                    return l = t.apply(a[0], r),
                    c = a[1],
                    Array.isArray(l) ? l.filter(function(e) {
                        return t.truthy(t.apply(c, e))
                    }) : [];
                else if (i === `map`)
                    return l = t.apply(a[0], r),
                    c = a[1],
                    Array.isArray(l) ? l.map(function(e) {
                        return t.apply(c, e)
                    }) : [];
                else if (i === `reduce`)
                    return l = t.apply(a[0], r),
                    c = a[1],
                    u = a[2] === void 0 ? null : t.apply(a[2], r),
                    Array.isArray(l) ? l.reduce(function(e, n) {
                        return t.apply(c, {
                            current: n,
                            accumulator: e
                        })
                    }, u) : u;
                else if (i === `all`) {
                    if (l = t.apply(a[0], r),
                    c = a[1],
                    !Array.isArray(l) || !l.length)
                        return !1;
                    for (o = 0; o < l.length; o += 1)
                        if (!t.truthy(t.apply(c, l[o])))
                            return !1;
                    return !0
                } else if (i === `none`) {
                    if (l = t.apply(a[0], r),
                    c = a[1],
                    !Array.isArray(l) || !l.length)
                        return !0;
                    for (o = 0; o < l.length; o += 1)
                        if (t.truthy(t.apply(c, l[o])))
                            return !1;
                    return !0
                } else if (i === `some`) {
                    if (l = t.apply(a[0], r),
                    c = a[1],
                    !Array.isArray(l) || !l.length)
                        return !1;
                    for (o = 0; o < l.length; o += 1)
                        if (t.truthy(t.apply(c, l[o])))
                            return !0;
                    return !1
                }
                if (a = a.map(function(e) {
                    return t.apply(e, r)
                }),
                n.hasOwnProperty(i) && typeof n[i] == `function`)
                    return n[i].apply(r, a);
                if (i.indexOf(`.`) > 0) {
                    var d = String(i).split(`.`)
                      , f = n;
                    for (o = 0; o < d.length; o++) {
                        if (!f.hasOwnProperty(d[o]))
                            throw Error(`Unrecognized operation ` + i + ` (failed at ` + d.slice(0, o + 1).join(`.`) + `)`);
                        f = f[d[o]]
                    }
                    return f.apply(r, a)
                }
                throw Error(`Unrecognized operation ` + i)
            }
            ,
            t.uses_data = function(n) {
                var r = [];
                if (t.is_logic(n)) {
                    var i = t.get_operator(n)
                      , a = n[i];
                    Array.isArray(a) || (a = [a]),
                    i === `var` ? r.push(a[0]) : a.forEach(function(e) {
                        r.push.apply(r, t.uses_data(e))
                    })
                }
                return e(r)
            }
            ,
            t.add_operation = function(e, t) {
                n[e] = t
            }
            ,
            t.rm_operation = function(e) {
                delete n[e]
            }
            ,
            t.rule_like = function(e, n) {
                if (n === e || n === `@`)
                    return !0;
                if (n === `number`)
                    return typeof e == `number`;
                if (n === `string`)
                    return typeof e == `string`;
                if (n === `array`)
                    return Array.isArray(e) && !t.is_logic(e);
                if (t.is_logic(n)) {
                    if (t.is_logic(e)) {
                        var r = t.get_operator(n)
                          , i = t.get_operator(e);
                        if (r === `@` || r === i)
                            return t.rule_like(t.get_values(e, !1), t.get_values(n, !1))
                    }
                    return !1
                }
                if (Array.isArray(n))
                    if (Array.isArray(e)) {
                        if (n.length !== e.length)
                            return !1;
                        for (var a = 0; a < n.length; a += 1)
                            if (!t.rule_like(e[a], n[a]))
                                return !1;
                        return !0
                    } else
                        return !1;
                return !1
            }
            ,
            t
        })
    }
    )(kx),
    kx.exports)
}
var Nx = Ox(Mx())
  , Px = function(e, t, n) {
    if (e !== n.event_name)
        return {
            matches: !1
        };
    var r = n.property_filters
      , i = !0;
    if (r && !G.isEmptyObject(r))
        try {
            i = Nx.apply(r, t || {})
        } catch (e) {
            return {
                matches: !1,
                error: e.toString()
            }
        }
    return {
        matches: i
    }
}
  , Fx = {};
Fx.eventMatchesCriteria = Px,
T[qt] = Promise.resolve(Fx);
var Ix = 30
  , Lx = 1e3
  , Rx = 4
  , zx = !1;
function Bx() {
    this.clicks = []
}
Bx.prototype.isRageClick = function(e, t) {
    t ||= {};
    var n = t.threshold_px || Ix
      , r = t.timeout_ms || Lx
      , i = t.click_count || Rx;
    if (t.interactive_elements_only || zx) {
        var a = Wb(e);
        if (!a || Hb(a))
            return !1
    }
    var o = Date.now()
      , s = e.pageX
      , c = e.pageY
      , l = this.clicks[this.clicks.length - 1];
    if (l && o - l.timestamp < r && Math.sqrt((s - l.x) ** 2 + (c - l.y) ** 2) < n) {
        if (this.clicks.push({
            x: s,
            y: c,
            timestamp: o
        }),
        this.clicks.length >= i)
            return this.clicks = [],
            !0
    } else
        this.clicks = [{
            x: s,
            y: c,
            timestamp: o
        }];
    return !1
}
;
function Vx(e, t) {
    this.changeCallback = e || function() {}
    ,
    this.observerConfig = t,
    this.observedShadowRoots = null,
    this.shadowObservers = []
}
Vx.prototype.getEventTarget = function(e) {
    if (this.observedShadowRoots)
        return Wb(e)
}
,
Vx.prototype.observeFromEvent = function(e) {
    if (this.observedShadowRoots)
        for (var t = Ub(e), n = 0; n < t.length; n++) {
            var r = t[n];
            r && r.shadowRoot && this.observeShadowRoot(r.shadowRoot)
        }
}
,
Vx.prototype.observeShadowRoot = function(e) {
    if (!(!this.observedShadowRoots || this.observedShadowRoots.has(e))) {
        var t = this;
        try {
            this.observedShadowRoots.add(e);
            var n = new window.MutationObserver(function() {
                t.changeCallback()
            }
            );
            n.observe(e, this.observerConfig),
            this.shadowObservers.push(n)
        } catch (e) {
            q.critical(`Error while observing shadow root`, e)
        }
    }
}
,
Vx.prototype.start = function() {
    if (!this.observedShadowRoots) {
        if (!Nb()) {
            q.critical(`Shadow DOM observation unavailable: WeakSet not supported`);
            return
        }
        this.observedShadowRoots = new WeakSet
    }
}
,
Vx.prototype.stop = function() {
    if (this.observedShadowRoots) {
        for (var e = 0; e < this.shadowObservers.length; e++)
            try {
                this.shadowObservers[e].disconnect()
            } catch (e) {
                q.critical(`Error while disconnecting shadow DOM observer`, e)
            }
        this.shadowObservers = [],
        this.observedShadowRoots = null
    }
}
;
var Hx = 500
  , Ux = [Zy, eb, sb, ob, cb]
  , Wx = [ib]
  , Gx = [$y]
  , Kx = {
    characterData: !0,
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: [`style`, `class`, `hidden`, `checked`, `selected`, `value`, `display`, `visibility`]
};
function qx(e) {
    this.eventListeners = [],
    this.mutationObserver = null,
    this.shadowDOMObserver = null,
    this.isTracking = !1,
    this.lastChangeEventTimestamp = 0,
    this.pendingClicks = [],
    this.onDeadClickCallback = e,
    this.processingActive = !1,
    this.processingTimeout = null
}
qx.prototype.addClick = function(e) {
    var t = this.shadowDOMObserver && this.shadowDOMObserver.getEventTarget(e);
    return t ||= e.target || e.srcElement,
    !t || Hb(t) ? !1 : (this.shadowDOMObserver && this.shadowDOMObserver.observeFromEvent(e),
    this.pendingClicks.push({
        element: t,
        event: e,
        timestamp: Date.now()
    }),
    !0)
}
,
qx.prototype.trackClick = function(e, t) {
    if (!this.isTracking)
        return !1;
    var n = this.addClick(e);
    return n && this.triggerProcessing(t),
    n
}
,
qx.prototype.getDeadClicks = function(e) {
    if (this.pendingClicks.length === 0)
        return [];
    var t = e.timeout_ms
      , n = Date.now()
      , r = this.pendingClicks.slice();
    this.pendingClicks = [];
    for (var i = [], a = 0; a < r.length; a++) {
        var o = r[a];
        n - o.timestamp >= t ? this.hasChangesAfter(o.timestamp) || i.push(o) : this.pendingClicks.push(o)
    }
    return i
}
,
qx.prototype.hasChangesAfter = function(e) {
    return this.lastChangeEventTimestamp >= e - 100
}
,
qx.prototype.recordChangeEvent = function() {
    this.lastChangeEventTimestamp = Date.now()
}
,
qx.prototype.triggerProcessing = function(e) {
    this.processingActive || (this.processingActive = !0,
    this.processRecursively(e))
}
,
qx.prototype.processRecursively = function(e) {
    if (!this.isTracking || !this.onDeadClickCallback) {
        this.processingActive = !1;
        return
    }
    var t = e.timeout_ms
      , n = this;
    this.processingTimeout = setTimeout(function() {
        if (n.processingActive) {
            for (var t = n.getDeadClicks(e), r = 0; r < t.length; r++)
                n.onDeadClickCallback(t[r].event);
            n.pendingClicks.length > 0 ? n.processRecursively(e) : n.processingActive = !1
        }
    }, t)
}
,
qx.prototype.startTracking = function() {
    if (!this.isTracking) {
        this.isTracking = !0;
        var e = this;
        Ux.forEach(function(t) {
            var n = function() {
                e.recordChangeEvent()
            };
            document.addEventListener(t, n, {
                capture: !0,
                passive: !0
            }),
            e.eventListeners.push({
                target: document,
                event: t,
                handler: n,
                options: {
                    capture: !0,
                    passive: !0
                }
            })
        }),
        Gx.forEach(function(t) {
            var n = function() {
                e.recordChangeEvent()
            };
            window.addEventListener(t, n),
            e.eventListeners.push({
                target: window,
                event: t,
                handler: n
            })
        }),
        Wx.forEach(function(t) {
            var n = function() {
                e.recordChangeEvent()
            };
            window.addEventListener(t, n, {
                passive: !0
            }),
            e.eventListeners.push({
                target: window,
                event: t,
                handler: n,
                options: {
                    passive: !0
                }
            })
        });
        var t = function() {
            e.recordChangeEvent()
        };
        if (document.addEventListener(`selectionchange`, t),
        e.eventListeners.push({
            target: document,
            event: `selectionchange`,
            handler: t
        }),
        window.MutationObserver)
            try {
                this.mutationObserver = new window.MutationObserver(function() {
                    e.recordChangeEvent()
                }
                ),
                this.mutationObserver.observe(document.body || document.documentElement, Kx)
            } catch (e) {
                q.critical(`Error while setting up mutation observer`, e)
            }
        if (window.customElements)
            try {
                this.shadowDOMObserver = new Vx(function() {
                    e.recordChangeEvent()
                }
                ,Kx),
                this.shadowDOMObserver.start()
            } catch (e) {
                q.critical(`Error while setting up shadow DOM observer`, e),
                this.shadowDOMObserver = null
            }
    }
}
,
qx.prototype.stopTracking = function() {
    if (this.isTracking) {
        this.isTracking = !1,
        this.pendingClicks = [],
        this.lastChangeEventTimestamp = 0,
        this.processingActive = !1,
        this.processingTimeout &&= (clearTimeout(this.processingTimeout),
        null);
        for (var e = 0; e < this.eventListeners.length; e++) {
            var t = this.eventListeners[e];
            try {
                t.target.removeEventListener(t.event, t.handler, t.options)
            } catch (e) {
                q.critical(`Error while removing event listener`, e)
            }
        }
        if (this.eventListeners = [],
        this.mutationObserver) {
            try {
                this.mutationObserver.disconnect()
            } catch (e) {
                q.critical(`Error while disconnecting mutation observer`, e)
            }
            this.mutationObserver = null
        }
        if (this.shadowDOMObserver) {
            try {
                this.shadowDOMObserver.stop()
            } catch (e) {
                q.critical(`Error while stopping shadow DOM observer`, e)
            }
            this.shadowDOMObserver = null
        }
    }
}
;
var Jx = `autocapture`
  , Yx = `track_pageview`
  , Xx = `full-url`
  , Zx = `url-with-path-and-query-string`
  , Qx = `url-with-path`
  , $x = `allow_element_callback`
  , eS = `allow_selectors`
  , tS = `allow_url_regexes`
  , nS = `block_attrs`
  , rS = `block_element_callback`
  , iS = `block_selectors`
  , aS = `block_url_regexes`
  , oS = `capture_extra_attrs`
  , sS = `capture_text_content`
  , cS = `scroll_capture_all`
  , lS = `scroll_depth_percent_checkpoints`
  , uS = `click`
  , dS = `dead_click`
  , fS = `input`
  , pS = `pageview`
  , mS = `rage_click`
  , hS = `scroll`
  , gS = `page_leave`
  , _S = `submit`
  , vS = {};
vS[eS] = [],
vS[tS] = [],
vS[nS] = [],
vS[rS] = null,
vS[iS] = [],
vS[aS] = [],
vS[oS] = [],
vS[sS] = !1,
vS[cS] = !1,
vS[lS] = [25, 50, 75, 100],
vS[uS] = !0,
vS[dS] = !0,
vS[fS] = !0,
vS[pS] = Xx,
vS[mS] = !0,
vS[hS] = !0,
vS[gS] = !1,
vS[_S] = !0;
var yS = {
    $mp_autocapture: !0
}
  , bS = `$mp_click`
  , xS = `$mp_dead_click`
  , SS = `$mp_input_change`
  , CS = `$mp_rage_click`
  , wS = `$mp_scroll`
  , TS = `$mp_submit`
  , ES = `$mp_page_leave`
  , DS = function(e) {
    this.mp = e,
    this.maxScrollViewDepth = 0,
    this.hasTrackedScrollSession = !1,
    this.previousScrollHeight = 0
};
DS.prototype.init = function() {
    if (!Mb()) {
        q.critical(`Autocapture unavailable: missing required DOM APIs`);
        return
    }
    this.initPageListeners(),
    this.initPageviewTracking(),
    this.initClickTracking(),
    this.initDeadClickTracking(),
    this.initInputTracking(),
    this.initScrollTracking(),
    this.initSubmitTracking(),
    this.initRageClickTracking(),
    this.initPageLeaveTracking()
}
,
DS.prototype.getFullConfig = function() {
    var e = this.mp.get_config(Jx);
    return e ? G.isObject(e) ? G.extend({}, vS, e) : vS : {}
}
,
DS.prototype.getConfig = function(e) {
    return this.getFullConfig()[e]
}
,
DS.prototype.currentUrlBlocked = function() {
    var e = G.info.currentUrl()
      , t = this.getConfig(tS) || [];
    if (t.length)
        try {
            return !my(e, t)
        } catch (e) {
            return q.critical(`Error while checking block URL regexes: `, e),
            !0
        }
    var n = this.getConfig(aS) || [];
    if (!n || !n.length)
        return !1;
    try {
        return my(e, n)
    } catch (e) {
        return q.critical(`Error while checking block URL regexes: `, e),
        !0
    }
}
,
DS.prototype.pageviewTrackingConfig = function() {
    return this.mp.get_config(Jx) ? this.getConfig(pS) : this.mp.get_config(Yx)
}
,
DS.prototype.trackDomEvent = function(e, t) {
    if (!this.currentUrlBlocked()) {
        var n = this.mp.is_recording_heatmap_data() && (t === bS && !this.getConfig(uS) || t === CS && !this._getClickTrackingConfig(mS) || t === xS && !this._getClickTrackingConfig(dS))
          , r = wb(e, {
            allowElementCallback: this.getConfig($x),
            allowSelectors: this.getConfig(eS),
            blockAttrs: this.getConfig(nS),
            blockElementCallback: this.getConfig(rS),
            blockSelectors: this.getConfig(iS),
            captureExtraAttrs: this.getConfig(oS),
            captureTextContent: this.getConfig(sS),
            capturedForHeatMap: n
        });
        r && (G.extend(r, yS),
        this.mp.track(t, r))
    }
}
,
DS.prototype.initPageListeners = function() {
    if (T.removeEventListener(rb, this.listenerPopstate),
    T.removeEventListener($y, this.listenerHashchange),
    !(!this.pageviewTrackingConfig() && !this.getConfig(gS) && !this.mp.get_config(`record_heatmap_data`))) {
        this.listenerPopstate = function() {
            T.dispatchEvent(new Event(nb))
        }
        ,
        this.listenerHashchange = function() {
            T.dispatchEvent(new Event(nb))
        }
        ,
        T.addEventListener(rb, this.listenerPopstate),
        T.addEventListener($y, this.listenerHashchange);
        var e = T.history.pushState;
        typeof e == `function` && (T.history.pushState = function(t, n, r) {
            e.call(T.history, t, n, r),
            T.dispatchEvent(new Event(nb))
        }
        );
        var t = T.history.replaceState;
        typeof t == `function` && (T.history.replaceState = function(e, n, r) {
            t.call(T.history, e, n, r),
            T.dispatchEvent(new Event(nb))
        }
        )
    }
}
,
DS.prototype._getClickTrackingConfig = function(e) {
    var t = this.getConfig(e);
    return t ? t === !0 ? {} : typeof t == `object` ? t : {} : null
}
,
DS.prototype._trackPageLeave = function(e, t, n) {
    if (!this.hasTrackedScrollSession && !(!this.getConfig(gS) && !this.mp.is_recording_heatmap_data())) {
        this.hasTrackedScrollSession = !0;
        var r = Math.max(W.documentElement.clientHeight, T.innerHeight || 0)
          , i = Math.round(Math.max(this.maxScrollViewDepth - r, 0) / (n - r) * 100)
          , a = Math.round(r / n * 100);
        n <= r && (i = 100,
        a = 100);
        var o = G.extend({
            $max_scroll_view_depth: this.maxScrollViewDepth,
            $max_scroll_percentage: i,
            $fold_line_percentage: a,
            $scroll_height: n,
            $event_type: e.type,
            $current_url: t || G.info.currentUrl(),
            $viewportHeight: r,
            $viewportWidth: Math.max(W.documentElement.clientWidth, T.innerWidth || 0),
            $captured_for_heatmap: this.mp.is_recording_heatmap_data()
        }, yS);
        this.mp.track(ES, o, {
            transport: `sendBeacon`
        })
    }
}
,
DS.prototype._initScrollDepthTracking = function() {
    if (T.removeEventListener(ab, this.listenerScrollDepth),
    T.removeEventListener(ib, this.listenerScrollDepth),
    this.mp.get_config(`record_heatmap_data`)) {
        q.log(`Initializing scroll depth tracking`),
        this.maxScrollViewDepth = Math.max(W.documentElement.clientHeight, T.innerHeight || 0);
        var e = Rb(function() {
            if (!this.currentUrlBlocked()) {
                var e = Math.max(W.documentElement.clientHeight, T.innerHeight || 0) + T.scrollY;
                e > this.maxScrollViewDepth && (this.maxScrollViewDepth = e),
                this.previousScrollHeight = W.body.scrollHeight
            }
        }
        .bind(this));
        this.listenerScrollDepth = e.listener,
        T.addEventListener(e.eventType, this.listenerScrollDepth)
    }
}
,
DS.prototype.initClickTracking = function() {
    T.removeEventListener(Qy, this.listenerClick),
    !(!this.getConfig(uS) && !this.mp.get_config(`record_heatmap_data`)) && (q.log(`Initializing click tracking`),
    this.listenerClick = function(e) {
        !this.getConfig(uS) && !this.mp.is_recording_heatmap_data() || this.trackDomEvent(e, bS)
    }
    .bind(this),
    T.addEventListener(Qy, this.listenerClick))
}
,
DS.prototype.initDeadClickTracking = function() {
    if (!this._getClickTrackingConfig(dS) && !this.mp.get_config(`record_heatmap_data`)) {
        this.stopDeadClickTracking();
        return
    }
    q.log(`Initializing dead click tracking`),
    this._deadClickTracker || (this._deadClickTracker = new qx(function(e) {
        this.trackDomEvent(e, xS)
    }
    .bind(this)),
    this._deadClickTracker.startTracking()),
    this.listenerDeadClick || (this.listenerDeadClick = function(e) {
        var t = this._getClickTrackingConfig(dS);
        if (!(!t && !this.mp.is_recording_heatmap_data()) && !this.currentUrlBlocked()) {
            var n = t || {};
            n.timeout_ms ||= Hx,
            this._deadClickTracker.trackClick(e, n)
        }
    }
    .bind(this),
    T.addEventListener(Qy, this.listenerDeadClick))
}
,
DS.prototype.initInputTracking = function() {
    T.removeEventListener(Zy, this.listenerChange),
    this.getConfig(fS) && (q.log(`Initializing input tracking`),
    this.listenerChange = function(e) {
        this.getConfig(fS) && this.trackDomEvent(e, SS)
    }
    .bind(this),
    T.addEventListener(Zy, this.listenerChange))
}
,
DS.prototype.initPageviewTracking = function() {
    if (T.removeEventListener(nb, this.listenerLocationchange),
    this.pageviewTrackingConfig()) {
        q.log(`Initializing pageview tracking`);
        var e = ``
          , t = !1;
        this.currentUrlBlocked() || (t = this.mp.track_pageview(yS)),
        t && (e = G.info.currentUrl()),
        this.listenerLocationchange = Kv(function() {
            if (!this.currentUrlBlocked()) {
                var t = G.info.currentUrl()
                  , n = !1
                  , r = t.split(`#`)[0].split(`?`)[0] !== e.split(`#`)[0].split(`?`)[0]
                  , i = this.pageviewTrackingConfig();
                i === Xx ? n = t !== e : i === Zx ? n = t.split(`#`)[0] !== e.split(`#`)[0] : i === Qx && (n = r),
                n && (this.mp.track_pageview(yS) && (e = t),
                r && (this.lastScrollCheckpoint = 0,
                q.log(`Path change: re-initializing scroll depth checkpoints`)))
            }
        }
        .bind(this)),
        T.addEventListener(nb, this.listenerLocationchange)
    }
}
,
DS.prototype.initRageClickTracking = function() {
    T.removeEventListener(Qy, this.listenerRageClick),
    !(!this._getClickTrackingConfig(mS) && !this.mp.get_config(`record_heatmap_data`)) && (q.log(`Initializing rage click tracking`),
    this._rageClickTracker ||= new Bx,
    this.listenerRageClick = function(e) {
        var t = this._getClickTrackingConfig(mS);
        !t && !this.mp.is_recording_heatmap_data() || this.currentUrlBlocked() || this._rageClickTracker.isRageClick(e, t) && this.trackDomEvent(e, CS)
    }
    .bind(this),
    T.addEventListener(Qy, this.listenerRageClick))
}
,
DS.prototype.initScrollTracking = function() {
    if (T.removeEventListener(ib, this.listenerScroll),
    T.removeEventListener(ab, this.listenerScroll),
    this.getConfig(hS)) {
        q.log(`Initializing scroll tracking`),
        this.lastScrollCheckpoint = 0;
        var e = Rb(function() {
            if (this.getConfig(hS) && !this.currentUrlBlocked()) {
                var e = this.getConfig(cS)
                  , t = (this.getConfig(lS) || []).slice().sort(function(e, t) {
                    return e - t
                })
                  , n = T.scrollY
                  , r = G.extend({
                    $scroll_top: n
                }, yS);
                try {
                    var i = W.body.scrollHeight
                      , a = Math.round(n / (i - T.innerHeight) * 100);
                    if (r.$scroll_height = i,
                    r.$scroll_percentage = a,
                    a > this.lastScrollCheckpoint)
                        for (var o = 0; o < t.length; o++) {
                            var s = t[o];
                            a >= s && this.lastScrollCheckpoint < s && (r.$scroll_checkpoint = s,
                            this.lastScrollCheckpoint = s,
                            e = !0)
                        }
                } catch (e) {
                    q.critical(`Error while calculating scroll percentage`, e)
                }
                e && this.mp.track(wS, r)
            }
        }
        .bind(this));
        this.listenerScroll = e.listener,
        T.addEventListener(e.eventType, this.listenerScroll)
    }
}
,
DS.prototype.initSubmitTracking = function() {
    T.removeEventListener(sb, this.listenerSubmit),
    this.getConfig(_S) && (q.log(`Initializing submit tracking`),
    this.listenerSubmit = function(e) {
        this.getConfig(_S) && this.trackDomEvent(e, TS)
    }
    .bind(this),
    T.addEventListener(sb, this.listenerSubmit))
}
,
DS.prototype.initPageLeaveTracking = function() {
    if (W.removeEventListener(lb, this.listenerPageLeaveVisibilitychange),
    T.removeEventListener(nb, this.listenerPageLeaveLocationchange),
    T.removeEventListener(tb, this.listenerPageLoad),
    !(!this.getConfig(gS) && !this.mp.get_config(`record_heatmap_data`))) {
        q.log(`Initializing page visibility tracking.`),
        this._initScrollDepthTracking();
        var e = G.info.currentUrl();
        this.listenerPageLoad = function() {
            this.previousScrollHeight = W.body.scrollHeight
        }
        .bind(this),
        T.addEventListener(tb, this.listenerPageLoad),
        this.listenerPageLeaveLocationchange = Kv(function(t) {
            if (!this.currentUrlBlocked()) {
                var n = G.info.currentUrl();
                n !== e && (this._trackPageLeave(t, e, this.previousScrollHeight),
                e = n,
                this.maxScrollViewDepth = Math.max(W.documentElement.clientHeight, T.innerHeight || 0),
                this.previousScrollHeight = W.body.scrollHeight,
                this.hasTrackedScrollSession = !1)
            }
        }
        .bind(this)),
        T.addEventListener(nb, this.listenerPageLeaveLocationchange),
        this.listenerPageLeaveVisibilitychange = function(t) {
            W.hidden && this._trackPageLeave(t, e, this.previousScrollHeight)
        }
        .bind(this),
        W.addEventListener(lb, this.listenerPageLeaveVisibilitychange)
    }
}
,
DS.prototype.stopDeadClickTracking = function() {
    this.listenerDeadClick &&= (T.removeEventListener(Qy, this.listenerDeadClick),
    null),
    this._deadClickTracker &&= (this._deadClickTracker.stopTracking(),
    null)
}
,
qv(DS);
var OS = function(e, t) {
    return T[qt] && typeof T[qt].then == `function` || (T[qt] = new Promise(function(n) {
        e(t, n)
    }
    ).then(function() {
        var e = T[qt];
        if (e && typeof e.then == `function`)
            return e;
        throw Error(`targeting failed to load`)
    }).catch(function(e) {
        throw delete T[qt],
        e
    })),
    T[qt]
}
  , kS = Gv(`flags`)
  , AS = `flags`
  , jS = `context`
  , MS = {};
MS[jS] = {};
var NS = function(e, t) {
    return e + `:` + t
}
  , PS = function(e) {
    return e.split(`:`)[0]
}
  , J = function(e) {
    this.fetch = T.fetch,
    this.getFullApiRoute = e.getFullApiRoute,
    this.getMpConfig = e.getConfigFunc,
    this.setMpConfig = e.setConfigFunc,
    this.getMpProperty = e.getPropertyFunc,
    this.track = e.trackingFunc,
    this.loadExtraBundle = e.loadExtraBundle || function() {}
    ,
    this.targetingSrc = e.targetingSrc || ``
};
J.prototype.init = function() {
    if (!this.minApisSupported()) {
        kS.critical(`Feature Flags unavailable: missing minimum required APIs`);
        return
    }
    this.flags = null,
    this.fetchFlags(),
    this.trackedFeatures = new Set,
    this.pendingFirstTimeEvents = {},
    this.activatedFirstTimeEvents = {}
}
,
J.prototype.getFullConfig = function() {
    var e = this.getMpConfig(AS);
    return e ? G.isObject(e) ? G.extend({}, MS, e) : MS : {}
}
,
J.prototype.getConfig = function(e) {
    return this.getFullConfig()[e]
}
,
J.prototype.isSystemEnabled = function() {
    return !!this.getMpConfig(AS)
}
,
J.prototype.updateContext = function(e, t) {
    if (!this.isSystemEnabled())
        return kS.critical(`Feature Flags not enabled, cannot update context`),
        Promise.resolve();
    var n = this.getMpConfig(AS);
    G.isObject(n) || (n = {});
    var r = t && t.replace ? {} : this.getConfig(jS);
    return n[jS] = G.extend({}, r, e),
    this.setMpConfig(AS, n),
    this.fetchFlags()
}
,
J.prototype.areFlagsReady = function() {
    return this.isSystemEnabled() || kS.error(`Feature Flags not enabled`),
    !!this.flags
}
,
J.prototype.fetchFlags = function() {
    if (!this.isSystemEnabled())
        return Promise.resolve();
    var e = this.getMpProperty(`distinct_id`)
      , t = this.getMpProperty(`$device_id`)
      , n = cy();
    kS.log(`Fetching flags for distinct ID: ` + e);
    var r = G.extend({
        distinct_id: e,
        device_id: t
    }, this.getConfig(jS))
      , i = new URLSearchParams;
    i.set(`context`, JSON.stringify(r)),
    i.set(`token`, this.getMpConfig(`token`)),
    i.set(`mp_lib`, `web`),
    i.set(`$lib_version`, Kt.LIB_VERSION);
    var a = this.getFullApiRoute() + `?` + i.toString();
    return this._fetchInProgressStartTime = Date.now(),
    this.fetchPromise = this.fetch.call(T, a, {
        method: `GET`,
        headers: {
            Authorization: `Basic ` + btoa(this.getMpConfig(`token`) + `:`),
            traceparent: n
        }
    }).then(function(e) {
        return this.markFetchComplete(),
        e.json().then(function(e) {
            var t = e.flags;
            if (!t)
                throw Error(`No flags in API response`);
            var r = new Map
              , i = {};
            G.each(t, function(e, t) {
                var n = !1
                  , i = t + `:`;
                if (G.each(this.activatedFirstTimeEvents, function(e, t) {
                    t.startsWith(i) && (n = !0)
                }),
                n) {
                    var a = this.flags && this.flags.get(t);
                    a && r.set(t, a)
                } else
                    r.set(t, {
                        key: e.variant_key,
                        value: e.variant_value,
                        experiment_id: e.experiment_id,
                        is_experiment_active: e.is_experiment_active,
                        is_qa_tester: e.is_qa_tester
                    })
            }, this);
            var a = e.pending_first_time_events;
            a && a.length > 0 && G.each(a, function(e) {
                var t = e.flag_key
                  , n = NS(t, e.first_time_event_hash);
                this.activatedFirstTimeEvents[n] || (i[n] = {
                    flag_key: t,
                    flag_id: e.flag_id,
                    project_id: e.project_id,
                    first_time_event_hash: e.first_time_event_hash,
                    event_name: e.event_name,
                    property_filters: e.property_filters,
                    pending_variant: e.pending_variant
                })
            }, this),
            this.activatedFirstTimeEvents && G.each(this.activatedFirstTimeEvents, function(e, t) {
                var n = PS(t);
                e && !r.has(n) && this.flags && this.flags.has(n) && r.set(n, this.flags.get(n))
            }, this),
            this.flags = r,
            this.pendingFirstTimeEvents = i,
            this._traceparent = n,
            this._loadTargetingIfNeeded()
        }
        .bind(this)).catch(function(e) {
            this.markFetchComplete(),
            kS.error(e)
        }
        .bind(this))
    }
    .bind(this)).catch(function(e) {
        this.markFetchComplete(),
        kS.error(e)
    }
    .bind(this)),
    this.fetchPromise
}
,
J.prototype.markFetchComplete = function() {
    if (!this._fetchInProgressStartTime) {
        kS.error(`Fetch in progress started time not set, cannot mark fetch complete`);
        return
    }
    this._fetchStartTime = this._fetchInProgressStartTime,
    this._fetchCompleteTime = Date.now(),
    this._fetchLatency = this._fetchCompleteTime - this._fetchStartTime,
    this._fetchInProgressStartTime = null
}
,
J.prototype._loadTargetingIfNeeded = function() {
    var e = !1;
    G.each(this.pendingFirstTimeEvents, function(t) {
        t.property_filters && !G.isEmptyObject(t.property_filters) && (e = !0)
    }),
    e && this.getTargeting().then(function() {
        kS.log(`targeting loaded for property filter evaluation`)
    })
}
,
J.prototype.getTargeting = function() {
    return OS(this.loadExtraBundle.bind(this), this.targetingSrc).catch(function(e) {
        kS.error(`Failed to load targeting: ` + e)
    }
    .bind(this))
}
,
J.prototype.checkFirstTimeEvents = function(e, t) {
    !this.pendingFirstTimeEvents || G.isEmptyObject(this.pendingFirstTimeEvents) || (T[qt] && G.isFunction(T[qt].then) ? T[qt].then(function(n) {
        this._processFirstTimeEventCheck(e, t, n)
    }
    .bind(this)).catch(function() {
        this._processFirstTimeEventCheck(e, t, null)
    }
    .bind(this)) : this._processFirstTimeEventCheck(e, t, null))
}
,
J.prototype._processFirstTimeEventCheck = function(e, t, n) {
    G.each(this.pendingFirstTimeEvents, function(r, i) {
        if (!this.activatedFirstTimeEvents[i]) {
            var a = r.flag_key, o;
            if (!n && r.property_filters && !G.isEmptyObject(r.property_filters)) {
                kS.warn(`Skipping event check for "` + a + `" - property filters require targeting library`);
                return
            }
            if (!n)
                o = {
                    matches: e === r.event_name,
                    error: null
                };
            else {
                var s = {
                    event_name: r.event_name,
                    property_filters: r.property_filters
                };
                o = n.eventMatchesCriteria(e, t, s)
            }
            if (o.error) {
                kS.error(`Error checking first-time event for flag "` + a + `": ` + o.error);
                return
            }
            if (o.matches) {
                kS.log(`First-time event matched for flag "` + a + `": ` + e);
                var c = {
                    key: r.pending_variant.variant_key,
                    value: r.pending_variant.variant_value,
                    experiment_id: r.pending_variant.experiment_id,
                    is_experiment_active: r.pending_variant.is_experiment_active
                };
                this.flags.set(a, c),
                this.activatedFirstTimeEvents[i] = !0,
                this.recordFirstTimeEvent(r.flag_id, r.project_id, r.first_time_event_hash)
            }
        }
    }, this)
}
,
J.prototype.getFirstTimeEventApiRoute = function(e) {
    return this.getFullApiRoute() + `/` + e + `/first-time-events`
}
,
J.prototype.recordFirstTimeEvent = function(e, t, n) {
    var r = this.getMpProperty(`distinct_id`)
      , i = cy()
      , a = new URLSearchParams;
    a.set(`mp_lib`, `web`),
    a.set(`$lib_version`, Kt.LIB_VERSION);
    var o = this.getFirstTimeEventApiRoute(e) + `?` + a.toString()
      , s = {
        distinct_id: r,
        project_id: t,
        first_time_event_hash: n
    };
    kS.log(`Recording first-time event for flag: ` + e),
    this.fetch.call(T, o, {
        method: `POST`,
        headers: {
            "Content-Type": `application/json`,
            Authorization: `Basic ` + btoa(this.getMpConfig(`token`) + `:`),
            traceparent: i
        },
        body: JSON.stringify(s)
    }).catch(function(t) {
        kS.error(`Failed to record first-time event for flag ` + e + `: ` + t)
    })
}
,
J.prototype.getVariant = function(e, t) {
    return this.fetchPromise ? this.fetchPromise.then(function() {
        return this.getVariantSync(e, t)
    }
    .bind(this)).catch(function(e) {
        return kS.error(e),
        t
    }) : new Promise(function(e) {
        kS.critical(`Feature Flags not initialized`),
        e(t)
    }
    )
}
,
J.prototype.getVariantSync = function(e, t) {
    if (!this.areFlagsReady())
        return kS.log(`Flags not loaded yet`),
        t;
    var n = this.flags.get(e);
    return n ? (this.trackFeatureCheck(e, n),
    n) : (kS.log(`No flag found: "` + e + `"`),
    t)
}
,
J.prototype.getVariantValue = function(e, t) {
    return this.getVariant(e, {
        value: t
    }).then(function(e) {
        return e.value
    }).catch(function(e) {
        return kS.error(e),
        t
    })
}
,
J.prototype.getFeatureData = function(e, t) {
    return kS.critical(`mixpanel.flags.get_feature_data() is deprecated and will be removed in a future release. Use mixpanel.flags.get_variant_value() instead.`),
    this.getVariantValue(e, t)
}
,
J.prototype.getVariantValueSync = function(e, t) {
    return this.getVariantSync(e, {
        value: t
    }).value
}
,
J.prototype.isEnabled = function(e, t) {
    return this.getVariantValue(e).then(function() {
        return this.isEnabledSync(e, t)
    }
    .bind(this)).catch(function(e) {
        return kS.error(e),
        t
    })
}
,
J.prototype.isEnabledSync = function(e, t) {
    t ||= !1;
    var n = this.getVariantValueSync(e, t);
    return n !== !0 && n !== !1 && (kS.error(`Feature flag "` + e + `" value: ` + n + ` is not a boolean; returning fallback value: ` + t),
    n = t),
    n
}
,
J.prototype.trackFeatureCheck = function(e, t) {
    if (!this.trackedFeatures.has(e)) {
        this.trackedFeatures.add(e);
        var n = {
            "Experiment name": e,
            "Variant name": t.key,
            $experiment_type: `feature_flag`,
            "Variant fetch start time": new Date(this._fetchStartTime).toISOString(),
            "Variant fetch complete time": new Date(this._fetchCompleteTime).toISOString(),
            "Variant fetch latency (ms)": this._fetchLatency,
            "Variant fetch traceparent": this._traceparent
        };
        t.experiment_id !== `undefined` && (n.$experiment_id = t.experiment_id),
        t.is_experiment_active !== `undefined` && (n.$is_experiment_active = t.is_experiment_active),
        t.is_qa_tester !== `undefined` && (n.$is_qa_tester = t.is_qa_tester),
        this.track(`$experiment_started`, n)
    }
}
,
J.prototype.minApisSupported = function() {
    return !!this.fetch && typeof Promise < `u` && typeof Map < `u` && typeof Set < `u`
}
,
qv(J),
J.prototype.are_flags_ready = J.prototype.areFlagsReady,
J.prototype.get_variant = J.prototype.getVariant,
J.prototype.get_variant_sync = J.prototype.getVariantSync,
J.prototype.get_variant_value = J.prototype.getVariantValue,
J.prototype.get_variant_value_sync = J.prototype.getVariantValueSync,
J.prototype.is_enabled = J.prototype.isEnabled,
J.prototype.is_enabled_sync = J.prototype.isEnabledSync,
J.prototype.update_context = J.prototype.updateContext,
J.prototype.get_feature_data = J.prototype.getFeatureData,
J.prototype.getTargeting = J.prototype.getTargeting;
var FS = function(e) {
    this.mixpanelInstance = e.mixpanelInstance,
    this.getMpConfig = e.getConfigFunc,
    this.getTabId = e.getTabIdFunc,
    this.reportError = e.reportErrorFunc,
    this.getDistinctId = e.getDistinctIdFunc,
    this.loadExtraBundle = e.loadExtraBundle,
    this.recorderSrc = e.recorderSrc,
    this.targetingSrc = e.targetingSrc,
    this.libBasePath = e.libBasePath,
    this._recorder = null
};
FS.prototype.shouldLoadRecorder = function() {
    if (this.getMpConfig(`disable_persistence`))
        return K.log(`Load recorder check skipped due to disable_persistence config`),
        U.resolve(!1);
    var e = new Cy(by)
      , t = this.getTabId();
    return e.init().then(function() {
        return e.getAll()
    }).then(function(e) {
        for (var n = 0; n < e.length; n++)
            if (Yy(e[n]) || e[n].tabId === t)
                return !0;
        return !1
    }).catch(G.bind(function(e) {
        return this.reportError(`Error checking recording registry`, e),
        !1
    }, this))
}
,
FS.prototype.checkAndStartSessionRecording = function(e, t) {
    if (!T.MutationObserver)
        return K.critical(`Browser does not support MutationObserver; skipping session recording`),
        U.resolve();
    var n = G.bind(function(e) {
        return new U(G.bind(function(t) {
            var n = Kv(G.bind(function() {
                this._recorder = this._recorder || new T[Jt](this.mixpanelInstance),
                this._recorder.resumeRecording(e),
                t()
            }, this));
            if (G.isUndefined(T[Jt])) {
                var r = this.recorderSrc || this.libBasePath + Yt;
                this.loadExtraBundle(r, n)
            } else
                n()
        }, this))
    }, this)
      , r = G.isUndefined(t) ? this.getMpConfig(`record_sessions_percent`) : t
      , i = r > 0 && Math.random() * 100 <= r;
    return e || i ? n(!0) : this.shouldLoadRecorder().then(G.bind(function(e) {
        return e ? n(!1) : U.resolve()
    }, this))
}
,
FS.prototype.isRecording = function() {
    if (!this._recorder || !G.isFunction(this._recorder.isRecording))
        return !1;
    try {
        return this._recorder.isRecording()
    } catch (e) {
        return this.reportError(`Error checking if recording is active`, e),
        !1
    }
}
,
FS.prototype.startRecordingOnEvent = function(e, t) {
    var n = this.isRecording()
      , r = this.getMpConfig(`recording_event_triggers`);
    if (!n && r) {
        var i = r[e];
        if (i && typeof i.percentage == `number`) {
            var a = i.percentage
              , o = i.property_filters;
            if (o && !G.isEmptyObject(o)) {
                var s = this.targetingSrc || this.libBasePath + Xt;
                OS(this.loadExtraBundle, s).then(function(n) {
                    try {
                        n.eventMatchesCriteria(e, t, {
                            event_name: e,
                            property_filters: o
                        }).matches && this.checkAndStartSessionRecording(!1, a)
                    } catch (e) {
                        K.critical(`Could not parse recording event trigger properties logic:`, e)
                    }
                }
                .bind(this)).catch(function(e) {
                    K.critical(`Failed to load targeting library:`, e)
                })
            } else
                this.checkAndStartSessionRecording(!1, a)
        }
    }
}
,
FS.prototype.stopSessionRecording = function() {
    return this._recorder ? this._recorder.stopRecording() : U.resolve()
}
,
FS.prototype.pauseSessionRecording = function() {
    return this._recorder ? this._recorder.pauseRecording() : U.resolve()
}
,
FS.prototype.resumeSessionRecording = function() {
    return this._recorder ? this._recorder.resumeRecording() : U.resolve()
}
,
FS.prototype.isRecordingHeatmapData = function() {
    return this.getSessionReplayId() && this.getMpConfig(`record_heatmap_data`)
}
,
FS.prototype.getSessionRecordingProperties = function() {
    var e = {}
      , t = this.getSessionReplayId();
    return t && (e.$mp_replay_id = t),
    e
}
,
FS.prototype.getSessionReplayUrl = function() {
    var e = null
      , t = this.getSessionReplayId();
    return t && (e = `https://mixpanel.com/projects/replay-redirect?` + G.HTTPBuildQuery({
        replay_id: t,
        distinct_id: this.getDistinctId(),
        token: this.getMpConfig(`token`)
    })),
    e
}
,
FS.prototype.getSessionReplayId = function() {
    var e = null;
    return this._recorder && (e = this._recorder.replayId),
    e || null
}
,
FS.prototype.getRecorder = function() {
    return this._recorder
}
,
qv(FS);
var IS = function() {};
IS.prototype.create_properties = function() {}
,
IS.prototype.event_handler = function() {}
,
IS.prototype.after_track_handler = function() {}
,
IS.prototype.init = function(e) {
    return this.mp = e,
    this
}
,
IS.prototype.track = function(e, t, n, r) {
    var i = this
      , a = G.dom_query(e);
    if (a.length === 0) {
        K.error(`The DOM query (` + e + `) returned 0 elements`);
        return
    }
    return G.each(a, function(e) {
        G.register_event(e, this.override_event, function(e) {
            var a = {}
              , o = i.create_properties(n, this)
              , s = i.mp.get_config(`track_links_timeout`);
            i.event_handler(e, this, a),
            window.setTimeout(i.track_callback(r, o, a, !0), s),
            i.mp.track(t, o, i.track_callback(r, o, a))
        })
    }, this),
    !0
}
,
IS.prototype.track_callback = function(e, t, n, r) {
    r ||= !1;
    var i = this;
    return function() {
        n.callback_fired || (n.callback_fired = !0,
        !(e && e(r, t) === !1) && i.after_track_handler(t, n, r))
    }
}
,
IS.prototype.create_properties = function(e, t) {
    return typeof e == `function` ? e(t) : G.extend({}, e)
}
;
var LS = function() {
    this.override_event = `click`
};
G.inherit(LS, IS),
LS.prototype.create_properties = function(e, t) {
    var n = LS.superclass.create_properties.apply(this, arguments);
    return t.href && (n.url = t.href),
    n
}
,
LS.prototype.event_handler = function(e, t, n) {
    n.new_tab = e.which === 2 || e.metaKey || e.ctrlKey || t.target === `_blank`,
    n.href = t.href,
    n.new_tab || e.preventDefault()
}
,
LS.prototype.after_track_handler = function(e, t) {
    t.new_tab || setTimeout(function() {
        window.location = t.href
    }, 0)
}
;
var RS = function() {
    this.override_event = `submit`
};
G.inherit(RS, IS),
RS.prototype.event_handler = function(e, t, n) {
    n.element = t,
    e.preventDefault()
}
,
RS.prototype.after_track_handler = function(e, t) {
    setTimeout(function() {
        t.element.submit()
    }, 0)
}
;
var zS = `$set`
  , BS = `$set_once`
  , VS = `$unset`
  , HS = `$add`
  , US = `$append`
  , WS = `$union`
  , GS = `$remove`
  , KS = `$delete`
  , qS = {
    set_action: function(e, t) {
        var n = {}
          , r = {};
        return G.isObject(e) ? G.each(e, function(e, t) {
            this._is_reserved_property(t) || (r[t] = e)
        }, this) : r[e] = t,
        n[zS] = r,
        n
    },
    unset_action: function(e) {
        var t = {}
          , n = [];
        return G.isArray(e) || (e = [e]),
        G.each(e, function(e) {
            this._is_reserved_property(e) || n.push(e)
        }, this),
        t[VS] = n,
        t
    },
    set_once_action: function(e, t) {
        var n = {}
          , r = {};
        return G.isObject(e) ? G.each(e, function(e, t) {
            this._is_reserved_property(t) || (r[t] = e)
        }, this) : r[e] = t,
        n[BS] = r,
        n
    },
    union_action: function(e, t) {
        var n = {}
          , r = {};
        return G.isObject(e) ? G.each(e, function(e, t) {
            this._is_reserved_property(t) || (r[t] = G.isArray(e) ? e : [e])
        }, this) : r[e] = G.isArray(t) ? t : [t],
        n[WS] = r,
        n
    },
    append_action: function(e, t) {
        var n = {}
          , r = {};
        return G.isObject(e) ? G.each(e, function(e, t) {
            this._is_reserved_property(t) || (r[t] = e)
        }, this) : r[e] = t,
        n[US] = r,
        n
    },
    remove_action: function(e, t) {
        var n = {}
          , r = {};
        return G.isObject(e) ? G.each(e, function(e, t) {
            this._is_reserved_property(t) || (r[t] = e)
        }, this) : r[e] = t,
        n[GS] = r,
        n
    },
    delete_action: function() {
        var e = {};
        return e[KS] = ``,
        e
    }
}
  , Y = function() {};
G.extend(Y.prototype, qS),
Y.prototype._init = function(e, t, n) {
    this._mixpanel = e,
    this._group_key = t,
    this._group_id = n
}
,
Y.prototype.set = jy(function(e, t, n) {
    var r = this.set_action(e, t);
    return G.isObject(e) && (n = t),
    this._send_request(r, n)
}),
Y.prototype.set_once = jy(function(e, t, n) {
    var r = this.set_once_action(e, t);
    return G.isObject(e) && (n = t),
    this._send_request(r, n)
}),
Y.prototype.unset = jy(function(e, t) {
    var n = this.unset_action(e);
    return this._send_request(n, t)
}),
Y.prototype.union = jy(function(e, t, n) {
    G.isObject(e) && (n = t);
    var r = this.union_action(e, t);
    return this._send_request(r, n)
}),
Y.prototype.delete = jy(function(e) {
    var t = this.delete_action();
    return this._send_request(t, e)
}),
Y.prototype.remove = jy(function(e, t, n) {
    var r = this.remove_action(e, t);
    return this._send_request(r, n)
}),
Y.prototype._send_request = function(e, t) {
    e.$group_key = this._group_key,
    e.$group_id = this._group_id,
    e.$token = this._get_config(`token`);
    var n = G.encodeDates(e);
    return this._mixpanel._track_or_batch({
        type: `groups`,
        data: n,
        endpoint: this._mixpanel.get_api_host(`groups`) + `/` + this._get_config(`api_routes`).groups,
        batcher: this._mixpanel.request_batchers.groups
    }, t)
}
,
Y.prototype._is_reserved_property = function(e) {
    return e === `$group_key` || e === `$group_id`
}
,
Y.prototype._get_config = function(e) {
    return this._mixpanel.get_config(e)
}
,
Y.prototype.toString = function() {
    return this._mixpanel.toString() + `.group.` + this._group_key + `.` + this._group_id
}
,
Y.prototype.remove = Y.prototype.remove,
Y.prototype.set = Y.prototype.set,
Y.prototype.set_once = Y.prototype.set_once,
Y.prototype.union = Y.prototype.union,
Y.prototype.unset = Y.prototype.unset,
Y.prototype.toString = Y.prototype.toString;
var X = function() {};
G.extend(X.prototype, qS),
X.prototype._init = function(e) {
    this._mixpanel = e
}
,
X.prototype.set = Ay(function(e, t, n) {
    var r = this.set_action(e, t);
    return G.isObject(e) && (n = t),
    this._get_config(`save_referrer`) && this._mixpanel.persistence.update_referrer_info(document.referrer),
    r[zS] = G.extend({}, G.info.people_properties(), r[zS]),
    this._send_request(r, n)
}),
X.prototype.set_once = Ay(function(e, t, n) {
    var r = this.set_once_action(e, t);
    return G.isObject(e) && (n = t),
    this._send_request(r, n)
}),
X.prototype.unset = Ay(function(e, t) {
    var n = this.unset_action(e);
    return this._send_request(n, t)
}),
X.prototype.increment = Ay(function(e, t, n) {
    var r = {}
      , i = {};
    return G.isObject(e) ? (G.each(e, function(e, t) {
        if (!this._is_reserved_property(t))
            if (isNaN(parseFloat(e))) {
                K.error(`Invalid increment value passed to mixpanel.people.increment - must be a number`);
                return
            } else
                i[t] = e
    }, this),
    n = t) : (G.isUndefined(t) && (t = 1),
    i[e] = t),
    r[HS] = i,
    this._send_request(r, n)
}),
X.prototype.append = Ay(function(e, t, n) {
    G.isObject(e) && (n = t);
    var r = this.append_action(e, t);
    return this._send_request(r, n)
}),
X.prototype.remove = Ay(function(e, t, n) {
    G.isObject(e) && (n = t);
    var r = this.remove_action(e, t);
    return this._send_request(r, n)
}),
X.prototype.union = Ay(function(e, t, n) {
    G.isObject(e) && (n = t);
    var r = this.union_action(e, t);
    return this._send_request(r, n)
}),
X.prototype.track_charge = Ay(function() {
    K.error(`mixpanel.people.track_charge() is deprecated and no longer has any effect.`)
}),
X.prototype.clear_charges = function(e) {
    return this.set(`$transactions`, [], e)
}
,
X.prototype.delete_user = function() {
    if (!this._identify_called()) {
        K.error(`mixpanel.people.delete_user() requires you to call identify() first`);
        return
    }
    var e = {
        $delete: this._mixpanel.get_distinct_id()
    };
    return this._send_request(e)
}
,
X.prototype.toString = function() {
    return this._mixpanel.toString() + `.people`
}
,
X.prototype._send_request = function(e, t) {
    e.$token = this._get_config(`token`),
    e.$distinct_id = this._mixpanel.get_distinct_id();
    var n = this._mixpanel.get_property(`$device_id`)
      , r = this._mixpanel.get_property(`$user_id`)
      , i = this._mixpanel.get_property(`$had_persisted_distinct_id`);
    n && (e.$device_id = n),
    r && (e.$user_id = r),
    i && (e.$had_persisted_distinct_id = i);
    var a = G.encodeDates(e);
    return this._identify_called() ? this._mixpanel._track_or_batch({
        type: `people`,
        data: a,
        endpoint: this._mixpanel.get_api_host(`people`) + `/` + this._get_config(`api_routes`).engage,
        batcher: this._mixpanel.request_batchers.people
    }, t) : (this._enqueue(e),
    G.isUndefined(t) || (this._get_config(`verbose`) ? t({
        status: -1,
        error: null
    }) : t(-1)),
    G.truncate(a, 255))
}
,
X.prototype._get_config = function(e) {
    return this._mixpanel.get_config(e)
}
,
X.prototype._identify_called = function() {
    return this._mixpanel._flags.identify_called === !0
}
,
X.prototype._enqueue = function(e) {
    zS in e ? this._mixpanel.persistence._add_to_people_queue(zS, e) : BS in e ? this._mixpanel.persistence._add_to_people_queue(BS, e) : VS in e ? this._mixpanel.persistence._add_to_people_queue(VS, e) : HS in e ? this._mixpanel.persistence._add_to_people_queue(HS, e) : US in e ? this._mixpanel.persistence._add_to_people_queue(US, e) : GS in e ? this._mixpanel.persistence._add_to_people_queue(GS, e) : WS in e ? this._mixpanel.persistence._add_to_people_queue(WS, e) : K.error(`Invalid call to _enqueue():`, e)
}
,
X.prototype._flush_one_queue = function(e, t, n, r) {
    var i = this
      , a = G.extend({}, this._mixpanel.persistence.load_queue(e))
      , o = a;
    !G.isUndefined(a) && G.isObject(a) && !G.isEmptyObject(a) && (i._mixpanel.persistence._pop_from_people_queue(e, a),
    i._mixpanel.persistence.save(),
    r && (o = r(a)),
    t.call(i, o, function(t, r) {
        t === 0 && i._mixpanel.persistence._add_to_people_queue(e, a),
        G.isUndefined(n) || n(t, r)
    }))
}
,
X.prototype._flush = function(e, t, n, r, i, a, o) {
    var s = this;
    this._flush_one_queue(zS, this.set, e),
    this._flush_one_queue(BS, this.set_once, r),
    this._flush_one_queue(VS, this.unset, a, function(e) {
        return G.keys(e)
    }),
    this._flush_one_queue(HS, this.increment, t),
    this._flush_one_queue(WS, this.union, i);
    var c = this._mixpanel.persistence.load_queue(US);
    if (!G.isUndefined(c) && G.isArray(c) && c.length)
        for (var l, u = function(e, t) {
            e === 0 && s._mixpanel.persistence._add_to_people_queue(US, l),
            G.isUndefined(n) || n(e, t)
        }, d = c.length - 1; d >= 0; d--)
            c = this._mixpanel.persistence.load_queue(US),
            l = c.pop(),
            s._mixpanel.persistence.save(),
            G.isEmptyObject(l) || s.append(l, u);
    var f = this._mixpanel.persistence.load_queue(GS);
    if (!G.isUndefined(f) && G.isArray(f) && f.length)
        for (var p, m = function(e, t) {
            e === 0 && s._mixpanel.persistence._add_to_people_queue(GS, p),
            G.isUndefined(o) || o(e, t)
        }, h = f.length - 1; h >= 0; h--)
            f = this._mixpanel.persistence.load_queue(GS),
            p = f.pop(),
            s._mixpanel.persistence.save(),
            G.isEmptyObject(p) || s.remove(p, m)
}
,
X.prototype._is_reserved_property = function(e) {
    return e === `$distinct_id` || e === `$token` || e === `$device_id` || e === `$user_id` || e === `$had_persisted_distinct_id`
}
,
X.prototype.set = X.prototype.set,
X.prototype.set_once = X.prototype.set_once,
X.prototype.unset = X.prototype.unset,
X.prototype.increment = X.prototype.increment,
X.prototype.append = X.prototype.append,
X.prototype.remove = X.prototype.remove,
X.prototype.union = X.prototype.union,
X.prototype.track_charge = X.prototype.track_charge,
X.prototype.clear_charges = X.prototype.clear_charges,
X.prototype.delete_user = X.prototype.delete_user,
X.prototype.toString = X.prototype.toString;
var JS = `__mps`
  , YS = `__mpso`
  , XS = `__mpus`
  , ZS = `__mpa`
  , QS = `__mpap`
  , $S = `__mpr`
  , eC = `__mpu`
  , tC = `$people_distinct_id`
  , nC = `__alias`
  , rC = `__timers`
  , iC = [JS, YS, XS, ZS, QS, $S, eC, tC, nC, rC]
  , Z = function(e) {
    this.props = {},
    this.campaign_params_saved = !1,
    e.persistence_name ? this.name = `mp_` + e.persistence_name : this.name = `mp_` + e.token + `_mixpanel`;
    var t = e.persistence;
    t !== `cookie` && t !== `localStorage` && (K.critical(`Unknown persistence type ` + t + `; falling back to cookie`),
    t = e.persistence = `cookie`),
    t === `localStorage` && G.localStorage.is_supported() ? this.storage = G.localStorage : this.storage = G.cookie,
    this.load(),
    this.update_config(e),
    this.upgrade(),
    this.save()
};
Z.prototype.properties = function() {
    var e = {};
    return this.load(),
    G.each(this.props, function(t, n) {
        G.include(iC, n) || (e[n] = t)
    }),
    e
}
,
Z.prototype.load = function() {
    if (!this.disabled) {
        var e = this.storage.parse(this.name);
        e && (this.props = G.extend({}, e))
    }
}
,
Z.prototype.upgrade = function() {
    var e, t;
    this.storage === G.localStorage ? (e = G.cookie.parse(this.name),
    G.cookie.remove(this.name),
    G.cookie.remove(this.name, !0),
    e && this.register_once(e)) : this.storage === G.cookie && (t = G.localStorage.parse(this.name),
    G.localStorage.remove(this.name),
    t && this.register_once(t))
}
,
Z.prototype.save = function() {
    this.disabled || this.storage.set(this.name, hy(this.props), this.expire_days, this.cross_subdomain, this.secure, this.cross_site, this.cookie_domain)
}
,
Z.prototype.load_prop = function(e) {
    return this.load(),
    this.props[e]
}
,
Z.prototype.remove = function() {
    this.storage.remove(this.name, !1, this.cookie_domain),
    this.storage.remove(this.name, !0, this.cookie_domain)
}
,
Z.prototype.clear = function() {
    this.remove(),
    this.props = {}
}
,
Z.prototype.register_once = function(e, t, n) {
    return G.isObject(e) ? (t === void 0 && (t = `None`),
    this.expire_days = n === void 0 ? this.default_expiry : n,
    this.load(),
    G.each(e, function(e, n) {
        (!this.props.hasOwnProperty(n) || this.props[n] === t) && (this.props[n] = e)
    }, this),
    this.save(),
    !0) : !1
}
,
Z.prototype.register = function(e, t) {
    return G.isObject(e) ? (this.expire_days = t === void 0 ? this.default_expiry : t,
    this.load(),
    G.extend(this.props, e),
    this.save(),
    !0) : !1
}
,
Z.prototype.unregister = function(e) {
    this.load(),
    e in this.props && (delete this.props[e],
    this.save())
}
,
Z.prototype.update_search_keyword = function(e) {
    this.register(G.info.searchInfo(e))
}
,
Z.prototype.update_referrer_info = function(e) {
    this.register_once({
        $initial_referrer: e || `$direct`,
        $initial_referring_domain: G.info.referringDomain(e) || `$direct`
    }, ``)
}
,
Z.prototype.get_referrer_info = function() {
    return G.strip_empty_properties({
        $initial_referrer: this.props.$initial_referrer,
        $initial_referring_domain: this.props.$initial_referring_domain
    })
}
,
Z.prototype.update_config = function(e) {
    this.default_expiry = this.expire_days = e.cookie_expiration,
    this.set_disabled(e.disable_persistence),
    this.set_cookie_domain(e.cookie_domain),
    this.set_cross_site(e.cross_site_cookie),
    this.set_cross_subdomain(e.cross_subdomain_cookie),
    this.set_secure(e.secure_cookie)
}
,
Z.prototype.set_disabled = function(e) {
    this.disabled = e,
    this.disabled ? this.remove() : this.save()
}
,
Z.prototype.set_cookie_domain = function(e) {
    e !== this.cookie_domain && (this.remove(),
    this.cookie_domain = e,
    this.save())
}
,
Z.prototype.set_cross_site = function(e) {
    e !== this.cross_site && (this.cross_site = e,
    this.remove(),
    this.save())
}
,
Z.prototype.set_cross_subdomain = function(e) {
    e !== this.cross_subdomain && (this.cross_subdomain = e,
    this.remove(),
    this.save())
}
,
Z.prototype.get_cross_subdomain = function() {
    return this.cross_subdomain
}
,
Z.prototype.set_secure = function(e) {
    e !== this.secure && (this.secure = !!e,
    this.remove(),
    this.save())
}
,
Z.prototype._add_to_people_queue = function(e, t) {
    var n = this._get_queue_key(e)
      , r = t[e]
      , i = this._get_or_create_queue(zS)
      , a = this._get_or_create_queue(BS)
      , o = this._get_or_create_queue(VS)
      , s = this._get_or_create_queue(HS)
      , c = this._get_or_create_queue(WS)
      , l = this._get_or_create_queue(GS, [])
      , u = this._get_or_create_queue(US, []);
    n === JS ? (G.extend(i, r),
    this._pop_from_people_queue(HS, r),
    this._pop_from_people_queue(WS, r),
    this._pop_from_people_queue(VS, r)) : n === YS ? (G.each(r, function(e, t) {
        t in a || (a[t] = e)
    }),
    this._pop_from_people_queue(VS, r)) : n === XS ? G.each(r, function(e) {
        G.each([i, a, s, c], function(t) {
            e in t && delete t[e]
        }),
        G.each(u, function(t) {
            e in t && delete t[e]
        }),
        o[e] = !0
    }) : n === ZS ? (G.each(r, function(e, t) {
        t in i ? i[t] += e : (t in s || (s[t] = 0),
        s[t] += e)
    }, this),
    this._pop_from_people_queue(VS, r)) : n === eC ? (G.each(r, function(e, t) {
        G.isArray(e) && (t in c || (c[t] = []),
        G.each(e, function(e) {
            G.include(c[t], e) || c[t].push(e)
        }))
    }),
    this._pop_from_people_queue(VS, r)) : n === $S ? (l.push(r),
    this._pop_from_people_queue(US, r)) : n === QS && (u.push(r),
    this._pop_from_people_queue(VS, r)),
    K.log(`MIXPANEL PEOPLE REQUEST (QUEUED, PENDING IDENTIFY):`),
    K.log(t),
    this.save()
}
,
Z.prototype._pop_from_people_queue = function(e, t) {
    var n = this.props[this._get_queue_key(e)];
    G.isUndefined(n) || G.each(t, function(t, r) {
        e === US || e === GS ? G.each(n, function(e) {
            e[r] === t && delete e[r]
        }) : delete n[r]
    }, this)
}
,
Z.prototype.load_queue = function(e) {
    return this.load_prop(this._get_queue_key(e))
}
,
Z.prototype._get_queue_key = function(e) {
    if (e === zS)
        return JS;
    if (e === BS)
        return YS;
    if (e === VS)
        return XS;
    if (e === HS)
        return ZS;
    if (e === US)
        return QS;
    if (e === GS)
        return $S;
    if (e === WS)
        return eC;
    K.error(`Invalid queue:`, e)
}
,
Z.prototype._get_or_create_queue = function(e, t) {
    var n = this._get_queue_key(e);
    return t = G.isUndefined(t) ? {} : t,
    this.props[n] || (this.props[n] = t)
}
,
Z.prototype.set_event_timer = function(e, t) {
    var n = this.load_prop(rC) || {};
    n[e] = t,
    this.props[rC] = n,
    this.save()
}
,
Z.prototype.remove_event_timer = function(e) {
    var t = (this.load_prop(rC) || {})[e];
    return G.isUndefined(t) || (delete this.props[rC][e],
    this.save()),
    t
}
;
var aC, oC = function(e, t) {
    throw Error(e + ` not available in this build.`)
}, sC, cC = 0, lC = 1, uC = `mixpanel`, dC = `base64`, fC = `json`, pC = `$device:`, mC = `strict`, hC = `fallback`, gC = `disabled`, _C = T.XMLHttpRequest && `withCredentials`in new XMLHttpRequest, vC = !_C && Lv.indexOf(`MSIE`) === -1 && Lv.indexOf(`Mozilla`) === -1, yC = null;
Pv.sendBeacon && (yC = function() {
    return Pv.sendBeacon.apply(Pv, arguments)
}
);
var bC = {
    track: `track/`,
    engage: `engage/`,
    groups: `groups/`,
    record: `record/`,
    flags: `flags/`,
    settings: `settings/`
}
  , xC = {
    api_host: `https://api-js.mixpanel.com`,
    api_hosts: {},
    api_routes: bC,
    api_extra_query_params: {},
    api_method: `POST`,
    api_transport: `XHR`,
    api_payload_format: dC,
    app_host: `https://mixpanel.com`,
    autocapture: !1,
    cdn: `https://cdn.mxpnl.com`,
    cross_site_cookie: !1,
    cross_subdomain_cookie: !0,
    error_reporter: py,
    flags: !1,
    persistence: `cookie`,
    persistence_name: ``,
    cookie_domain: ``,
    cookie_name: ``,
    loaded: py,
    mp_loader: null,
    track_marketing: !0,
    track_pageview: !1,
    skip_first_touch_marketing: !1,
    store_google: !0,
    stop_utm_persistence: !1,
    save_referrer: !0,
    test: !1,
    verbose: !1,
    img: !1,
    debug: !1,
    track_links_timeout: 300,
    cookie_expiration: 365,
    upgrade: !1,
    disable_persistence: !1,
    disable_cookie: !1,
    secure_cookie: !1,
    ip: !0,
    opt_out_tracking_by_default: !1,
    opt_out_persistence_by_default: !1,
    opt_out_tracking_persistence_type: `localStorage`,
    opt_out_tracking_cookie_prefix: null,
    property_blacklist: [],
    xhr_headers: {},
    ignore_dnt: !1,
    batch_requests: !0,
    batch_size: 50,
    batch_flush_interval_ms: 5e3,
    batch_request_timeout_ms: 9e4,
    batch_autostart: !0,
    hooks: {},
    record_block_class: RegExp(`^(mp-block|fs-exclude|amp-block|rr-block|ph-no-capture)$`),
    record_block_selector: `img, video, audio`,
    record_canvas: !1,
    record_collect_fonts: !1,
    record_console: !0,
    record_heatmap_data: !1,
    recording_event_triggers: {},
    record_idle_timeout_ms: 1800 * 1e3,
    record_mask_inputs: !0,
    record_max_ms: Tv,
    record_min_ms: 0,
    record_network: !1,
    record_network_options: {},
    record_sessions_percent: 0,
    recorder_src: null,
    targeting_src: null,
    lib_base_path: `https://cdn.mxpnl.com/libs/`,
    remote_settings_mode: gC
}
  , SC = !1
  , Q = function() {}
  , CC = function(e, t, n) {
    var r, i = n === uC ? sC : sC[n];
    if (i && aC === cC)
        r = i;
    else {
        if (i && !G.isArray(i)) {
            K.error(`You have already initialized ` + n);
            return
        }
        r = new Q
    }
    if (r._cached_groups = {},
    r._init(e, t, n),
    r.people = new X,
    r.people._init(r),
    !r.get_config(`skip_first_touch_marketing`)) {
        var a = G.info.campaignParams(null)
          , o = {}
          , s = !1;
        G.each(a, function(e, t) {
            o[`initial_` + t] = e,
            e && (s = !0)
        }),
        s && r.people.set_once(o)
    }
    Kt.DEBUG = Kt.DEBUG || r.get_config(`debug`);
    var c = aC === cC ? `module` : `snippet`;
    return T.dispatchEvent(new T.CustomEvent(`$mp_sdk_to_extension_event`,{
        detail: {
            instance: r,
            source: c,
            token: e,
            name: n,
            info: G.info
        }
    })),
    !G.isUndefined(i) && G.isArray(i) && (r._execute_array.call(r.people, i.people),
    r._execute_array(i)),
    r
};
Q.prototype.init = function(e, t, n) {
    if (G.isUndefined(n)) {
        this.report_error(`You must name your new library: init(token, config, name)`);
        return
    }
    if (n === uC) {
        this.report_error(`You must initialize the main mixpanel object right after you include the Mixpanel js snippet`);
        return
    }
    var r = CC(e, t, n);
    return sC[n] = r,
    r._loaded(),
    r
}
,
Q.prototype._init = function(e, t, n) {
    t ||= {},
    this.__loaded = !0,
    this.config = {};
    var r = {};
    if (`api_payload_format`in t || (t.api_host || xC.api_host).match(/\.mixpanel\.com/) && (r.api_payload_format = fC),
    this.hooks = {},
    this.set_config(G.extend({}, xC, r, t, {
        name: n,
        token: e,
        callback_fn: (n === uC ? n : uC + `.` + n) + `._jsc`
    })),
    this.recorderManager = new FS({
        mixpanelInstance: this,
        getConfigFunc: G.bind(this.get_config, this),
        setConfigFunc: G.bind(this.set_config, this),
        getTabIdFunc: G.bind(this.get_tab_id, this),
        reportErrorFunc: G.bind(this.report_error, this),
        getDistinctIdFunc: G.bind(this.get_distinct_id, this),
        recorderSrc: this.get_config(`recorder_src`),
        targetingSrc: this.get_config(`targeting_src`),
        libBasePath: this.get_config(`lib_base_path`),
        loadExtraBundle: oC
    }),
    this._jsc = py,
    this.__dom_loaded_queue = [],
    this.__request_queue = [],
    this.__disabled_events = [],
    this._flags = {
        disable_all_events: !1,
        identify_called: !1
    },
    this.request_batchers = {},
    this._batch_requests = this.get_config(`batch_requests`),
    this._batch_requests) {
        if (!G.localStorage.is_supported(!0) || !_C)
            this._batch_requests = !1,
            K.log(`Turning off Mixpanel request-queueing; needs XHR and localStorage support`),
            G.each(this.get_batcher_configs(), function(e) {
                K.log(`Clearing batch queue ` + e.queue_key),
                G.localStorage.remove(e.queue_key)
            });
        else if (this.init_batchers(),
        yC && T.addEventListener) {
            var i = G.bind(function() {
                this.request_batchers.events.stopped || this.request_batchers.events.flush({
                    unloading: !0
                })
            }, this);
            T.addEventListener(`pagehide`, function(e) {
                e.persisted && i()
            }),
            T.addEventListener(`visibilitychange`, function() {
                W.visibilityState === `hidden` && i()
            })
        }
    }
    this.persistence = this.cookie = new Z(this.config),
    this.unpersisted_superprops = {},
    this._gdpr_init();
    var a = G.UUID();
    this.get_distinct_id() || this.register_once({
        distinct_id: pC + a,
        $device_id: a
    }, ``),
    this.flags = new J({
        getFullApiRoute: G.bind(function() {
            return this.get_api_host(`flags`) + `/` + this.get_config(`api_routes`).flags
        }, this),
        getConfigFunc: G.bind(this.get_config, this),
        setConfigFunc: G.bind(this.set_config, this),
        getPropertyFunc: G.bind(this.get_property, this),
        trackingFunc: G.bind(this.track, this),
        loadExtraBundle: oC,
        targetingSrc: this.get_config(`targeting_src`) || this.get_config(`lib_base_path`) + Xt
    }),
    this.flags.init(),
    this.flags = this.flags,
    this.autocapture = new DS(this),
    this.autocapture.init(),
    this._init_tab_id();
    var o = this.get_config(`remote_settings_mode`);
    o === mC || o === hC ? this.__session_recording_init_promise = this._fetch_remote_settings(o).then(G.bind(function() {
        return this._check_and_start_session_recording()
    }, this)) : this.__session_recording_init_promise = this._check_and_start_session_recording()
}
,
Q.prototype._init_tab_id = function() {
    if (this.get_config(`disable_persistence`))
        K.log(`Tab ID initialization skipped due to disable_persistence config`);
    else if (G.sessionStorage.is_supported())
        try {
            var e = this.get_config(`name`) + `_` + this.get_config(`token`)
              , t = `mp_tab_id_` + e
              , n = `mp_gen_new_tab_id_` + e;
            (G.sessionStorage.get(n) || !G.sessionStorage.get(t)) && G.sessionStorage.set(t, `$tab-` + G.UUID()),
            G.sessionStorage.set(n, `1`),
            this.tab_id = G.sessionStorage.get(t),
            T.addEventListener(`beforeunload`, function() {
                G.sessionStorage.remove(n)
            })
        } catch (e) {
            this.report_error(`Error initializing tab id`, e)
        }
    else
        this.report_error(`Session storage is not supported, cannot keep track of unique tab ID.`)
}
,
Q.prototype.get_tab_id = function() {
    return this.tab_id || null
}
,
Q.prototype._check_and_start_session_recording = ky(function(e) {
    return this.recorderManager.checkAndStartSessionRecording(e)
}),
Q.prototype._start_recording_on_event = function(e, t) {
    return this.recorderManager.startRecordingOnEvent(e, t)
}
,
Q.prototype.start_session_recording = function() {
    return this._check_and_start_session_recording(!0)
}
,
Q.prototype.stop_session_recording = function() {
    return this.recorderManager.stopSessionRecording()
}
,
Q.prototype.pause_session_recording = function() {
    return this.recorderManager.pauseSessionRecording()
}
,
Q.prototype.resume_session_recording = function() {
    return this.recorderManager.resumeSessionRecording()
}
,
Q.prototype.is_recording_heatmap_data = function() {
    return this.recorderManager.isRecordingHeatmapData()
}
,
Q.prototype.get_session_recording_properties = function() {
    return this.recorderManager.getSessionRecordingProperties()
}
,
Q.prototype.get_session_replay_url = function() {
    return this.recorderManager.getSessionReplayUrl()
}
,
Q.prototype.__get_recorder = function() {
    return this.recorderManager.getRecorder()
}
,
Q.prototype.__get_recording_init_promise = function() {
    return this.__session_recording_init_promise
}
,
Q.prototype._loaded = function() {
    if (this.get_config(`loaded`)(this),
    this._set_default_superprops(),
    this.people.set_once(this.persistence.get_referrer_info()),
    this.get_config(`store_google`) && this.get_config(`stop_utm_persistence`)) {
        var e = G.info.campaignParams(null);
        G.each(e, function(e, t) {
            this.unregister(t)
        }
        .bind(this))
    }
}
,
Q.prototype._set_default_superprops = function() {
    this.persistence.update_search_keyword(W.referrer),
    this.get_config(`store_google`) && !this.get_config(`stop_utm_persistence`) && this.register(G.info.campaignParams()),
    this.get_config(`save_referrer`) && this.persistence.update_referrer_info(W.referrer)
}
,
Q.prototype._dom_loaded = function() {
    G.each(this.__dom_loaded_queue, function(e) {
        this._track_dom.apply(this, e)
    }, this),
    this.has_opted_out_tracking() || G.each(this.__request_queue, function(e) {
        this._send_request.apply(this, e)
    }, this),
    delete this.__dom_loaded_queue,
    delete this.__request_queue
}
,
Q.prototype._track_dom = function(e, t) {
    if (this.get_config(`img`))
        return this.report_error(`You can't use DOM tracking functions with img = true.`),
        !1;
    if (!SC)
        return this.__dom_loaded_queue.push([e, t]),
        !1;
    var n = new e().init(this);
    return n.track.apply(n, t)
}
,
Q.prototype._prepare_callback = function(e, t) {
    if (G.isUndefined(e))
        return null;
    if (_C)
        return function(n) {
            e(n, t)
        }
        ;
    var n = this._jsc
      , r = `` + Math.floor(Math.random() * 1e8)
      , i = this.get_config(`callback_fn`) + `[` + r + `]`;
    return n[r] = function(i) {
        delete n[r],
        e(i, t)
    }
    ,
    i
}
,
Q.prototype._send_request = function(e, t, n, r) {
    var i = !0;
    if (vC)
        return this.__request_queue.push(arguments),
        i;
    var a = {
        method: this.get_config(`api_method`),
        transport: this.get_config(`api_transport`),
        verbose: this.get_config(`verbose`)
    }
      , o = null;
    !r && (G.isFunction(n) || typeof n == `string`) && (r = n,
    n = null),
    n = G.extend(a, n || {}),
    _C || (n.method = `GET`);
    var s = n.method === `POST`
      , c = yC && s && n.transport.toLowerCase() === `sendbeacon`
      , l = n.verbose;
    t.verbose && (l = !0),
    this.get_config(`test`) && (t.test = 1),
    l && (t.verbose = 1),
    this.get_config(`img`) && (t.img = 1),
    _C || (r ? t.callback = r : (l || this.get_config(`test`)) && (t.callback = `(function(){})`)),
    t.ip = +!!this.get_config(`ip`),
    t._ = new Date().getTime().toString(),
    s && (o = `data=` + encodeURIComponent(t.data),
    delete t.data),
    G.extend(t, this.get_config(`api_extra_query_params`)),
    e += `?` + G.HTTPBuildQuery(t);
    var u = this;
    if (`img`in t) {
        var d = W.createElement(`img`);
        d.src = e,
        W.body.appendChild(d)
    } else if (c) {
        try {
            i = yC(e, o)
        } catch (e) {
            u.report_error(e),
            i = !1
        }
        try {
            r && r(+!!i)
        } catch (e) {
            u.report_error(e)
        }
    } else if (_C)
        try {
            var f = new XMLHttpRequest;
            f.open(n.method, e, !0);
            var p = this.get_config(`xhr_headers`);
            if (s && (p[`Content-Type`] = `application/x-www-form-urlencoded`),
            G.each(p, function(e, t) {
                f.setRequestHeader(t, e)
            }),
            n.timeout_ms && f.timeout !== void 0) {
                f.timeout = n.timeout_ms;
                var m = new Date().getTime()
            }
            f.withCredentials = !0,
            f.onreadystatechange = function() {
                if (f.readyState === 4)
                    if (f.status === 200) {
                        if (r)
                            if (l) {
                                var e;
                                try {
                                    e = G.JSONDecode(f.responseText)
                                } catch (t) {
                                    if (u.report_error(t),
                                    n.ignore_json_errors)
                                        e = f.responseText;
                                    else
                                        return
                                }
                                r(e)
                            } else
                                r(Number(f.responseText))
                    } else {
                        var t = f.timeout && !f.status && new Date().getTime() - m >= f.timeout ? `timeout` : `Bad HTTP status: ` + f.status + ` ` + f.statusText;
                        if (u.report_error(t),
                        r)
                            if (l) {
                                var i = f.responseHeaders || {};
                                r({
                                    status: 0,
                                    httpStatusCode: f.status,
                                    error: t,
                                    retryAfter: i[`Retry-After`]
                                })
                            } else
                                r(0)
                    }
            }
            ,
            f.send(o)
        } catch (e) {
            u.report_error(e),
            i = !1
        }
    else {
        var h = W.createElement(`script`);
        h.type = `text/javascript`,
        h.async = !0,
        h.defer = !0,
        h.src = e;
        var g = W.getElementsByTagName(`script`)[0];
        g.parentNode.insertBefore(h, g)
    }
    return i
}
,
Q.prototype._fetch_remote_settings = function(e) {
    var t = this
      , n = function() {
        e === `strict` && t.set_config({
            record_sessions_percent: 0
        })
    };
    if (!T.AbortController)
        return K.critical(`Remote settings unavailable: missing minimum required APIs`),
        n(),
        Promise.resolve();
    var r = this.get_api_host(`settings`) + `/` + this.get_config(`api_routes`).settings
      , i = {
        $lib_version: Kt.LIB_VERSION,
        mp_lib: `web`,
        sdk_config: `1`
    }
      , a = G.HTTPBuildQuery(i)
      , o = r + `?` + a
      , s = new AbortController
      , c = setTimeout(function() {
        s.abort()
    }, 500)
      , l = {
        method: `GET`,
        headers: {
            Authorization: `Basic ` + btoa(t.get_config(`token`) + `:`)
        },
        signal: s.signal
    };
    return T.fetch(o, l).then(function(e) {
        if (clearTimeout(c),
        !e.ok) {
            K.critical(`Network response was not ok`),
            n();
            return
        }
        return e.json()
    }).then(function(e) {
        if (e && e.sdk_config && e.sdk_config.config) {
            var r = e.sdk_config.config
              , i = {};
            G.each(r, function(e, t) {
                xC.hasOwnProperty(t) && (i[t] = e)
            }),
            G.isEmptyObject(i) ? (K.critical(`No valid config keys found in remote settings.`),
            n()) : t.set_config(i)
        } else
            n()
    }).catch(function(e) {
        clearTimeout(c),
        K.critical(`Failed to fetch remote settings`, e),
        n()
    })
}
,
Q.prototype._execute_array = function(e) {
    var t, n = [], r = [], i = [];
    G.each(e, function(e) {
        e && (t = e[0],
        G.isArray(t) ? i.push(e) : typeof e == `function` ? e.call(this) : G.isArray(e) && t === `alias` ? n.push(e) : G.isArray(e) && t.indexOf(`track`) !== -1 && typeof this[t] == `function` ? i.push(e) : r.push(e))
    }, this);
    var a = function(e, t) {
        G.each(e, function(e) {
            if (G.isArray(e[0])) {
                var n = t;
                G.each(e, function(e) {
                    n = n[e[0]].apply(n, e.slice(1))
                })
            } else
                this[e[0]].apply(this, e.slice(1))
        }, t)
    };
    a(n, this),
    a(r, this),
    a(i, this)
}
,
Q.prototype.are_batchers_initialized = function() {
    return !!this.request_batchers.events
}
,
Q.prototype.get_batcher_configs = function() {
    var e = `__mpq_` + this.get_config(`token`);
    return this._batcher_configs = this._batcher_configs || {
        events: {
            type: `events`,
            api_name: `track`,
            queue_key: e + `_ev`
        },
        people: {
            type: `people`,
            api_name: `engage`,
            queue_key: e + `_pp`
        },
        groups: {
            type: `groups`,
            api_name: `groups`,
            queue_key: e + `_gr`
        }
    },
    this._batcher_configs
}
,
Q.prototype.init_batchers = function() {
    if (!this.are_batchers_initialized()) {
        var e = G.bind(function(e) {
            return new Jy(e.queue_key,{
                libConfig: this.config,
                errorReporter: this.get_config(`error_reporter`),
                sendRequestFunc: G.bind(function(t, n, r) {
                    var i = this.get_config(`api_routes`);
                    this._send_request(this.get_api_host(e.api_name) + `/` + i[e.api_name], this._encode_data_for_request(t), n, this._prepare_callback(r, t))
                }, this),
                beforeSendHook: G.bind(function(t) {
                    var n = this._run_hook(`before_send_` + e.type, t);
                    return n ? n[0] : null
                }, this),
                stopAllBatchingFunc: G.bind(this.stop_batch_senders, this),
                usePersistence: !0
            })
        }, this)
          , t = this.get_batcher_configs();
        this.request_batchers = {
            events: e(t.events),
            people: e(t.people),
            groups: e(t.groups)
        }
    }
    this.get_config(`batch_autostart`) && this.start_batch_senders()
}
,
Q.prototype.start_batch_senders = function() {
    this._batchers_were_started = !0,
    this.are_batchers_initialized() && (this._batch_requests = !0,
    G.each(this.request_batchers, function(e) {
        e.start()
    }))
}
,
Q.prototype.stop_batch_senders = function() {
    this._batch_requests = !1,
    G.each(this.request_batchers, function(e) {
        e.stop(),
        e.clear()
    })
}
,
Q.prototype.push = function(e) {
    this._execute_array([e])
}
,
Q.prototype.enable = function(e) {
    var t, n, r, i;
    if (e === void 0)
        this._flags.disable_all_events = !1;
    else {
        for (t = {},
        n = [],
        r = 0; r < e.length; r++)
            t[e[r]] = !0;
        for (i = 0; i < this.__disabled_events.length; i++)
            t[this.__disabled_events[i]] || n.push(this.__disabled_events[i]);
        this.__disabled_events = n
    }
}
,
Q.prototype.disable = function(e) {
    e === void 0 ? this._flags.disable_all_events = !0 : this.__disabled_events = this.__disabled_events.concat(e)
}
,
Q.prototype._encode_data_for_request = function(e) {
    var t = hy(e);
    return this.get_config(`api_payload_format`) === dC && (t = G.base64Encode(t)),
    {
        data: t
    }
}
,
Q.prototype._track_or_batch = function(e, t) {
    var n = G.truncate(e.data, 255)
      , r = e.endpoint
      , i = e.batcher
      , a = e.should_send_immediately
      , o = e.send_request_options || {};
    t ||= py;
    var s = !0
      , c = G.bind(function() {
        return o.skip_hooks || (n = this._run_hook(`before_send_` + e.type, n),
        n &&= n[0]),
        n ? (K.log(`MIXPANEL REQUEST:`),
        K.log(n),
        this._send_request(r, this._encode_data_for_request(n), o, this._prepare_callback(t, n))) : null
    }, this);
    return this._batch_requests && !a ? i.enqueue(n).then(function(e) {
        e ? t(1, n) : c()
    }) : s = c(),
    s && n
}
,
Q.prototype.track = ky(function(e, t, n, r) {
    var i;
    if (!(n && n.skip_hooks)) {
        if (i = this._run_hook(`before_track`, e, t),
        i === null)
            return;
        e = i[0],
        t = i[1]
    }
    !r && typeof n == `function` && (r = n,
    n = null),
    n ||= {};
    var a = n.transport;
    a && (n.transport = a);
    var o = n.send_immediately;
    if (typeof r != `function` && (r = py),
    G.isUndefined(e)) {
        this.report_error(`No event name provided to mixpanel.track`);
        return
    }
    if (this._event_is_disabled(e)) {
        r(0);
        return
    }
    t = G.extend({}, t),
    t.token = this.get_config(`token`);
    var s = this.persistence.remove_event_timer(e);
    if (!G.isUndefined(s)) {
        var c = new Date().getTime() - s;
        t.$duration = parseFloat((c / 1e3).toFixed(3))
    }
    this._set_default_superprops();
    var l = this.get_config(`track_marketing`) ? G.info.marketingParams() : {};
    t = G.extend({}, G.info.properties({
        mp_loader: this.get_config(`mp_loader`)
    }), l, this.persistence.properties(), this.unpersisted_superprops, this.get_session_recording_properties(), t);
    var u = this.get_config(`property_blacklist`);
    G.isArray(u) ? G.each(u, function(e) {
        delete t[e]
    }) : this.report_error(`Invalid value for property_blacklist config: ` + u),
    this._start_recording_on_event(e, t);
    var d = {
        event: e,
        properties: t
    };
    return i = this._track_or_batch({
        type: `events`,
        data: d,
        endpoint: this.get_api_host(`events`) + `/` + this.get_config(`api_routes`).track,
        batcher: this.request_batchers.events,
        should_send_immediately: o,
        send_request_options: n
    }, r),
    this.flags && this.flags.checkFirstTimeEvents && this.flags.checkFirstTimeEvents(e, t),
    i
}),
Q.prototype.set_group = ky(function(e, t, n) {
    G.isArray(t) || (t = [t]);
    var r = {};
    return r[e] = t,
    this.register(r),
    this.people.set(e, t, n)
}),
Q.prototype.add_group = ky(function(e, t, n) {
    var r = this.get_property(e)
      , i = {};
    return r === void 0 ? (i[e] = [t],
    this.register(i)) : r.indexOf(t) === -1 && (r.push(t),
    i[e] = r,
    this.register(i)),
    this.people.union(e, t, n)
}),
Q.prototype.remove_group = ky(function(e, t, n) {
    var r = this.get_property(e);
    if (r !== void 0) {
        var i = r.indexOf(t);
        i > -1 && (r.splice(i, 1),
        this.register({
            group_key: r
        })),
        r.length === 0 && this.unregister(e)
    }
    return this.people.remove(e, t, n)
}),
Q.prototype.track_with_groups = ky(function(e, t, n, r) {
    var i = G.extend({}, t || {});
    return G.each(n, function(e, t) {
        e != null && (i[t] = e)
    }),
    this.track(e, i, r)
}),
Q.prototype._create_map_key = function(e, t) {
    return e + `_` + JSON.stringify(t)
}
,
Q.prototype._remove_group_from_cache = function(e, t) {
    delete this._cached_groups[this._create_map_key(e, t)]
}
,
Q.prototype.get_group = function(e, t) {
    var n = this._create_map_key(e, t)
      , r = this._cached_groups[n];
    return (r === void 0 || r._group_key !== e || r._group_id !== t) && (r = new Y,
    r._init(this, e, t),
    this._cached_groups[n] = r),
    r
}
,
Q.prototype.track_pageview = ky(function(e, t) {
    typeof e != `object` && (e = {}),
    t ||= {};
    var n = t.event_name || `$mp_web_page_view`
      , r = G.extend(G.info.mpPageViewProperties(), G.info.campaignParams(), G.info.clickParams())
      , i = G.extend({}, r, e);
    return this.track(n, i)
}),
Q.prototype.track_links = function() {
    return this._track_dom.call(this, LS, arguments)
}
,
Q.prototype.track_forms = function() {
    return this._track_dom.call(this, RS, arguments)
}
,
Q.prototype.time_event = function(e) {
    if (G.isUndefined(e)) {
        this.report_error(`No event name provided to mixpanel.time_event`);
        return
    }
    this._event_is_disabled(e) || this.persistence.set_event_timer(e, new Date().getTime())
}
;
var wC = {
    persistent: !0
}
  , TC = function(e) {
    var t = G.isObject(e) ? e : G.isUndefined(e) ? {} : {
        days: e
    };
    return G.extend({}, wC, t)
};
Q.prototype.register = function(e, t) {
    var n = this._run_hook(`before_register`, e, t);
    if (n !== null) {
        e = n[0],
        t = n[1];
        var r = TC(t);
        r.persistent ? this.persistence.register(e, r.days) : G.extend(this.unpersisted_superprops, e)
    }
}
,
Q.prototype.register_once = function(e, t, n) {
    var r = this._run_hook(`before_register_once`, e, t, n);
    if (r !== null) {
        e = r[0],
        t = r[1],
        n = r[2];
        var i = TC(n);
        i.persistent ? this.persistence.register_once(e, t, i.days) : (t === void 0 && (t = `None`),
        G.each(e, function(e, n) {
            (!this.unpersisted_superprops.hasOwnProperty(n) || this.unpersisted_superprops[n] === t) && (this.unpersisted_superprops[n] = e)
        }, this))
    }
}
,
Q.prototype.unregister = function(e, t) {
    var n = this._run_hook(`before_unregister`, e, t);
    n !== null && (e = n[0],
    t = n[1],
    t = TC(t),
    t.persistent ? this.persistence.unregister(e) : delete this.unpersisted_superprops[e])
}
,
Q.prototype._register_single = function(e, t) {
    var n = {};
    n[e] = t,
    this.register(n)
}
,
Q.prototype.identify = function(e, t, n, r, i, a, o, s) {
    var c = this._run_hook(`before_identify`, e);
    if (c === null)
        return -1;
    e = c[0];
    var l = this.get_distinct_id();
    if (e && l !== e) {
        if (typeof e == `string` && e.indexOf(pC) === 0)
            return this.report_error(`distinct_id cannot have $device: prefix`),
            -1;
        this.register({
            $user_id: e
        })
    }
    if (!this.get_property(`$device_id`)) {
        var u = l;
        this.register_once({
            $had_persisted_distinct_id: !0,
            $device_id: u
        }, ``)
    }
    e !== l && e !== this.get_property(nC) && (this.unregister(nC),
    this.register({
        distinct_id: e
    })),
    this._flags.identify_called = !0,
    this.people._flush(t, n, r, i, a, o, s),
    e !== l && this.track(`$identify`, {
        distinct_id: e,
        $anon_distinct_id: l
    }, {
        skip_hooks: !0
    }),
    e !== l && this.flags.fetchFlags()
}
,
Q.prototype.reset = function() {
    this.stop_session_recording(),
    this.persistence.clear(),
    this._flags.identify_called = !1;
    var e = G.UUID();
    this.register_once({
        distinct_id: pC + e,
        $device_id: e
    }, ``),
    this._check_and_start_session_recording()
}
,
Q.prototype.get_distinct_id = function() {
    return this.get_property(`distinct_id`)
}
,
Q.prototype.alias = function(e, t) {
    if (e === this.get_property(tC))
        return this.report_error(`Attempting to create alias for existing People user - aborting.`),
        -2;
    var n = this;
    return G.isUndefined(t) && (t = this.get_distinct_id()),
    e === t ? (this.report_error(`alias matches current distinct_id - skipping api call.`),
    this.identify(e),
    -1) : (this._register_single(nC, e),
    this.track(`$create_alias`, {
        alias: e,
        distinct_id: t
    }, {
        skip_hooks: !0
    }, function() {
        n.identify(e)
    }))
}
,
Q.prototype.name_tag = function(e) {
    this._register_single(`mp_name_tag`, e)
}
,
Q.prototype.set_config = function(e) {
    G.isObject(e) && (G.extend(this.config, e),
    e.batch_size && G.each(this.request_batchers, function(e) {
        e.resetBatchSize()
    }),
    this.get_config(`persistence_name`) || (this.config.persistence_name = this.config.cookie_name),
    this.get_config(`disable_persistence`) || (this.config.disable_persistence = this.config.disable_cookie),
    this.persistence && this.persistence.update_config(this.config),
    Kt.DEBUG = Kt.DEBUG || this.get_config(`debug`),
    (`autocapture`in e || `record_heatmap_data`in e) && this.autocapture && this.autocapture.init(),
    G.isObject(e.hooks) && (this.hooks = {},
    G.each(e.hooks, function(e, t) {
        if (G.isFunction(e))
            this.hooks[t] = [e];
        else if (G.isArray(e)) {
            this.hooks[t] = [];
            for (var n = 0; n < e.length; n++)
                G.isFunction(e[n]) || K.critical(`Invalid hook added. Hook is not a function`),
                this.hooks[t].push(e[n])
        } else
            K.critical(`Invalid hooks added. Ensure that the hook values passed into config.hooks are functions or arrays of functions.`)
    }, this)))
}
,
Q.prototype.get_config = function(e) {
    return this.config[e]
}
,
Q.prototype._run_hook = function(e) {
    var t = Av.call(arguments, 1);
    return G.each(this.hooks[e], function(n) {
        if (t === null)
            return null;
        var r = n.apply(this, t);
        r === void 0 ? (this.report_error(e + ` hook did not return a valid value`),
        t = null) : (G.isArray(r) || (r = [r]),
        t.splice.apply(t, [0, r.length].concat(r)))
    }, this),
    t
}
,
Q.prototype.get_property = function(e) {
    return this.persistence.load_prop([e])
}
,
Q.prototype.get_api_host = function(e) {
    return this.get_config(`api_hosts`)[e] || this.get_config(`api_host`)
}
,
Q.prototype.toString = function() {
    var e = this.get_config(`name`);
    return e !== uC && (e = uC + `.` + e),
    e
}
,
Q.prototype._event_is_disabled = function(e) {
    return G.isBlockedUA(Lv) || this._flags.disable_all_events || G.include(this.__disabled_events, e)
}
,
Q.prototype._gdpr_init = function() {
    this.get_config(`opt_out_tracking_persistence_type`) === `localStorage` && G.localStorage.is_supported() && (!this.has_opted_in_tracking() && this.has_opted_in_tracking({
        persistence_type: `cookie`
    }) && this.opt_in_tracking({
        enable_persistence: !1
    }),
    !this.has_opted_out_tracking() && this.has_opted_out_tracking({
        persistence_type: `cookie`
    }) && this.opt_out_tracking({
        clear_persistence: !1
    }),
    this.clear_opt_in_out_tracking({
        persistence_type: `cookie`,
        enable_persistence: !1
    })),
    this.has_opted_out_tracking() ? this._gdpr_update_persistence({
        clear_persistence: !0
    }) : !this.has_opted_in_tracking() && (this.get_config(`opt_out_tracking_by_default`) || G.cookie.get(`mp_optout`)) && (G.cookie.remove(`mp_optout`),
    this.opt_out_tracking({
        clear_persistence: this.get_config(`opt_out_persistence_by_default`)
    }))
}
,
Q.prototype._gdpr_update_persistence = function(e) {
    var t;
    if (e && e.clear_persistence)
        t = !0;
    else if (e && e.enable_persistence)
        t = !1;
    else
        return;
    !this.get_config(`disable_persistence`) && this.persistence.disabled !== t && this.persistence.set_disabled(t),
    t ? (this.stop_batch_senders(),
    this.stop_session_recording()) : this._batchers_were_started && this.start_batch_senders()
}
,
Q.prototype._gdpr_call_func = function(e, t) {
    return t = G.extend({
        track: G.bind(this.track, this),
        persistence_type: this.get_config(`opt_out_tracking_persistence_type`),
        cookie_prefix: this.get_config(`opt_out_tracking_cookie_prefix`),
        cookie_expiration: this.get_config(`cookie_expiration`),
        cross_site_cookie: this.get_config(`cross_site_cookie`),
        cross_subdomain_cookie: this.get_config(`cross_subdomain_cookie`),
        cookie_domain: this.get_config(`cookie_domain`),
        secure_cookie: this.get_config(`secure_cookie`),
        ignore_dnt: this.get_config(`ignore_dnt`)
    }, t),
    G.localStorage.is_supported() || (t.persistence_type = `cookie`),
    e(this.get_config(`token`), {
        track: t.track,
        trackEventName: t.track_event_name,
        trackProperties: t.track_properties,
        persistenceType: t.persistence_type,
        persistencePrefix: t.cookie_prefix,
        cookieDomain: t.cookie_domain,
        cookieExpiration: t.cookie_expiration,
        crossSiteCookie: t.cross_site_cookie,
        crossSubdomainCookie: t.cross_subdomain_cookie,
        secureCookie: t.secure_cookie,
        ignoreDnt: t.ignore_dnt
    })
}
,
Q.prototype.opt_in_tracking = function(e) {
    e = G.extend({
        enable_persistence: !0
    }, e),
    this._gdpr_call_func(Ty, e),
    this._gdpr_update_persistence(e)
}
,
Q.prototype.opt_out_tracking = function(e) {
    e = G.extend({
        clear_persistence: !0,
        delete_user: !0
    }, e),
    e.delete_user && this.people && this.people._identify_called() && (this.people.delete_user(),
    this.people.clear_charges()),
    this._gdpr_call_func(Ey, e),
    this._gdpr_update_persistence(e)
}
,
Q.prototype.has_opted_in_tracking = function(e) {
    return this._gdpr_call_func(Dy, e)
}
,
Q.prototype.has_opted_out_tracking = function(e) {
    return this._gdpr_call_func(Oy, e)
}
,
Q.prototype.clear_opt_in_out_tracking = function(e) {
    e = G.extend({
        enable_persistence: !0
    }, e),
    this._gdpr_call_func(My, e),
    this._gdpr_update_persistence(e)
}
,
Q.prototype.report_error = function(e, t) {
    K.error.apply(K.error, arguments);
    try {
        !t && !(e instanceof Error) && (e = Error(e)),
        this.get_config(`error_reporter`)(e, t)
    } catch (e) {
        K.error(e)
    }
}
,
Q.prototype.add_hook = function(e, t) {
    this.hooks[e] || (this.hooks[e] = []),
    this.hooks[e].push(t)
}
,
Q.prototype.remove_hook = function(e, t) {
    var n;
    this.hooks[e] && (n = this.hooks[e].indexOf(t),
    n === -1 ? K.log(`remove_hook failed. Matching hook was not found`) : this.hooks[e].splice(n, 1))
}
,
Q.prototype.init = Q.prototype.init,
Q.prototype.reset = Q.prototype.reset,
Q.prototype.enable = Q.prototype.enable,
Q.prototype.disable = Q.prototype.disable,
Q.prototype.time_event = Q.prototype.time_event,
Q.prototype.track = Q.prototype.track,
Q.prototype.track_links = Q.prototype.track_links,
Q.prototype.track_forms = Q.prototype.track_forms,
Q.prototype.track_pageview = Q.prototype.track_pageview,
Q.prototype.register = Q.prototype.register,
Q.prototype.register_once = Q.prototype.register_once,
Q.prototype.unregister = Q.prototype.unregister,
Q.prototype.identify = Q.prototype.identify,
Q.prototype.alias = Q.prototype.alias,
Q.prototype.name_tag = Q.prototype.name_tag,
Q.prototype.set_config = Q.prototype.set_config,
Q.prototype.get_config = Q.prototype.get_config,
Q.prototype.get_api_host = Q.prototype.get_api_host,
Q.prototype.get_property = Q.prototype.get_property,
Q.prototype.get_distinct_id = Q.prototype.get_distinct_id,
Q.prototype.toString = Q.prototype.toString,
Q.prototype.opt_out_tracking = Q.prototype.opt_out_tracking,
Q.prototype.opt_in_tracking = Q.prototype.opt_in_tracking,
Q.prototype.has_opted_out_tracking = Q.prototype.has_opted_out_tracking,
Q.prototype.has_opted_in_tracking = Q.prototype.has_opted_in_tracking,
Q.prototype.clear_opt_in_out_tracking = Q.prototype.clear_opt_in_out_tracking,
Q.prototype.get_group = Q.prototype.get_group,
Q.prototype.set_group = Q.prototype.set_group,
Q.prototype.add_group = Q.prototype.add_group,
Q.prototype.remove_group = Q.prototype.remove_group,
Q.prototype.add_hook = Q.prototype.add_hook,
Q.prototype.remove_hook = Q.prototype.remove_hook,
Q.prototype.track_with_groups = Q.prototype.track_with_groups,
Q.prototype.start_batch_senders = Q.prototype.start_batch_senders,
Q.prototype.stop_batch_senders = Q.prototype.stop_batch_senders,
Q.prototype.start_session_recording = Q.prototype.start_session_recording,
Q.prototype.stop_session_recording = Q.prototype.stop_session_recording,
Q.prototype.pause_session_recording = Q.prototype.pause_session_recording,
Q.prototype.resume_session_recording = Q.prototype.resume_session_recording,
Q.prototype.get_session_recording_properties = Q.prototype.get_session_recording_properties,
Q.prototype.get_session_replay_url = Q.prototype.get_session_replay_url,
Q.prototype.get_tab_id = Q.prototype.get_tab_id,
Q.prototype.DEFAULT_API_ROUTES = bC,
Q.prototype.__get_recorder = Q.prototype.__get_recorder,
Q.prototype.__get_recording_init_promise = Q.prototype.__get_recording_init_promise,
Z.prototype.properties = Z.prototype.properties,
Z.prototype.update_search_keyword = Z.prototype.update_search_keyword,
Z.prototype.update_referrer_info = Z.prototype.update_referrer_info,
Z.prototype.get_cross_subdomain = Z.prototype.get_cross_subdomain,
Z.prototype.clear = Z.prototype.clear;
var EC = {}
  , DC = function() {
    G.each(EC, function(e, t) {
        t !== uC && (sC[t] = e)
    }),
    sC._ = G
}
  , OC = function() {
    sC.init = function(e, t, n) {
        if (n)
            return sC[n] || (sC[n] = EC[n] = CC(e, t, n),
            sC[n]._loaded()),
            sC[n];
        var r = sC;
        EC[uC] ? r = EC[uC] : e && (r = CC(e, t, uC),
        r._loaded(),
        EC[uC] = r),
        sC = r,
        aC === lC && (T[uC] = sC),
        DC()
    }
}
  , kC = function() {
    function e() {
        e.done || (e.done = !0,
        SC = !0,
        vC = !1,
        G.each(EC, function(e) {
            e._dom_loaded()
        }))
    }
    function t() {
        try {
            W.documentElement.doScroll(`left`)
        } catch {
            setTimeout(t, 1);
            return
        }
        e()
    }
    if (W.addEventListener)
        W.readyState === `complete` ? e() : W.addEventListener(`DOMContentLoaded`, e, !1);
    else if (W.attachEvent) {
        W.attachEvent(`onreadystatechange`, e);
        var n = !1;
        try {
            n = T.frameElement === null
        } catch {}
        W.documentElement.doScroll && n && t()
    }
    G.register_event(T, `load`, e, !0)
};
function AC(e) {
    return oC = e,
    aC = cC,
    sC = new Q,
    OC(),
    sC.init(),
    kC(),
    sC
}
function jC(e, t) {
    t()
}
var MC = AC(jC);
function NC(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, `default`) ? e.default : e
}
var PC, FC;
function IC() {
    if (FC)
        return PC;
    FC = 1;
    let e = 2147483647
      , t = /^xn--/
      , n = /[^\0-\x7F]/
      , r = /[\x2E\u3002\uFF0E\uFF61]/g
      , i = {
        overflow: `Overflow: input needs wider integers to process`,
        "not-basic": `Illegal input >= 0x80 (not a basic code point)`,
        "invalid-input": `Invalid input`
    }
      , a = Math.floor
      , o = String.fromCharCode;
    function s(e) {
        throw RangeError(i[e])
    }
    function c(e, t) {
        let n = []
          , r = e.length;
        for (; r--; )
            n[r] = t(e[r]);
        return n
    }
    function l(e, t) {
        let n = e.split(`@`)
          , i = ``;
        n.length > 1 && (i = n[0] + `@`,
        e = n[1]),
        e = e.replace(r, `.`);
        let a = c(e.split(`.`), t).join(`.`);
        return i + a
    }
    function u(e) {
        let t = []
          , n = 0
          , r = e.length;
        for (; n < r; ) {
            let i = e.charCodeAt(n++);
            if (i >= 55296 && i <= 56319 && n < r) {
                let r = e.charCodeAt(n++);
                (r & 64512) == 56320 ? t.push(((i & 1023) << 10) + (r & 1023) + 65536) : (t.push(i),
                n--)
            } else
                t.push(i)
        }
        return t
    }
    let d = e => String.fromCodePoint(...e)
      , f = function(e) {
        return e >= 48 && e < 58 ? 26 + (e - 48) : e >= 65 && e < 91 ? e - 65 : e >= 97 && e < 123 ? e - 97 : 36
    }
      , p = function(e, t) {
        return e + 22 + 75 * (e < 26) - ((t != 0) << 5)
    }
      , m = function(e, t, n) {
        let r = 0;
        for (e = n ? a(e / 700) : e >> 1,
        e += a(e / t); e > 455; r += 36)
            e = a(e / 35);
        return a(r + 36 * e / (e + 38))
    }
      , h = function(t) {
        let n = []
          , r = t.length
          , i = 0
          , o = 128
          , c = 72
          , l = t.lastIndexOf(`-`);
        l < 0 && (l = 0);
        for (let e = 0; e < l; ++e)
            t.charCodeAt(e) >= 128 && s(`not-basic`),
            n.push(t.charCodeAt(e));
        for (let u = l > 0 ? l + 1 : 0; u < r; ) {
            let l = i;
            for (let n = 1, o = 36; ; o += 36) {
                u >= r && s(`invalid-input`);
                let l = f(t.charCodeAt(u++));
                l >= 36 && s(`invalid-input`),
                l > a((e - i) / n) && s(`overflow`),
                i += l * n;
                let d = o <= c ? 1 : o >= c + 26 ? 26 : o - c;
                if (l < d)
                    break;
                let p = 36 - d;
                n > a(e / p) && s(`overflow`),
                n *= p
            }
            let d = n.length + 1;
            c = m(i - l, d, l == 0),
            a(i / d) > e - o && s(`overflow`),
            o += a(i / d),
            i %= d,
            n.splice(i++, 0, o)
        }
        return String.fromCodePoint(...n)
    }
      , g = function(t) {
        let n = [];
        t = u(t);
        let r = t.length
          , i = 128
          , c = 0
          , l = 72;
        for (let e of t)
            e < 128 && n.push(o(e));
        let d = n.length
          , f = d;
        for (d && n.push(`-`); f < r; ) {
            let r = e;
            for (let e of t)
                e >= i && e < r && (r = e);
            let u = f + 1;
            r - i > a((e - c) / u) && s(`overflow`),
            c += (r - i) * u,
            i = r;
            for (let r of t)
                if (r < i && ++c > e && s(`overflow`),
                r === i) {
                    let e = c;
                    for (let t = 36; ; t += 36) {
                        let r = t <= l ? 1 : t >= l + 26 ? 26 : t - l;
                        if (e < r)
                            break;
                        let i = e - r
                          , s = 36 - r;
                        n.push(o(p(r + i % s, 0))),
                        e = a(i / s)
                    }
                    n.push(o(p(e, 0))),
                    l = m(c, u, f === d),
                    c = 0,
                    ++f
                }
            ++c,
            ++i
        }
        return n.join(``)
    };
    return PC = {
        version: `2.3.1`,
        ucs2: {
            decode: u,
            encode: d
        },
        decode: h,
        encode: g,
        toASCII: function(e) {
            return l(e, function(e) {
                return n.test(e) ? `xn--` + g(e) : e
            })
        },
        toUnicode: function(e) {
            return l(e, function(e) {
                return t.test(e) ? h(e.slice(4).toLowerCase()) : e
            })
        }
    },
    PC
}
var LC = NC(IC())
  , RC = `ac,com.ac,edu.ac,gov.ac,mil.ac,net.ac,org.ac,ad,ae,ac.ae,co.ae,gov.ae,mil.ae,net.ae,org.ae,sch.ae,aero,airline.aero,airport.aero,accident-investigation.aero,accident-prevention.aero,aerobatic.aero,aeroclub.aero,aerodrome.aero,agents.aero,air-surveillance.aero,air-traffic-control.aero,aircraft.aero,airtraffic.aero,ambulance.aero,association.aero,author.aero,ballooning.aero,broker.aero,caa.aero,cargo.aero,catering.aero,certification.aero,championship.aero,charter.aero,civilaviation.aero,club.aero,conference.aero,consultant.aero,consulting.aero,control.aero,council.aero,crew.aero,design.aero,dgca.aero,educator.aero,emergency.aero,engine.aero,engineer.aero,entertainment.aero,equipment.aero,exchange.aero,express.aero,federation.aero,flight.aero,freight.aero,fuel.aero,gliding.aero,government.aero,groundhandling.aero,group.aero,hanggliding.aero,homebuilt.aero,insurance.aero,journal.aero,journalist.aero,leasing.aero,logistics.aero,magazine.aero,maintenance.aero,marketplace.aero,media.aero,microlight.aero,modelling.aero,navigation.aero,parachuting.aero,paragliding.aero,passenger-association.aero,pilot.aero,press.aero,production.aero,recreation.aero,repbody.aero,res.aero,research.aero,rotorcraft.aero,safety.aero,scientist.aero,services.aero,show.aero,skydiving.aero,software.aero,student.aero,taxi.aero,trader.aero,trading.aero,trainer.aero,union.aero,workinggroup.aero,works.aero,af,com.af,edu.af,gov.af,net.af,org.af,ag,co.ag,com.ag,net.ag,nom.ag,org.ag,ai,com.ai,net.ai,off.ai,org.ai,al,com.al,edu.al,gov.al,mil.al,net.al,org.al,am,co.am,com.am,commune.am,net.am,org.am,ao,co.ao,ed.ao,edu.ao,gov.ao,gv.ao,it.ao,og.ao,org.ao,pb.ao,aq,ar,bet.ar,com.ar,coop.ar,edu.ar,gob.ar,gov.ar,int.ar,mil.ar,musica.ar,mutual.ar,net.ar,org.ar,senasa.ar,tur.ar,arpa,e164.arpa,home.arpa,in-addr.arpa,ip6.arpa,iris.arpa,uri.arpa,urn.arpa,as,gov.as,asia,at,ac.at,sth.ac.at,co.at,gv.at,or.at,au,asn.au,com.au,edu.au,gov.au,id.au,net.au,org.au,conf.au,oz.au,act.au,nsw.au,nt.au,qld.au,sa.au,tas.au,vic.au,wa.au,act.edu.au,catholic.edu.au,nsw.edu.au,nt.edu.au,qld.edu.au,sa.edu.au,tas.edu.au,vic.edu.au,wa.edu.au,qld.gov.au,sa.gov.au,tas.gov.au,vic.gov.au,wa.gov.au,schools.nsw.edu.au,aw,com.aw,ax,az,biz.az,com.az,edu.az,gov.az,info.az,int.az,mil.az,name.az,net.az,org.az,pp.az,pro.az,ba,com.ba,edu.ba,gov.ba,mil.ba,net.ba,org.ba,bb,biz.bb,co.bb,com.bb,edu.bb,gov.bb,info.bb,net.bb,org.bb,store.bb,tv.bb,*.bd,be,ac.be,bf,gov.bf,bg,0.bg,1.bg,2.bg,3.bg,4.bg,5.bg,6.bg,7.bg,8.bg,9.bg,a.bg,b.bg,c.bg,d.bg,e.bg,f.bg,g.bg,h.bg,i.bg,j.bg,k.bg,l.bg,m.bg,n.bg,o.bg,p.bg,q.bg,r.bg,s.bg,t.bg,u.bg,v.bg,w.bg,x.bg,y.bg,z.bg,bh,com.bh,edu.bh,gov.bh,net.bh,org.bh,bi,co.bi,com.bi,edu.bi,or.bi,org.bi,biz,bj,africa.bj,agro.bj,architectes.bj,assur.bj,avocats.bj,co.bj,com.bj,eco.bj,econo.bj,edu.bj,info.bj,loisirs.bj,money.bj,net.bj,org.bj,ote.bj,restaurant.bj,resto.bj,tourism.bj,univ.bj,bm,com.bm,edu.bm,gov.bm,net.bm,org.bm,bn,com.bn,edu.bn,gov.bn,net.bn,org.bn,bo,com.bo,edu.bo,gob.bo,int.bo,mil.bo,net.bo,org.bo,tv.bo,web.bo,academia.bo,agro.bo,arte.bo,blog.bo,bolivia.bo,ciencia.bo,cooperativa.bo,democracia.bo,deporte.bo,ecologia.bo,economia.bo,empresa.bo,indigena.bo,industria.bo,info.bo,medicina.bo,movimiento.bo,musica.bo,natural.bo,nombre.bo,noticias.bo,patria.bo,plurinacional.bo,politica.bo,profesional.bo,pueblo.bo,revista.bo,salud.bo,tecnologia.bo,tksat.bo,transporte.bo,wiki.bo,br,9guacu.br,abc.br,adm.br,adv.br,agr.br,aju.br,am.br,anani.br,aparecida.br,app.br,arq.br,art.br,ato.br,b.br,barueri.br,belem.br,bet.br,bhz.br,bib.br,bio.br,blog.br,bmd.br,boavista.br,bsb.br,campinagrande.br,campinas.br,caxias.br,cim.br,cng.br,cnt.br,com.br,contagem.br,coop.br,coz.br,cri.br,cuiaba.br,curitiba.br,def.br,des.br,det.br,dev.br,ecn.br,eco.br,edu.br,emp.br,enf.br,eng.br,esp.br,etc.br,eti.br,far.br,feira.br,flog.br,floripa.br,fm.br,fnd.br,fortal.br,fot.br,foz.br,fst.br,g12.br,geo.br,ggf.br,goiania.br,gov.br,ac.gov.br,al.gov.br,am.gov.br,ap.gov.br,ba.gov.br,ce.gov.br,df.gov.br,es.gov.br,go.gov.br,ma.gov.br,mg.gov.br,ms.gov.br,mt.gov.br,pa.gov.br,pb.gov.br,pe.gov.br,pi.gov.br,pr.gov.br,rj.gov.br,rn.gov.br,ro.gov.br,rr.gov.br,rs.gov.br,sc.gov.br,se.gov.br,sp.gov.br,to.gov.br,gru.br,imb.br,ind.br,inf.br,jab.br,jampa.br,jdf.br,joinville.br,jor.br,jus.br,leg.br,leilao.br,lel.br,log.br,londrina.br,macapa.br,maceio.br,manaus.br,maringa.br,mat.br,med.br,mil.br,morena.br,mp.br,mus.br,natal.br,net.br,niteroi.br,*.nom.br,not.br,ntr.br,odo.br,ong.br,org.br,osasco.br,palmas.br,poa.br,ppg.br,pro.br,psc.br,psi.br,pvh.br,qsl.br,radio.br,rec.br,recife.br,rep.br,ribeirao.br,rio.br,riobranco.br,riopreto.br,salvador.br,sampa.br,santamaria.br,santoandre.br,saobernardo.br,saogonca.br,seg.br,sjc.br,slg.br,slz.br,sorocaba.br,srv.br,taxi.br,tc.br,tec.br,teo.br,the.br,tmp.br,trd.br,tur.br,tv.br,udi.br,vet.br,vix.br,vlog.br,wiki.br,zlg.br,bs,com.bs,edu.bs,gov.bs,net.bs,org.bs,bt,com.bt,edu.bt,gov.bt,net.bt,org.bt,bv,bw,co.bw,org.bw,by,gov.by,mil.by,com.by,of.by,bz,co.bz,com.bz,edu.bz,gov.bz,net.bz,org.bz,ca,ab.ca,bc.ca,mb.ca,nb.ca,nf.ca,nl.ca,ns.ca,nt.ca,nu.ca,on.ca,pe.ca,qc.ca,sk.ca,yk.ca,gc.ca,cat,cc,cd,gov.cd,cf,cg,ch,ci,ac.ci,aéroport.ci,asso.ci,co.ci,com.ci,ed.ci,edu.ci,go.ci,gouv.ci,int.ci,net.ci,or.ci,org.ci,*.ck,!www.ck,cl,co.cl,gob.cl,gov.cl,mil.cl,cm,co.cm,com.cm,gov.cm,net.cm,cn,ac.cn,com.cn,edu.cn,gov.cn,mil.cn,net.cn,org.cn,公司.cn,網絡.cn,网络.cn,ah.cn,bj.cn,cq.cn,fj.cn,gd.cn,gs.cn,gx.cn,gz.cn,ha.cn,hb.cn,he.cn,hi.cn,hk.cn,hl.cn,hn.cn,jl.cn,js.cn,jx.cn,ln.cn,mo.cn,nm.cn,nx.cn,qh.cn,sc.cn,sd.cn,sh.cn,sn.cn,sx.cn,tj.cn,tw.cn,xj.cn,xz.cn,yn.cn,zj.cn,co,com.co,edu.co,gov.co,mil.co,net.co,nom.co,org.co,com,coop,cr,ac.cr,co.cr,ed.cr,fi.cr,go.cr,or.cr,sa.cr,cu,com.cu,edu.cu,gob.cu,inf.cu,nat.cu,net.cu,org.cu,cv,com.cv,edu.cv,id.cv,int.cv,net.cv,nome.cv,org.cv,publ.cv,cw,com.cw,edu.cw,net.cw,org.cw,cx,gov.cx,cy,ac.cy,biz.cy,com.cy,ekloges.cy,gov.cy,ltd.cy,mil.cy,net.cy,org.cy,press.cy,pro.cy,tm.cy,cz,de,dj,dk,dm,co.dm,com.dm,edu.dm,gov.dm,net.dm,org.dm,do,art.do,com.do,edu.do,gob.do,gov.do,mil.do,net.do,org.do,sld.do,web.do,dz,art.dz,asso.dz,com.dz,edu.dz,gov.dz,net.dz,org.dz,pol.dz,soc.dz,tm.dz,ec,com.ec,edu.ec,fin.ec,gob.ec,gov.ec,info.ec,k12.ec,med.ec,mil.ec,net.ec,org.ec,pro.ec,edu,ee,aip.ee,com.ee,edu.ee,fie.ee,gov.ee,lib.ee,med.ee,org.ee,pri.ee,riik.ee,eg,ac.eg,com.eg,edu.eg,eun.eg,gov.eg,info.eg,me.eg,mil.eg,name.eg,net.eg,org.eg,sci.eg,sport.eg,tv.eg,*.er,es,com.es,edu.es,gob.es,nom.es,org.es,et,biz.et,com.et,edu.et,gov.et,info.et,name.et,net.et,org.et,eu,fi,aland.fi,fj,ac.fj,biz.fj,com.fj,gov.fj,info.fj,mil.fj,name.fj,net.fj,org.fj,pro.fj,*.fk,fm,com.fm,edu.fm,net.fm,org.fm,fo,fr,asso.fr,com.fr,gouv.fr,nom.fr,prd.fr,tm.fr,avoues.fr,cci.fr,greta.fr,huissier-justice.fr,ga,gb,gd,edu.gd,gov.gd,ge,com.ge,edu.ge,gov.ge,net.ge,org.ge,pvt.ge,school.ge,gf,gg,co.gg,net.gg,org.gg,gh,com.gh,edu.gh,gov.gh,mil.gh,org.gh,gi,com.gi,edu.gi,gov.gi,ltd.gi,mod.gi,org.gi,gl,co.gl,com.gl,edu.gl,net.gl,org.gl,gm,gn,ac.gn,com.gn,edu.gn,gov.gn,net.gn,org.gn,gov,gp,asso.gp,com.gp,edu.gp,mobi.gp,net.gp,org.gp,gq,gr,com.gr,edu.gr,gov.gr,net.gr,org.gr,gs,gt,com.gt,edu.gt,gob.gt,ind.gt,mil.gt,net.gt,org.gt,gu,com.gu,edu.gu,gov.gu,guam.gu,info.gu,net.gu,org.gu,web.gu,gw,gy,co.gy,com.gy,edu.gy,gov.gy,net.gy,org.gy,hk,com.hk,edu.hk,gov.hk,idv.hk,net.hk,org.hk,个人.hk,個人.hk,公司.hk,政府.hk,敎育.hk,教育.hk,箇人.hk,組織.hk,組织.hk,網絡.hk,網络.hk,组織.hk,组织.hk,网絡.hk,网络.hk,hm,hn,com.hn,edu.hn,gob.hn,mil.hn,net.hn,org.hn,hr,com.hr,from.hr,iz.hr,name.hr,ht,adult.ht,art.ht,asso.ht,com.ht,coop.ht,edu.ht,firm.ht,gouv.ht,info.ht,med.ht,net.ht,org.ht,perso.ht,pol.ht,pro.ht,rel.ht,shop.ht,hu,2000.hu,agrar.hu,bolt.hu,casino.hu,city.hu,co.hu,erotica.hu,erotika.hu,film.hu,forum.hu,games.hu,hotel.hu,info.hu,ingatlan.hu,jogasz.hu,konyvelo.hu,lakas.hu,media.hu,news.hu,org.hu,priv.hu,reklam.hu,sex.hu,shop.hu,sport.hu,suli.hu,szex.hu,tm.hu,tozsde.hu,utazas.hu,video.hu,id,ac.id,biz.id,co.id,desa.id,go.id,mil.id,my.id,net.id,or.id,ponpes.id,sch.id,web.id,ie,gov.ie,il,ac.il,co.il,gov.il,idf.il,k12.il,muni.il,net.il,org.il,ישראל,אקדמיה.ישראל,ישוב.ישראל,צהל.ישראל,ממשל.ישראל,im,ac.im,co.im,ltd.co.im,plc.co.im,com.im,net.im,org.im,tt.im,tv.im,in,5g.in,6g.in,ac.in,ai.in,am.in,bihar.in,biz.in,business.in,ca.in,cn.in,co.in,com.in,coop.in,cs.in,delhi.in,dr.in,edu.in,er.in,firm.in,gen.in,gov.in,gujarat.in,ind.in,info.in,int.in,internet.in,io.in,me.in,mil.in,net.in,nic.in,org.in,pg.in,post.in,pro.in,res.in,travel.in,tv.in,uk.in,up.in,us.in,info,int,eu.int,io,co.io,com.io,edu.io,gov.io,mil.io,net.io,nom.io,org.io,iq,com.iq,edu.iq,gov.iq,mil.iq,net.iq,org.iq,ir,ac.ir,co.ir,gov.ir,id.ir,net.ir,org.ir,sch.ir,ایران.ir,ايران.ir,is,it,edu.it,gov.it,abr.it,abruzzo.it,aosta-valley.it,aostavalley.it,bas.it,basilicata.it,cal.it,calabria.it,cam.it,campania.it,emilia-romagna.it,emiliaromagna.it,emr.it,friuli-v-giulia.it,friuli-ve-giulia.it,friuli-vegiulia.it,friuli-venezia-giulia.it,friuli-veneziagiulia.it,friuli-vgiulia.it,friuliv-giulia.it,friulive-giulia.it,friulivegiulia.it,friulivenezia-giulia.it,friuliveneziagiulia.it,friulivgiulia.it,fvg.it,laz.it,lazio.it,lig.it,liguria.it,lom.it,lombardia.it,lombardy.it,lucania.it,mar.it,marche.it,mol.it,molise.it,piedmont.it,piemonte.it,pmn.it,pug.it,puglia.it,sar.it,sardegna.it,sardinia.it,sic.it,sicilia.it,sicily.it,taa.it,tos.it,toscana.it,trentin-sud-tirol.it,trentin-süd-tirol.it,trentin-sudtirol.it,trentin-südtirol.it,trentin-sued-tirol.it,trentin-suedtirol.it,trentino.it,trentino-a-adige.it,trentino-aadige.it,trentino-alto-adige.it,trentino-altoadige.it,trentino-s-tirol.it,trentino-stirol.it,trentino-sud-tirol.it,trentino-süd-tirol.it,trentino-sudtirol.it,trentino-südtirol.it,trentino-sued-tirol.it,trentino-suedtirol.it,trentinoa-adige.it,trentinoaadige.it,trentinoalto-adige.it,trentinoaltoadige.it,trentinos-tirol.it,trentinostirol.it,trentinosud-tirol.it,trentinosüd-tirol.it,trentinosudtirol.it,trentinosüdtirol.it,trentinosued-tirol.it,trentinosuedtirol.it,trentinsud-tirol.it,trentinsüd-tirol.it,trentinsudtirol.it,trentinsüdtirol.it,trentinsued-tirol.it,trentinsuedtirol.it,tuscany.it,umb.it,umbria.it,val-d-aosta.it,val-daosta.it,vald-aosta.it,valdaosta.it,valle-aosta.it,valle-d-aosta.it,valle-daosta.it,valleaosta.it,valled-aosta.it,valledaosta.it,vallee-aoste.it,vallée-aoste.it,vallee-d-aoste.it,vallée-d-aoste.it,valleeaoste.it,valléeaoste.it,valleedaoste.it,valléedaoste.it,vao.it,vda.it,ven.it,veneto.it,ag.it,agrigento.it,al.it,alessandria.it,alto-adige.it,altoadige.it,an.it,ancona.it,andria-barletta-trani.it,andria-trani-barletta.it,andriabarlettatrani.it,andriatranibarletta.it,ao.it,aosta.it,aoste.it,ap.it,aq.it,aquila.it,ar.it,arezzo.it,ascoli-piceno.it,ascolipiceno.it,asti.it,at.it,av.it,avellino.it,ba.it,balsan.it,balsan-sudtirol.it,balsan-südtirol.it,balsan-suedtirol.it,bari.it,barletta-trani-andria.it,barlettatraniandria.it,belluno.it,benevento.it,bergamo.it,bg.it,bi.it,biella.it,bl.it,bn.it,bo.it,bologna.it,bolzano.it,bolzano-altoadige.it,bozen.it,bozen-sudtirol.it,bozen-südtirol.it,bozen-suedtirol.it,br.it,brescia.it,brindisi.it,bs.it,bt.it,bulsan.it,bulsan-sudtirol.it,bulsan-südtirol.it,bulsan-suedtirol.it,bz.it,ca.it,cagliari.it,caltanissetta.it,campidano-medio.it,campidanomedio.it,campobasso.it,carbonia-iglesias.it,carboniaiglesias.it,carrara-massa.it,carraramassa.it,caserta.it,catania.it,catanzaro.it,cb.it,ce.it,cesena-forli.it,cesena-forlì.it,cesenaforli.it,cesenaforlì.it,ch.it,chieti.it,ci.it,cl.it,cn.it,co.it,como.it,cosenza.it,cr.it,cremona.it,crotone.it,cs.it,ct.it,cuneo.it,cz.it,dell-ogliastra.it,dellogliastra.it,en.it,enna.it,fc.it,fe.it,fermo.it,ferrara.it,fg.it,fi.it,firenze.it,florence.it,fm.it,foggia.it,forli-cesena.it,forlì-cesena.it,forlicesena.it,forlìcesena.it,fr.it,frosinone.it,ge.it,genoa.it,genova.it,go.it,gorizia.it,gr.it,grosseto.it,iglesias-carbonia.it,iglesiascarbonia.it,im.it,imperia.it,is.it,isernia.it,kr.it,la-spezia.it,laquila.it,laspezia.it,latina.it,lc.it,le.it,lecce.it,lecco.it,li.it,livorno.it,lo.it,lodi.it,lt.it,lu.it,lucca.it,macerata.it,mantova.it,massa-carrara.it,massacarrara.it,matera.it,mb.it,mc.it,me.it,medio-campidano.it,mediocampidano.it,messina.it,mi.it,milan.it,milano.it,mn.it,mo.it,modena.it,monza.it,monza-brianza.it,monza-e-della-brianza.it,monzabrianza.it,monzaebrianza.it,monzaedellabrianza.it,ms.it,mt.it,na.it,naples.it,napoli.it,no.it,novara.it,nu.it,nuoro.it,og.it,ogliastra.it,olbia-tempio.it,olbiatempio.it,or.it,oristano.it,ot.it,pa.it,padova.it,padua.it,palermo.it,parma.it,pavia.it,pc.it,pd.it,pe.it,perugia.it,pesaro-urbino.it,pesarourbino.it,pescara.it,pg.it,pi.it,piacenza.it,pisa.it,pistoia.it,pn.it,po.it,pordenone.it,potenza.it,pr.it,prato.it,pt.it,pu.it,pv.it,pz.it,ra.it,ragusa.it,ravenna.it,rc.it,re.it,reggio-calabria.it,reggio-emilia.it,reggiocalabria.it,reggioemilia.it,rg.it,ri.it,rieti.it,rimini.it,rm.it,rn.it,ro.it,roma.it,rome.it,rovigo.it,sa.it,salerno.it,sassari.it,savona.it,si.it,siena.it,siracusa.it,so.it,sondrio.it,sp.it,sr.it,ss.it,südtirol.it,suedtirol.it,sv.it,ta.it,taranto.it,te.it,tempio-olbia.it,tempioolbia.it,teramo.it,terni.it,tn.it,to.it,torino.it,tp.it,tr.it,trani-andria-barletta.it,trani-barletta-andria.it,traniandriabarletta.it,tranibarlettaandria.it,trapani.it,trento.it,treviso.it,trieste.it,ts.it,turin.it,tv.it,ud.it,udine.it,urbino-pesaro.it,urbinopesaro.it,va.it,varese.it,vb.it,vc.it,ve.it,venezia.it,venice.it,verbania.it,vercelli.it,verona.it,vi.it,vibo-valentia.it,vibovalentia.it,vicenza.it,viterbo.it,vr.it,vs.it,vt.it,vv.it,je,co.je,net.je,org.je,*.jm,jo,agri.jo,ai.jo,com.jo,edu.jo,eng.jo,fm.jo,gov.jo,mil.jo,net.jo,org.jo,per.jo,phd.jo,sch.jo,tv.jo,jobs,jp,ac.jp,ad.jp,co.jp,ed.jp,go.jp,gr.jp,lg.jp,ne.jp,or.jp,aichi.jp,akita.jp,aomori.jp,chiba.jp,ehime.jp,fukui.jp,fukuoka.jp,fukushima.jp,gifu.jp,gunma.jp,hiroshima.jp,hokkaido.jp,hyogo.jp,ibaraki.jp,ishikawa.jp,iwate.jp,kagawa.jp,kagoshima.jp,kanagawa.jp,kochi.jp,kumamoto.jp,kyoto.jp,mie.jp,miyagi.jp,miyazaki.jp,nagano.jp,nagasaki.jp,nara.jp,niigata.jp,oita.jp,okayama.jp,okinawa.jp,osaka.jp,saga.jp,saitama.jp,shiga.jp,shimane.jp,shizuoka.jp,tochigi.jp,tokushima.jp,tokyo.jp,tottori.jp,toyama.jp,wakayama.jp,yamagata.jp,yamaguchi.jp,yamanashi.jp,三重.jp,京都.jp,佐賀.jp,兵庫.jp,北海道.jp,千葉.jp,和歌山.jp,埼玉.jp,大分.jp,大阪.jp,奈良.jp,宮城.jp,宮崎.jp,富山.jp,山口.jp,山形.jp,山梨.jp,岐阜.jp,岡山.jp,岩手.jp,島根.jp,広島.jp,徳島.jp,愛媛.jp,愛知.jp,新潟.jp,東京.jp,栃木.jp,沖縄.jp,滋賀.jp,熊本.jp,石川.jp,神奈川.jp,福井.jp,福岡.jp,福島.jp,秋田.jp,群馬.jp,茨城.jp,長崎.jp,長野.jp,青森.jp,静岡.jp,香川.jp,高知.jp,鳥取.jp,鹿児島.jp,*.kawasaki.jp,!city.kawasaki.jp,*.kitakyushu.jp,!city.kitakyushu.jp,*.kobe.jp,!city.kobe.jp,*.nagoya.jp,!city.nagoya.jp,*.sapporo.jp,!city.sapporo.jp,*.sendai.jp,!city.sendai.jp,*.yokohama.jp,!city.yokohama.jp,aisai.aichi.jp,ama.aichi.jp,anjo.aichi.jp,asuke.aichi.jp,chiryu.aichi.jp,chita.aichi.jp,fuso.aichi.jp,gamagori.aichi.jp,handa.aichi.jp,hazu.aichi.jp,hekinan.aichi.jp,higashiura.aichi.jp,ichinomiya.aichi.jp,inazawa.aichi.jp,inuyama.aichi.jp,isshiki.aichi.jp,iwakura.aichi.jp,kanie.aichi.jp,kariya.aichi.jp,kasugai.aichi.jp,kira.aichi.jp,kiyosu.aichi.jp,komaki.aichi.jp,konan.aichi.jp,kota.aichi.jp,mihama.aichi.jp,miyoshi.aichi.jp,nishio.aichi.jp,nisshin.aichi.jp,obu.aichi.jp,oguchi.aichi.jp,oharu.aichi.jp,okazaki.aichi.jp,owariasahi.aichi.jp,seto.aichi.jp,shikatsu.aichi.jp,shinshiro.aichi.jp,shitara.aichi.jp,tahara.aichi.jp,takahama.aichi.jp,tobishima.aichi.jp,toei.aichi.jp,togo.aichi.jp,tokai.aichi.jp,tokoname.aichi.jp,toyoake.aichi.jp,toyohashi.aichi.jp,toyokawa.aichi.jp,toyone.aichi.jp,toyota.aichi.jp,tsushima.aichi.jp,yatomi.aichi.jp,akita.akita.jp,daisen.akita.jp,fujisato.akita.jp,gojome.akita.jp,hachirogata.akita.jp,happou.akita.jp,higashinaruse.akita.jp,honjo.akita.jp,honjyo.akita.jp,ikawa.akita.jp,kamikoani.akita.jp,kamioka.akita.jp,katagami.akita.jp,kazuno.akita.jp,kitaakita.akita.jp,kosaka.akita.jp,kyowa.akita.jp,misato.akita.jp,mitane.akita.jp,moriyoshi.akita.jp,nikaho.akita.jp,noshiro.akita.jp,odate.akita.jp,oga.akita.jp,ogata.akita.jp,semboku.akita.jp,yokote.akita.jp,yurihonjo.akita.jp,aomori.aomori.jp,gonohe.aomori.jp,hachinohe.aomori.jp,hashikami.aomori.jp,hiranai.aomori.jp,hirosaki.aomori.jp,itayanagi.aomori.jp,kuroishi.aomori.jp,misawa.aomori.jp,mutsu.aomori.jp,nakadomari.aomori.jp,noheji.aomori.jp,oirase.aomori.jp,owani.aomori.jp,rokunohe.aomori.jp,sannohe.aomori.jp,shichinohe.aomori.jp,shingo.aomori.jp,takko.aomori.jp,towada.aomori.jp,tsugaru.aomori.jp,tsuruta.aomori.jp,abiko.chiba.jp,asahi.chiba.jp,chonan.chiba.jp,chosei.chiba.jp,choshi.chiba.jp,chuo.chiba.jp,funabashi.chiba.jp,futtsu.chiba.jp,hanamigawa.chiba.jp,ichihara.chiba.jp,ichikawa.chiba.jp,ichinomiya.chiba.jp,inzai.chiba.jp,isumi.chiba.jp,kamagaya.chiba.jp,kamogawa.chiba.jp,kashiwa.chiba.jp,katori.chiba.jp,katsuura.chiba.jp,kimitsu.chiba.jp,kisarazu.chiba.jp,kozaki.chiba.jp,kujukuri.chiba.jp,kyonan.chiba.jp,matsudo.chiba.jp,midori.chiba.jp,mihama.chiba.jp,minamiboso.chiba.jp,mobara.chiba.jp,mutsuzawa.chiba.jp,nagara.chiba.jp,nagareyama.chiba.jp,narashino.chiba.jp,narita.chiba.jp,noda.chiba.jp,oamishirasato.chiba.jp,omigawa.chiba.jp,onjuku.chiba.jp,otaki.chiba.jp,sakae.chiba.jp,sakura.chiba.jp,shimofusa.chiba.jp,shirako.chiba.jp,shiroi.chiba.jp,shisui.chiba.jp,sodegaura.chiba.jp,sosa.chiba.jp,tako.chiba.jp,tateyama.chiba.jp,togane.chiba.jp,tohnosho.chiba.jp,tomisato.chiba.jp,urayasu.chiba.jp,yachimata.chiba.jp,yachiyo.chiba.jp,yokaichiba.chiba.jp,yokoshibahikari.chiba.jp,yotsukaido.chiba.jp,ainan.ehime.jp,honai.ehime.jp,ikata.ehime.jp,imabari.ehime.jp,iyo.ehime.jp,kamijima.ehime.jp,kihoku.ehime.jp,kumakogen.ehime.jp,masaki.ehime.jp,matsuno.ehime.jp,matsuyama.ehime.jp,namikata.ehime.jp,niihama.ehime.jp,ozu.ehime.jp,saijo.ehime.jp,seiyo.ehime.jp,shikokuchuo.ehime.jp,tobe.ehime.jp,toon.ehime.jp,uchiko.ehime.jp,uwajima.ehime.jp,yawatahama.ehime.jp,echizen.fukui.jp,eiheiji.fukui.jp,fukui.fukui.jp,ikeda.fukui.jp,katsuyama.fukui.jp,mihama.fukui.jp,minamiechizen.fukui.jp,obama.fukui.jp,ohi.fukui.jp,ono.fukui.jp,sabae.fukui.jp,sakai.fukui.jp,takahama.fukui.jp,tsuruga.fukui.jp,wakasa.fukui.jp,ashiya.fukuoka.jp,buzen.fukuoka.jp,chikugo.fukuoka.jp,chikuho.fukuoka.jp,chikujo.fukuoka.jp,chikushino.fukuoka.jp,chikuzen.fukuoka.jp,chuo.fukuoka.jp,dazaifu.fukuoka.jp,fukuchi.fukuoka.jp,hakata.fukuoka.jp,higashi.fukuoka.jp,hirokawa.fukuoka.jp,hisayama.fukuoka.jp,iizuka.fukuoka.jp,inatsuki.fukuoka.jp,kaho.fukuoka.jp,kasuga.fukuoka.jp,kasuya.fukuoka.jp,kawara.fukuoka.jp,keisen.fukuoka.jp,koga.fukuoka.jp,kurate.fukuoka.jp,kurogi.fukuoka.jp,kurume.fukuoka.jp,minami.fukuoka.jp,miyako.fukuoka.jp,miyama.fukuoka.jp,miyawaka.fukuoka.jp,mizumaki.fukuoka.jp,munakata.fukuoka.jp,nakagawa.fukuoka.jp,nakama.fukuoka.jp,nishi.fukuoka.jp,nogata.fukuoka.jp,ogori.fukuoka.jp,okagaki.fukuoka.jp,okawa.fukuoka.jp,oki.fukuoka.jp,omuta.fukuoka.jp,onga.fukuoka.jp,onojo.fukuoka.jp,oto.fukuoka.jp,saigawa.fukuoka.jp,sasaguri.fukuoka.jp,shingu.fukuoka.jp,shinyoshitomi.fukuoka.jp,shonai.fukuoka.jp,soeda.fukuoka.jp,sue.fukuoka.jp,tachiarai.fukuoka.jp,tagawa.fukuoka.jp,takata.fukuoka.jp,toho.fukuoka.jp,toyotsu.fukuoka.jp,tsuiki.fukuoka.jp,ukiha.fukuoka.jp,umi.fukuoka.jp,usui.fukuoka.jp,yamada.fukuoka.jp,yame.fukuoka.jp,yanagawa.fukuoka.jp,yukuhashi.fukuoka.jp,aizubange.fukushima.jp,aizumisato.fukushima.jp,aizuwakamatsu.fukushima.jp,asakawa.fukushima.jp,bandai.fukushima.jp,date.fukushima.jp,fukushima.fukushima.jp,furudono.fukushima.jp,futaba.fukushima.jp,hanawa.fukushima.jp,higashi.fukushima.jp,hirata.fukushima.jp,hirono.fukushima.jp,iitate.fukushima.jp,inawashiro.fukushima.jp,ishikawa.fukushima.jp,iwaki.fukushima.jp,izumizaki.fukushima.jp,kagamiishi.fukushima.jp,kaneyama.fukushima.jp,kawamata.fukushima.jp,kitakata.fukushima.jp,kitashiobara.fukushima.jp,koori.fukushima.jp,koriyama.fukushima.jp,kunimi.fukushima.jp,miharu.fukushima.jp,mishima.fukushima.jp,namie.fukushima.jp,nango.fukushima.jp,nishiaizu.fukushima.jp,nishigo.fukushima.jp,okuma.fukushima.jp,omotego.fukushima.jp,ono.fukushima.jp,otama.fukushima.jp,samegawa.fukushima.jp,shimogo.fukushima.jp,shirakawa.fukushima.jp,showa.fukushima.jp,soma.fukushima.jp,sukagawa.fukushima.jp,taishin.fukushima.jp,tamakawa.fukushima.jp,tanagura.fukushima.jp,tenei.fukushima.jp,yabuki.fukushima.jp,yamato.fukushima.jp,yamatsuri.fukushima.jp,yanaizu.fukushima.jp,yugawa.fukushima.jp,anpachi.gifu.jp,ena.gifu.jp,gifu.gifu.jp,ginan.gifu.jp,godo.gifu.jp,gujo.gifu.jp,hashima.gifu.jp,hichiso.gifu.jp,hida.gifu.jp,higashishirakawa.gifu.jp,ibigawa.gifu.jp,ikeda.gifu.jp,kakamigahara.gifu.jp,kani.gifu.jp,kasahara.gifu.jp,kasamatsu.gifu.jp,kawaue.gifu.jp,kitagata.gifu.jp,mino.gifu.jp,minokamo.gifu.jp,mitake.gifu.jp,mizunami.gifu.jp,motosu.gifu.jp,nakatsugawa.gifu.jp,ogaki.gifu.jp,sakahogi.gifu.jp,seki.gifu.jp,sekigahara.gifu.jp,shirakawa.gifu.jp,tajimi.gifu.jp,takayama.gifu.jp,tarui.gifu.jp,toki.gifu.jp,tomika.gifu.jp,wanouchi.gifu.jp,yamagata.gifu.jp,yaotsu.gifu.jp,yoro.gifu.jp,annaka.gunma.jp,chiyoda.gunma.jp,fujioka.gunma.jp,higashiagatsuma.gunma.jp,isesaki.gunma.jp,itakura.gunma.jp,kanna.gunma.jp,kanra.gunma.jp,katashina.gunma.jp,kawaba.gunma.jp,kiryu.gunma.jp,kusatsu.gunma.jp,maebashi.gunma.jp,meiwa.gunma.jp,midori.gunma.jp,minakami.gunma.jp,naganohara.gunma.jp,nakanojo.gunma.jp,nanmoku.gunma.jp,numata.gunma.jp,oizumi.gunma.jp,ora.gunma.jp,ota.gunma.jp,shibukawa.gunma.jp,shimonita.gunma.jp,shinto.gunma.jp,showa.gunma.jp,takasaki.gunma.jp,takayama.gunma.jp,tamamura.gunma.jp,tatebayashi.gunma.jp,tomioka.gunma.jp,tsukiyono.gunma.jp,tsumagoi.gunma.jp,ueno.gunma.jp,yoshioka.gunma.jp,asaminami.hiroshima.jp,daiwa.hiroshima.jp,etajima.hiroshima.jp,fuchu.hiroshima.jp,fukuyama.hiroshima.jp,hatsukaichi.hiroshima.jp,higashihiroshima.hiroshima.jp,hongo.hiroshima.jp,jinsekikogen.hiroshima.jp,kaita.hiroshima.jp,kui.hiroshima.jp,kumano.hiroshima.jp,kure.hiroshima.jp,mihara.hiroshima.jp,miyoshi.hiroshima.jp,naka.hiroshima.jp,onomichi.hiroshima.jp,osakikamijima.hiroshima.jp,otake.hiroshima.jp,saka.hiroshima.jp,sera.hiroshima.jp,seranishi.hiroshima.jp,shinichi.hiroshima.jp,shobara.hiroshima.jp,takehara.hiroshima.jp,abashiri.hokkaido.jp,abira.hokkaido.jp,aibetsu.hokkaido.jp,akabira.hokkaido.jp,akkeshi.hokkaido.jp,asahikawa.hokkaido.jp,ashibetsu.hokkaido.jp,ashoro.hokkaido.jp,assabu.hokkaido.jp,atsuma.hokkaido.jp,bibai.hokkaido.jp,biei.hokkaido.jp,bifuka.hokkaido.jp,bihoro.hokkaido.jp,biratori.hokkaido.jp,chippubetsu.hokkaido.jp,chitose.hokkaido.jp,date.hokkaido.jp,ebetsu.hokkaido.jp,embetsu.hokkaido.jp,eniwa.hokkaido.jp,erimo.hokkaido.jp,esan.hokkaido.jp,esashi.hokkaido.jp,fukagawa.hokkaido.jp,fukushima.hokkaido.jp,furano.hokkaido.jp,furubira.hokkaido.jp,haboro.hokkaido.jp,hakodate.hokkaido.jp,hamatonbetsu.hokkaido.jp,hidaka.hokkaido.jp,higashikagura.hokkaido.jp,higashikawa.hokkaido.jp,hiroo.hokkaido.jp,hokuryu.hokkaido.jp,hokuto.hokkaido.jp,honbetsu.hokkaido.jp,horokanai.hokkaido.jp,horonobe.hokkaido.jp,ikeda.hokkaido.jp,imakane.hokkaido.jp,ishikari.hokkaido.jp,iwamizawa.hokkaido.jp,iwanai.hokkaido.jp,kamifurano.hokkaido.jp,kamikawa.hokkaido.jp,kamishihoro.hokkaido.jp,kamisunagawa.hokkaido.jp,kamoenai.hokkaido.jp,kayabe.hokkaido.jp,kembuchi.hokkaido.jp,kikonai.hokkaido.jp,kimobetsu.hokkaido.jp,kitahiroshima.hokkaido.jp,kitami.hokkaido.jp,kiyosato.hokkaido.jp,koshimizu.hokkaido.jp,kunneppu.hokkaido.jp,kuriyama.hokkaido.jp,kuromatsunai.hokkaido.jp,kushiro.hokkaido.jp,kutchan.hokkaido.jp,kyowa.hokkaido.jp,mashike.hokkaido.jp,matsumae.hokkaido.jp,mikasa.hokkaido.jp,minamifurano.hokkaido.jp,mombetsu.hokkaido.jp,moseushi.hokkaido.jp,mukawa.hokkaido.jp,muroran.hokkaido.jp,naie.hokkaido.jp,nakagawa.hokkaido.jp,nakasatsunai.hokkaido.jp,nakatombetsu.hokkaido.jp,nanae.hokkaido.jp,nanporo.hokkaido.jp,nayoro.hokkaido.jp,nemuro.hokkaido.jp,niikappu.hokkaido.jp,niki.hokkaido.jp,nishiokoppe.hokkaido.jp,noboribetsu.hokkaido.jp,numata.hokkaido.jp,obihiro.hokkaido.jp,obira.hokkaido.jp,oketo.hokkaido.jp,okoppe.hokkaido.jp,otaru.hokkaido.jp,otobe.hokkaido.jp,otofuke.hokkaido.jp,otoineppu.hokkaido.jp,oumu.hokkaido.jp,ozora.hokkaido.jp,pippu.hokkaido.jp,rankoshi.hokkaido.jp,rebun.hokkaido.jp,rikubetsu.hokkaido.jp,rishiri.hokkaido.jp,rishirifuji.hokkaido.jp,saroma.hokkaido.jp,sarufutsu.hokkaido.jp,shakotan.hokkaido.jp,shari.hokkaido.jp,shibecha.hokkaido.jp,shibetsu.hokkaido.jp,shikabe.hokkaido.jp,shikaoi.hokkaido.jp,shimamaki.hokkaido.jp,shimizu.hokkaido.jp,shimokawa.hokkaido.jp,shinshinotsu.hokkaido.jp,shintoku.hokkaido.jp,shiranuka.hokkaido.jp,shiraoi.hokkaido.jp,shiriuchi.hokkaido.jp,sobetsu.hokkaido.jp,sunagawa.hokkaido.jp,taiki.hokkaido.jp,takasu.hokkaido.jp,takikawa.hokkaido.jp,takinoue.hokkaido.jp,teshikaga.hokkaido.jp,tobetsu.hokkaido.jp,tohma.hokkaido.jp,tomakomai.hokkaido.jp,tomari.hokkaido.jp,toya.hokkaido.jp,toyako.hokkaido.jp,toyotomi.hokkaido.jp,toyoura.hokkaido.jp,tsubetsu.hokkaido.jp,tsukigata.hokkaido.jp,urakawa.hokkaido.jp,urausu.hokkaido.jp,uryu.hokkaido.jp,utashinai.hokkaido.jp,wakkanai.hokkaido.jp,wassamu.hokkaido.jp,yakumo.hokkaido.jp,yoichi.hokkaido.jp,aioi.hyogo.jp,akashi.hyogo.jp,ako.hyogo.jp,amagasaki.hyogo.jp,aogaki.hyogo.jp,asago.hyogo.jp,ashiya.hyogo.jp,awaji.hyogo.jp,fukusaki.hyogo.jp,goshiki.hyogo.jp,harima.hyogo.jp,himeji.hyogo.jp,ichikawa.hyogo.jp,inagawa.hyogo.jp,itami.hyogo.jp,kakogawa.hyogo.jp,kamigori.hyogo.jp,kamikawa.hyogo.jp,kasai.hyogo.jp,kasuga.hyogo.jp,kawanishi.hyogo.jp,miki.hyogo.jp,minamiawaji.hyogo.jp,nishinomiya.hyogo.jp,nishiwaki.hyogo.jp,ono.hyogo.jp,sanda.hyogo.jp,sannan.hyogo.jp,sasayama.hyogo.jp,sayo.hyogo.jp,shingu.hyogo.jp,shinonsen.hyogo.jp,shiso.hyogo.jp,sumoto.hyogo.jp,taishi.hyogo.jp,taka.hyogo.jp,takarazuka.hyogo.jp,takasago.hyogo.jp,takino.hyogo.jp,tamba.hyogo.jp,tatsuno.hyogo.jp,toyooka.hyogo.jp,yabu.hyogo.jp,yashiro.hyogo.jp,yoka.hyogo.jp,yokawa.hyogo.jp,ami.ibaraki.jp,asahi.ibaraki.jp,bando.ibaraki.jp,chikusei.ibaraki.jp,daigo.ibaraki.jp,fujishiro.ibaraki.jp,hitachi.ibaraki.jp,hitachinaka.ibaraki.jp,hitachiomiya.ibaraki.jp,hitachiota.ibaraki.jp,ibaraki.ibaraki.jp,ina.ibaraki.jp,inashiki.ibaraki.jp,itako.ibaraki.jp,iwama.ibaraki.jp,joso.ibaraki.jp,kamisu.ibaraki.jp,kasama.ibaraki.jp,kashima.ibaraki.jp,kasumigaura.ibaraki.jp,koga.ibaraki.jp,miho.ibaraki.jp,mito.ibaraki.jp,moriya.ibaraki.jp,naka.ibaraki.jp,namegata.ibaraki.jp,oarai.ibaraki.jp,ogawa.ibaraki.jp,omitama.ibaraki.jp,ryugasaki.ibaraki.jp,sakai.ibaraki.jp,sakuragawa.ibaraki.jp,shimodate.ibaraki.jp,shimotsuma.ibaraki.jp,shirosato.ibaraki.jp,sowa.ibaraki.jp,suifu.ibaraki.jp,takahagi.ibaraki.jp,tamatsukuri.ibaraki.jp,tokai.ibaraki.jp,tomobe.ibaraki.jp,tone.ibaraki.jp,toride.ibaraki.jp,tsuchiura.ibaraki.jp,tsukuba.ibaraki.jp,uchihara.ibaraki.jp,ushiku.ibaraki.jp,yachiyo.ibaraki.jp,yamagata.ibaraki.jp,yawara.ibaraki.jp,yuki.ibaraki.jp,anamizu.ishikawa.jp,hakui.ishikawa.jp,hakusan.ishikawa.jp,kaga.ishikawa.jp,kahoku.ishikawa.jp,kanazawa.ishikawa.jp,kawakita.ishikawa.jp,komatsu.ishikawa.jp,nakanoto.ishikawa.jp,nanao.ishikawa.jp,nomi.ishikawa.jp,nonoichi.ishikawa.jp,noto.ishikawa.jp,shika.ishikawa.jp,suzu.ishikawa.jp,tsubata.ishikawa.jp,tsurugi.ishikawa.jp,uchinada.ishikawa.jp,wajima.ishikawa.jp,fudai.iwate.jp,fujisawa.iwate.jp,hanamaki.iwate.jp,hiraizumi.iwate.jp,hirono.iwate.jp,ichinohe.iwate.jp,ichinoseki.iwate.jp,iwaizumi.iwate.jp,iwate.iwate.jp,joboji.iwate.jp,kamaishi.iwate.jp,kanegasaki.iwate.jp,karumai.iwate.jp,kawai.iwate.jp,kitakami.iwate.jp,kuji.iwate.jp,kunohe.iwate.jp,kuzumaki.iwate.jp,miyako.iwate.jp,mizusawa.iwate.jp,morioka.iwate.jp,ninohe.iwate.jp,noda.iwate.jp,ofunato.iwate.jp,oshu.iwate.jp,otsuchi.iwate.jp,rikuzentakata.iwate.jp,shiwa.iwate.jp,shizukuishi.iwate.jp,sumita.iwate.jp,tanohata.iwate.jp,tono.iwate.jp,yahaba.iwate.jp,yamada.iwate.jp,ayagawa.kagawa.jp,higashikagawa.kagawa.jp,kanonji.kagawa.jp,kotohira.kagawa.jp,manno.kagawa.jp,marugame.kagawa.jp,mitoyo.kagawa.jp,naoshima.kagawa.jp,sanuki.kagawa.jp,tadotsu.kagawa.jp,takamatsu.kagawa.jp,tonosho.kagawa.jp,uchinomi.kagawa.jp,utazu.kagawa.jp,zentsuji.kagawa.jp,akune.kagoshima.jp,amami.kagoshima.jp,hioki.kagoshima.jp,isa.kagoshima.jp,isen.kagoshima.jp,izumi.kagoshima.jp,kagoshima.kagoshima.jp,kanoya.kagoshima.jp,kawanabe.kagoshima.jp,kinko.kagoshima.jp,kouyama.kagoshima.jp,makurazaki.kagoshima.jp,matsumoto.kagoshima.jp,minamitane.kagoshima.jp,nakatane.kagoshima.jp,nishinoomote.kagoshima.jp,satsumasendai.kagoshima.jp,soo.kagoshima.jp,tarumizu.kagoshima.jp,yusui.kagoshima.jp,aikawa.kanagawa.jp,atsugi.kanagawa.jp,ayase.kanagawa.jp,chigasaki.kanagawa.jp,ebina.kanagawa.jp,fujisawa.kanagawa.jp,hadano.kanagawa.jp,hakone.kanagawa.jp,hiratsuka.kanagawa.jp,isehara.kanagawa.jp,kaisei.kanagawa.jp,kamakura.kanagawa.jp,kiyokawa.kanagawa.jp,matsuda.kanagawa.jp,minamiashigara.kanagawa.jp,miura.kanagawa.jp,nakai.kanagawa.jp,ninomiya.kanagawa.jp,odawara.kanagawa.jp,oi.kanagawa.jp,oiso.kanagawa.jp,sagamihara.kanagawa.jp,samukawa.kanagawa.jp,tsukui.kanagawa.jp,yamakita.kanagawa.jp,yamato.kanagawa.jp,yokosuka.kanagawa.jp,yugawara.kanagawa.jp,zama.kanagawa.jp,zushi.kanagawa.jp,aki.kochi.jp,geisei.kochi.jp,hidaka.kochi.jp,higashitsuno.kochi.jp,ino.kochi.jp,kagami.kochi.jp,kami.kochi.jp,kitagawa.kochi.jp,kochi.kochi.jp,mihara.kochi.jp,motoyama.kochi.jp,muroto.kochi.jp,nahari.kochi.jp,nakamura.kochi.jp,nankoku.kochi.jp,nishitosa.kochi.jp,niyodogawa.kochi.jp,ochi.kochi.jp,okawa.kochi.jp,otoyo.kochi.jp,otsuki.kochi.jp,sakawa.kochi.jp,sukumo.kochi.jp,susaki.kochi.jp,tosa.kochi.jp,tosashimizu.kochi.jp,toyo.kochi.jp,tsuno.kochi.jp,umaji.kochi.jp,yasuda.kochi.jp,yusuhara.kochi.jp,amakusa.kumamoto.jp,arao.kumamoto.jp,aso.kumamoto.jp,choyo.kumamoto.jp,gyokuto.kumamoto.jp,kamiamakusa.kumamoto.jp,kikuchi.kumamoto.jp,kumamoto.kumamoto.jp,mashiki.kumamoto.jp,mifune.kumamoto.jp,minamata.kumamoto.jp,minamioguni.kumamoto.jp,nagasu.kumamoto.jp,nishihara.kumamoto.jp,oguni.kumamoto.jp,ozu.kumamoto.jp,sumoto.kumamoto.jp,takamori.kumamoto.jp,uki.kumamoto.jp,uto.kumamoto.jp,yamaga.kumamoto.jp,yamato.kumamoto.jp,yatsushiro.kumamoto.jp,ayabe.kyoto.jp,fukuchiyama.kyoto.jp,higashiyama.kyoto.jp,ide.kyoto.jp,ine.kyoto.jp,joyo.kyoto.jp,kameoka.kyoto.jp,kamo.kyoto.jp,kita.kyoto.jp,kizu.kyoto.jp,kumiyama.kyoto.jp,kyotamba.kyoto.jp,kyotanabe.kyoto.jp,kyotango.kyoto.jp,maizuru.kyoto.jp,minami.kyoto.jp,minamiyamashiro.kyoto.jp,miyazu.kyoto.jp,muko.kyoto.jp,nagaokakyo.kyoto.jp,nakagyo.kyoto.jp,nantan.kyoto.jp,oyamazaki.kyoto.jp,sakyo.kyoto.jp,seika.kyoto.jp,tanabe.kyoto.jp,uji.kyoto.jp,ujitawara.kyoto.jp,wazuka.kyoto.jp,yamashina.kyoto.jp,yawata.kyoto.jp,asahi.mie.jp,inabe.mie.jp,ise.mie.jp,kameyama.mie.jp,kawagoe.mie.jp,kiho.mie.jp,kisosaki.mie.jp,kiwa.mie.jp,komono.mie.jp,kumano.mie.jp,kuwana.mie.jp,matsusaka.mie.jp,meiwa.mie.jp,mihama.mie.jp,minamiise.mie.jp,misugi.mie.jp,miyama.mie.jp,nabari.mie.jp,shima.mie.jp,suzuka.mie.jp,tado.mie.jp,taiki.mie.jp,taki.mie.jp,tamaki.mie.jp,toba.mie.jp,tsu.mie.jp,udono.mie.jp,ureshino.mie.jp,watarai.mie.jp,yokkaichi.mie.jp,furukawa.miyagi.jp,higashimatsushima.miyagi.jp,ishinomaki.miyagi.jp,iwanuma.miyagi.jp,kakuda.miyagi.jp,kami.miyagi.jp,kawasaki.miyagi.jp,marumori.miyagi.jp,matsushima.miyagi.jp,minamisanriku.miyagi.jp,misato.miyagi.jp,murata.miyagi.jp,natori.miyagi.jp,ogawara.miyagi.jp,ohira.miyagi.jp,onagawa.miyagi.jp,osaki.miyagi.jp,rifu.miyagi.jp,semine.miyagi.jp,shibata.miyagi.jp,shichikashuku.miyagi.jp,shikama.miyagi.jp,shiogama.miyagi.jp,shiroishi.miyagi.jp,tagajo.miyagi.jp,taiwa.miyagi.jp,tome.miyagi.jp,tomiya.miyagi.jp,wakuya.miyagi.jp,watari.miyagi.jp,yamamoto.miyagi.jp,zao.miyagi.jp,aya.miyazaki.jp,ebino.miyazaki.jp,gokase.miyazaki.jp,hyuga.miyazaki.jp,kadogawa.miyazaki.jp,kawaminami.miyazaki.jp,kijo.miyazaki.jp,kitagawa.miyazaki.jp,kitakata.miyazaki.jp,kitaura.miyazaki.jp,kobayashi.miyazaki.jp,kunitomi.miyazaki.jp,kushima.miyazaki.jp,mimata.miyazaki.jp,miyakonojo.miyazaki.jp,miyazaki.miyazaki.jp,morotsuka.miyazaki.jp,nichinan.miyazaki.jp,nishimera.miyazaki.jp,nobeoka.miyazaki.jp,saito.miyazaki.jp,shiiba.miyazaki.jp,shintomi.miyazaki.jp,takaharu.miyazaki.jp,takanabe.miyazaki.jp,takazaki.miyazaki.jp,tsuno.miyazaki.jp,achi.nagano.jp,agematsu.nagano.jp,anan.nagano.jp,aoki.nagano.jp,asahi.nagano.jp,azumino.nagano.jp,chikuhoku.nagano.jp,chikuma.nagano.jp,chino.nagano.jp,fujimi.nagano.jp,hakuba.nagano.jp,hara.nagano.jp,hiraya.nagano.jp,iida.nagano.jp,iijima.nagano.jp,iiyama.nagano.jp,iizuna.nagano.jp,ikeda.nagano.jp,ikusaka.nagano.jp,ina.nagano.jp,karuizawa.nagano.jp,kawakami.nagano.jp,kiso.nagano.jp,kisofukushima.nagano.jp,kitaaiki.nagano.jp,komagane.nagano.jp,komoro.nagano.jp,matsukawa.nagano.jp,matsumoto.nagano.jp,miasa.nagano.jp,minamiaiki.nagano.jp,minamimaki.nagano.jp,minamiminowa.nagano.jp,minowa.nagano.jp,miyada.nagano.jp,miyota.nagano.jp,mochizuki.nagano.jp,nagano.nagano.jp,nagawa.nagano.jp,nagiso.nagano.jp,nakagawa.nagano.jp,nakano.nagano.jp,nozawaonsen.nagano.jp,obuse.nagano.jp,ogawa.nagano.jp,okaya.nagano.jp,omachi.nagano.jp,omi.nagano.jp,ookuwa.nagano.jp,ooshika.nagano.jp,otaki.nagano.jp,otari.nagano.jp,sakae.nagano.jp,sakaki.nagano.jp,saku.nagano.jp,sakuho.nagano.jp,shimosuwa.nagano.jp,shinanomachi.nagano.jp,shiojiri.nagano.jp,suwa.nagano.jp,suzaka.nagano.jp,takagi.nagano.jp,takamori.nagano.jp,takayama.nagano.jp,tateshina.nagano.jp,tatsuno.nagano.jp,togakushi.nagano.jp,togura.nagano.jp,tomi.nagano.jp,ueda.nagano.jp,wada.nagano.jp,yamagata.nagano.jp,yamanouchi.nagano.jp,yasaka.nagano.jp,yasuoka.nagano.jp,chijiwa.nagasaki.jp,futsu.nagasaki.jp,goto.nagasaki.jp,hasami.nagasaki.jp,hirado.nagasaki.jp,iki.nagasaki.jp,isahaya.nagasaki.jp,kawatana.nagasaki.jp,kuchinotsu.nagasaki.jp,matsuura.nagasaki.jp,nagasaki.nagasaki.jp,obama.nagasaki.jp,omura.nagasaki.jp,oseto.nagasaki.jp,saikai.nagasaki.jp,sasebo.nagasaki.jp,seihi.nagasaki.jp,shimabara.nagasaki.jp,shinkamigoto.nagasaki.jp,togitsu.nagasaki.jp,tsushima.nagasaki.jp,unzen.nagasaki.jp,ando.nara.jp,gose.nara.jp,heguri.nara.jp,higashiyoshino.nara.jp,ikaruga.nara.jp,ikoma.nara.jp,kamikitayama.nara.jp,kanmaki.nara.jp,kashiba.nara.jp,kashihara.nara.jp,katsuragi.nara.jp,kawai.nara.jp,kawakami.nara.jp,kawanishi.nara.jp,koryo.nara.jp,kurotaki.nara.jp,mitsue.nara.jp,miyake.nara.jp,nara.nara.jp,nosegawa.nara.jp,oji.nara.jp,ouda.nara.jp,oyodo.nara.jp,sakurai.nara.jp,sango.nara.jp,shimoichi.nara.jp,shimokitayama.nara.jp,shinjo.nara.jp,soni.nara.jp,takatori.nara.jp,tawaramoto.nara.jp,tenkawa.nara.jp,tenri.nara.jp,uda.nara.jp,yamatokoriyama.nara.jp,yamatotakada.nara.jp,yamazoe.nara.jp,yoshino.nara.jp,aga.niigata.jp,agano.niigata.jp,gosen.niigata.jp,itoigawa.niigata.jp,izumozaki.niigata.jp,joetsu.niigata.jp,kamo.niigata.jp,kariwa.niigata.jp,kashiwazaki.niigata.jp,minamiuonuma.niigata.jp,mitsuke.niigata.jp,muika.niigata.jp,murakami.niigata.jp,myoko.niigata.jp,nagaoka.niigata.jp,niigata.niigata.jp,ojiya.niigata.jp,omi.niigata.jp,sado.niigata.jp,sanjo.niigata.jp,seiro.niigata.jp,seirou.niigata.jp,sekikawa.niigata.jp,shibata.niigata.jp,tagami.niigata.jp,tainai.niigata.jp,tochio.niigata.jp,tokamachi.niigata.jp,tsubame.niigata.jp,tsunan.niigata.jp,uonuma.niigata.jp,yahiko.niigata.jp,yoita.niigata.jp,yuzawa.niigata.jp,beppu.oita.jp,bungoono.oita.jp,bungotakada.oita.jp,hasama.oita.jp,hiji.oita.jp,himeshima.oita.jp,hita.oita.jp,kamitsue.oita.jp,kokonoe.oita.jp,kuju.oita.jp,kunisaki.oita.jp,kusu.oita.jp,oita.oita.jp,saiki.oita.jp,taketa.oita.jp,tsukumi.oita.jp,usa.oita.jp,usuki.oita.jp,yufu.oita.jp,akaiwa.okayama.jp,asakuchi.okayama.jp,bizen.okayama.jp,hayashima.okayama.jp,ibara.okayama.jp,kagamino.okayama.jp,kasaoka.okayama.jp,kibichuo.okayama.jp,kumenan.okayama.jp,kurashiki.okayama.jp,maniwa.okayama.jp,misaki.okayama.jp,nagi.okayama.jp,niimi.okayama.jp,nishiawakura.okayama.jp,okayama.okayama.jp,satosho.okayama.jp,setouchi.okayama.jp,shinjo.okayama.jp,shoo.okayama.jp,soja.okayama.jp,takahashi.okayama.jp,tamano.okayama.jp,tsuyama.okayama.jp,wake.okayama.jp,yakage.okayama.jp,aguni.okinawa.jp,ginowan.okinawa.jp,ginoza.okinawa.jp,gushikami.okinawa.jp,haebaru.okinawa.jp,higashi.okinawa.jp,hirara.okinawa.jp,iheya.okinawa.jp,ishigaki.okinawa.jp,ishikawa.okinawa.jp,itoman.okinawa.jp,izena.okinawa.jp,kadena.okinawa.jp,kin.okinawa.jp,kitadaito.okinawa.jp,kitanakagusuku.okinawa.jp,kumejima.okinawa.jp,kunigami.okinawa.jp,minamidaito.okinawa.jp,motobu.okinawa.jp,nago.okinawa.jp,naha.okinawa.jp,nakagusuku.okinawa.jp,nakijin.okinawa.jp,nanjo.okinawa.jp,nishihara.okinawa.jp,ogimi.okinawa.jp,okinawa.okinawa.jp,onna.okinawa.jp,shimoji.okinawa.jp,taketomi.okinawa.jp,tarama.okinawa.jp,tokashiki.okinawa.jp,tomigusuku.okinawa.jp,tonaki.okinawa.jp,urasoe.okinawa.jp,uruma.okinawa.jp,yaese.okinawa.jp,yomitan.okinawa.jp,yonabaru.okinawa.jp,yonaguni.okinawa.jp,zamami.okinawa.jp,abeno.osaka.jp,chihayaakasaka.osaka.jp,chuo.osaka.jp,daito.osaka.jp,fujiidera.osaka.jp,habikino.osaka.jp,hannan.osaka.jp,higashiosaka.osaka.jp,higashisumiyoshi.osaka.jp,higashiyodogawa.osaka.jp,hirakata.osaka.jp,ibaraki.osaka.jp,ikeda.osaka.jp,izumi.osaka.jp,izumiotsu.osaka.jp,izumisano.osaka.jp,kadoma.osaka.jp,kaizuka.osaka.jp,kanan.osaka.jp,kashiwara.osaka.jp,katano.osaka.jp,kawachinagano.osaka.jp,kishiwada.osaka.jp,kita.osaka.jp,kumatori.osaka.jp,matsubara.osaka.jp,minato.osaka.jp,minoh.osaka.jp,misaki.osaka.jp,moriguchi.osaka.jp,neyagawa.osaka.jp,nishi.osaka.jp,nose.osaka.jp,osakasayama.osaka.jp,sakai.osaka.jp,sayama.osaka.jp,sennan.osaka.jp,settsu.osaka.jp,shijonawate.osaka.jp,shimamoto.osaka.jp,suita.osaka.jp,tadaoka.osaka.jp,taishi.osaka.jp,tajiri.osaka.jp,takaishi.osaka.jp,takatsuki.osaka.jp,tondabayashi.osaka.jp,toyonaka.osaka.jp,toyono.osaka.jp,yao.osaka.jp,ariake.saga.jp,arita.saga.jp,fukudomi.saga.jp,genkai.saga.jp,hamatama.saga.jp,hizen.saga.jp,imari.saga.jp,kamimine.saga.jp,kanzaki.saga.jp,karatsu.saga.jp,kashima.saga.jp,kitagata.saga.jp,kitahata.saga.jp,kiyama.saga.jp,kouhoku.saga.jp,kyuragi.saga.jp,nishiarita.saga.jp,ogi.saga.jp,omachi.saga.jp,ouchi.saga.jp,saga.saga.jp,shiroishi.saga.jp,taku.saga.jp,tara.saga.jp,tosu.saga.jp,yoshinogari.saga.jp,arakawa.saitama.jp,asaka.saitama.jp,chichibu.saitama.jp,fujimi.saitama.jp,fujimino.saitama.jp,fukaya.saitama.jp,hanno.saitama.jp,hanyu.saitama.jp,hasuda.saitama.jp,hatogaya.saitama.jp,hatoyama.saitama.jp,hidaka.saitama.jp,higashichichibu.saitama.jp,higashimatsuyama.saitama.jp,honjo.saitama.jp,ina.saitama.jp,iruma.saitama.jp,iwatsuki.saitama.jp,kamiizumi.saitama.jp,kamikawa.saitama.jp,kamisato.saitama.jp,kasukabe.saitama.jp,kawagoe.saitama.jp,kawaguchi.saitama.jp,kawajima.saitama.jp,kazo.saitama.jp,kitamoto.saitama.jp,koshigaya.saitama.jp,kounosu.saitama.jp,kuki.saitama.jp,kumagaya.saitama.jp,matsubushi.saitama.jp,minano.saitama.jp,misato.saitama.jp,miyashiro.saitama.jp,miyoshi.saitama.jp,moroyama.saitama.jp,nagatoro.saitama.jp,namegawa.saitama.jp,niiza.saitama.jp,ogano.saitama.jp,ogawa.saitama.jp,ogose.saitama.jp,okegawa.saitama.jp,omiya.saitama.jp,otaki.saitama.jp,ranzan.saitama.jp,ryokami.saitama.jp,saitama.saitama.jp,sakado.saitama.jp,satte.saitama.jp,sayama.saitama.jp,shiki.saitama.jp,shiraoka.saitama.jp,soka.saitama.jp,sugito.saitama.jp,toda.saitama.jp,tokigawa.saitama.jp,tokorozawa.saitama.jp,tsurugashima.saitama.jp,urawa.saitama.jp,warabi.saitama.jp,yashio.saitama.jp,yokoze.saitama.jp,yono.saitama.jp,yorii.saitama.jp,yoshida.saitama.jp,yoshikawa.saitama.jp,yoshimi.saitama.jp,aisho.shiga.jp,gamo.shiga.jp,higashiomi.shiga.jp,hikone.shiga.jp,koka.shiga.jp,konan.shiga.jp,kosei.shiga.jp,koto.shiga.jp,kusatsu.shiga.jp,maibara.shiga.jp,moriyama.shiga.jp,nagahama.shiga.jp,nishiazai.shiga.jp,notogawa.shiga.jp,omihachiman.shiga.jp,otsu.shiga.jp,ritto.shiga.jp,ryuoh.shiga.jp,takashima.shiga.jp,takatsuki.shiga.jp,torahime.shiga.jp,toyosato.shiga.jp,yasu.shiga.jp,akagi.shimane.jp,ama.shimane.jp,gotsu.shimane.jp,hamada.shimane.jp,higashiizumo.shimane.jp,hikawa.shimane.jp,hikimi.shimane.jp,izumo.shimane.jp,kakinoki.shimane.jp,masuda.shimane.jp,matsue.shimane.jp,misato.shimane.jp,nishinoshima.shimane.jp,ohda.shimane.jp,okinoshima.shimane.jp,okuizumo.shimane.jp,shimane.shimane.jp,tamayu.shimane.jp,tsuwano.shimane.jp,unnan.shimane.jp,yakumo.shimane.jp,yasugi.shimane.jp,yatsuka.shimane.jp,arai.shizuoka.jp,atami.shizuoka.jp,fuji.shizuoka.jp,fujieda.shizuoka.jp,fujikawa.shizuoka.jp,fujinomiya.shizuoka.jp,fukuroi.shizuoka.jp,gotemba.shizuoka.jp,haibara.shizuoka.jp,hamamatsu.shizuoka.jp,higashiizu.shizuoka.jp,ito.shizuoka.jp,iwata.shizuoka.jp,izu.shizuoka.jp,izunokuni.shizuoka.jp,kakegawa.shizuoka.jp,kannami.shizuoka.jp,kawanehon.shizuoka.jp,kawazu.shizuoka.jp,kikugawa.shizuoka.jp,kosai.shizuoka.jp,makinohara.shizuoka.jp,matsuzaki.shizuoka.jp,minamiizu.shizuoka.jp,mishima.shizuoka.jp,morimachi.shizuoka.jp,nishiizu.shizuoka.jp,numazu.shizuoka.jp,omaezaki.shizuoka.jp,shimada.shizuoka.jp,shimizu.shizuoka.jp,shimoda.shizuoka.jp,shizuoka.shizuoka.jp,susono.shizuoka.jp,yaizu.shizuoka.jp,yoshida.shizuoka.jp,ashikaga.tochigi.jp,bato.tochigi.jp,haga.tochigi.jp,ichikai.tochigi.jp,iwafune.tochigi.jp,kaminokawa.tochigi.jp,kanuma.tochigi.jp,karasuyama.tochigi.jp,kuroiso.tochigi.jp,mashiko.tochigi.jp,mibu.tochigi.jp,moka.tochigi.jp,motegi.tochigi.jp,nasu.tochigi.jp,nasushiobara.tochigi.jp,nikko.tochigi.jp,nishikata.tochigi.jp,nogi.tochigi.jp,ohira.tochigi.jp,ohtawara.tochigi.jp,oyama.tochigi.jp,sakura.tochigi.jp,sano.tochigi.jp,shimotsuke.tochigi.jp,shioya.tochigi.jp,takanezawa.tochigi.jp,tochigi.tochigi.jp,tsuga.tochigi.jp,ujiie.tochigi.jp,utsunomiya.tochigi.jp,yaita.tochigi.jp,aizumi.tokushima.jp,anan.tokushima.jp,ichiba.tokushima.jp,itano.tokushima.jp,kainan.tokushima.jp,komatsushima.tokushima.jp,matsushige.tokushima.jp,mima.tokushima.jp,minami.tokushima.jp,miyoshi.tokushima.jp,mugi.tokushima.jp,nakagawa.tokushima.jp,naruto.tokushima.jp,sanagochi.tokushima.jp,shishikui.tokushima.jp,tokushima.tokushima.jp,wajiki.tokushima.jp,adachi.tokyo.jp,akiruno.tokyo.jp,akishima.tokyo.jp,aogashima.tokyo.jp,arakawa.tokyo.jp,bunkyo.tokyo.jp,chiyoda.tokyo.jp,chofu.tokyo.jp,chuo.tokyo.jp,edogawa.tokyo.jp,fuchu.tokyo.jp,fussa.tokyo.jp,hachijo.tokyo.jp,hachioji.tokyo.jp,hamura.tokyo.jp,higashikurume.tokyo.jp,higashimurayama.tokyo.jp,higashiyamato.tokyo.jp,hino.tokyo.jp,hinode.tokyo.jp,hinohara.tokyo.jp,inagi.tokyo.jp,itabashi.tokyo.jp,katsushika.tokyo.jp,kita.tokyo.jp,kiyose.tokyo.jp,kodaira.tokyo.jp,koganei.tokyo.jp,kokubunji.tokyo.jp,komae.tokyo.jp,koto.tokyo.jp,kouzushima.tokyo.jp,kunitachi.tokyo.jp,machida.tokyo.jp,meguro.tokyo.jp,minato.tokyo.jp,mitaka.tokyo.jp,mizuho.tokyo.jp,musashimurayama.tokyo.jp,musashino.tokyo.jp,nakano.tokyo.jp,nerima.tokyo.jp,ogasawara.tokyo.jp,okutama.tokyo.jp,ome.tokyo.jp,oshima.tokyo.jp,ota.tokyo.jp,setagaya.tokyo.jp,shibuya.tokyo.jp,shinagawa.tokyo.jp,shinjuku.tokyo.jp,suginami.tokyo.jp,sumida.tokyo.jp,tachikawa.tokyo.jp,taito.tokyo.jp,tama.tokyo.jp,toshima.tokyo.jp,chizu.tottori.jp,hino.tottori.jp,kawahara.tottori.jp,koge.tottori.jp,kotoura.tottori.jp,misasa.tottori.jp,nanbu.tottori.jp,nichinan.tottori.jp,sakaiminato.tottori.jp,tottori.tottori.jp,wakasa.tottori.jp,yazu.tottori.jp,yonago.tottori.jp,asahi.toyama.jp,fuchu.toyama.jp,fukumitsu.toyama.jp,funahashi.toyama.jp,himi.toyama.jp,imizu.toyama.jp,inami.toyama.jp,johana.toyama.jp,kamiichi.toyama.jp,kurobe.toyama.jp,nakaniikawa.toyama.jp,namerikawa.toyama.jp,nanto.toyama.jp,nyuzen.toyama.jp,oyabe.toyama.jp,taira.toyama.jp,takaoka.toyama.jp,tateyama.toyama.jp,toga.toyama.jp,tonami.toyama.jp,toyama.toyama.jp,unazuki.toyama.jp,uozu.toyama.jp,yamada.toyama.jp,arida.wakayama.jp,aridagawa.wakayama.jp,gobo.wakayama.jp,hashimoto.wakayama.jp,hidaka.wakayama.jp,hirogawa.wakayama.jp,inami.wakayama.jp,iwade.wakayama.jp,kainan.wakayama.jp,kamitonda.wakayama.jp,katsuragi.wakayama.jp,kimino.wakayama.jp,kinokawa.wakayama.jp,kitayama.wakayama.jp,koya.wakayama.jp,koza.wakayama.jp,kozagawa.wakayama.jp,kudoyama.wakayama.jp,kushimoto.wakayama.jp,mihama.wakayama.jp,misato.wakayama.jp,nachikatsuura.wakayama.jp,shingu.wakayama.jp,shirahama.wakayama.jp,taiji.wakayama.jp,tanabe.wakayama.jp,wakayama.wakayama.jp,yuasa.wakayama.jp,yura.wakayama.jp,asahi.yamagata.jp,funagata.yamagata.jp,higashine.yamagata.jp,iide.yamagata.jp,kahoku.yamagata.jp,kaminoyama.yamagata.jp,kaneyama.yamagata.jp,kawanishi.yamagata.jp,mamurogawa.yamagata.jp,mikawa.yamagata.jp,murayama.yamagata.jp,nagai.yamagata.jp,nakayama.yamagata.jp,nanyo.yamagata.jp,nishikawa.yamagata.jp,obanazawa.yamagata.jp,oe.yamagata.jp,oguni.yamagata.jp,ohkura.yamagata.jp,oishida.yamagata.jp,sagae.yamagata.jp,sakata.yamagata.jp,sakegawa.yamagata.jp,shinjo.yamagata.jp,shirataka.yamagata.jp,shonai.yamagata.jp,takahata.yamagata.jp,tendo.yamagata.jp,tozawa.yamagata.jp,tsuruoka.yamagata.jp,yamagata.yamagata.jp,yamanobe.yamagata.jp,yonezawa.yamagata.jp,yuza.yamagata.jp,abu.yamaguchi.jp,hagi.yamaguchi.jp,hikari.yamaguchi.jp,hofu.yamaguchi.jp,iwakuni.yamaguchi.jp,kudamatsu.yamaguchi.jp,mitou.yamaguchi.jp,nagato.yamaguchi.jp,oshima.yamaguchi.jp,shimonoseki.yamaguchi.jp,shunan.yamaguchi.jp,tabuse.yamaguchi.jp,tokuyama.yamaguchi.jp,toyota.yamaguchi.jp,ube.yamaguchi.jp,yuu.yamaguchi.jp,chuo.yamanashi.jp,doshi.yamanashi.jp,fuefuki.yamanashi.jp,fujikawa.yamanashi.jp,fujikawaguchiko.yamanashi.jp,fujiyoshida.yamanashi.jp,hayakawa.yamanashi.jp,hokuto.yamanashi.jp,ichikawamisato.yamanashi.jp,kai.yamanashi.jp,kofu.yamanashi.jp,koshu.yamanashi.jp,kosuge.yamanashi.jp,minami-alps.yamanashi.jp,minobu.yamanashi.jp,nakamichi.yamanashi.jp,nanbu.yamanashi.jp,narusawa.yamanashi.jp,nirasaki.yamanashi.jp,nishikatsura.yamanashi.jp,oshino.yamanashi.jp,otsuki.yamanashi.jp,showa.yamanashi.jp,tabayama.yamanashi.jp,tsuru.yamanashi.jp,uenohara.yamanashi.jp,yamanakako.yamanashi.jp,yamanashi.yamanashi.jp,ke,ac.ke,co.ke,go.ke,info.ke,me.ke,mobi.ke,ne.ke,or.ke,sc.ke,kg,com.kg,edu.kg,gov.kg,mil.kg,net.kg,org.kg,*.kh,ki,biz.ki,com.ki,edu.ki,gov.ki,info.ki,net.ki,org.ki,km,ass.km,com.km,edu.km,gov.km,mil.km,nom.km,org.km,prd.km,tm.km,asso.km,coop.km,gouv.km,medecin.km,notaires.km,pharmaciens.km,presse.km,veterinaire.km,kn,edu.kn,gov.kn,net.kn,org.kn,kp,com.kp,edu.kp,gov.kp,org.kp,rep.kp,tra.kp,kr,ac.kr,co.kr,es.kr,go.kr,hs.kr,kg.kr,mil.kr,ms.kr,ne.kr,or.kr,pe.kr,re.kr,sc.kr,busan.kr,chungbuk.kr,chungnam.kr,daegu.kr,daejeon.kr,gangwon.kr,gwangju.kr,gyeongbuk.kr,gyeonggi.kr,gyeongnam.kr,incheon.kr,jeju.kr,jeonbuk.kr,jeonnam.kr,seoul.kr,ulsan.kr,kw,com.kw,edu.kw,emb.kw,gov.kw,ind.kw,net.kw,org.kw,ky,com.ky,edu.ky,net.ky,org.ky,kz,com.kz,edu.kz,gov.kz,mil.kz,net.kz,org.kz,la,com.la,edu.la,gov.la,info.la,int.la,net.la,org.la,per.la,lb,com.lb,edu.lb,gov.lb,net.lb,org.lb,lc,co.lc,com.lc,edu.lc,gov.lc,net.lc,org.lc,li,lk,ac.lk,assn.lk,com.lk,edu.lk,gov.lk,grp.lk,hotel.lk,int.lk,ltd.lk,net.lk,ngo.lk,org.lk,sch.lk,soc.lk,web.lk,lr,com.lr,edu.lr,gov.lr,net.lr,org.lr,ls,ac.ls,biz.ls,co.ls,edu.ls,gov.ls,info.ls,net.ls,org.ls,sc.ls,lt,gov.lt,lu,lv,asn.lv,com.lv,conf.lv,edu.lv,gov.lv,id.lv,mil.lv,net.lv,org.lv,ly,com.ly,edu.ly,gov.ly,id.ly,med.ly,net.ly,org.ly,plc.ly,sch.ly,ma,ac.ma,co.ma,gov.ma,net.ma,org.ma,press.ma,mc,asso.mc,tm.mc,md,me,ac.me,co.me,edu.me,gov.me,its.me,net.me,org.me,priv.me,mg,co.mg,com.mg,edu.mg,gov.mg,mil.mg,nom.mg,org.mg,prd.mg,mh,mil,mk,com.mk,edu.mk,gov.mk,inf.mk,name.mk,net.mk,org.mk,ml,com.ml,edu.ml,gouv.ml,gov.ml,net.ml,org.ml,presse.ml,*.mm,mn,edu.mn,gov.mn,org.mn,mo,com.mo,edu.mo,gov.mo,net.mo,org.mo,mobi,mp,mq,mr,gov.mr,ms,com.ms,edu.ms,gov.ms,net.ms,org.ms,mt,com.mt,edu.mt,net.mt,org.mt,mu,ac.mu,co.mu,com.mu,gov.mu,net.mu,or.mu,org.mu,museum,mv,aero.mv,biz.mv,com.mv,coop.mv,edu.mv,gov.mv,info.mv,int.mv,mil.mv,museum.mv,name.mv,net.mv,org.mv,pro.mv,mw,ac.mw,biz.mw,co.mw,com.mw,coop.mw,edu.mw,gov.mw,int.mw,net.mw,org.mw,mx,com.mx,edu.mx,gob.mx,net.mx,org.mx,my,biz.my,com.my,edu.my,gov.my,mil.my,name.my,net.my,org.my,mz,ac.mz,adv.mz,co.mz,edu.mz,gov.mz,mil.mz,net.mz,org.mz,na,alt.na,co.na,com.na,gov.na,net.na,org.na,name,nc,asso.nc,nom.nc,ne,net,nf,arts.nf,com.nf,firm.nf,info.nf,net.nf,other.nf,per.nf,rec.nf,store.nf,web.nf,ng,com.ng,edu.ng,gov.ng,i.ng,mil.ng,mobi.ng,name.ng,net.ng,org.ng,sch.ng,ni,ac.ni,biz.ni,co.ni,com.ni,edu.ni,gob.ni,in.ni,info.ni,int.ni,mil.ni,net.ni,nom.ni,org.ni,web.ni,nl,no,fhs.no,folkebibl.no,fylkesbibl.no,idrett.no,museum.no,priv.no,vgs.no,dep.no,herad.no,kommune.no,mil.no,stat.no,aa.no,ah.no,bu.no,fm.no,hl.no,hm.no,jan-mayen.no,mr.no,nl.no,nt.no,of.no,ol.no,oslo.no,rl.no,sf.no,st.no,svalbard.no,tm.no,tr.no,va.no,vf.no,gs.aa.no,gs.ah.no,gs.bu.no,gs.fm.no,gs.hl.no,gs.hm.no,gs.jan-mayen.no,gs.mr.no,gs.nl.no,gs.nt.no,gs.of.no,gs.ol.no,gs.oslo.no,gs.rl.no,gs.sf.no,gs.st.no,gs.svalbard.no,gs.tm.no,gs.tr.no,gs.va.no,gs.vf.no,akrehamn.no,åkrehamn.no,algard.no,ålgård.no,arna.no,bronnoysund.no,brønnøysund.no,brumunddal.no,bryne.no,drobak.no,drøbak.no,egersund.no,fetsund.no,floro.no,florø.no,fredrikstad.no,hokksund.no,honefoss.no,hønefoss.no,jessheim.no,jorpeland.no,jørpeland.no,kirkenes.no,kopervik.no,krokstadelva.no,langevag.no,langevåg.no,leirvik.no,mjondalen.no,mjøndalen.no,mo-i-rana.no,mosjoen.no,mosjøen.no,nesoddtangen.no,orkanger.no,osoyro.no,osøyro.no,raholt.no,råholt.no,sandnessjoen.no,sandnessjøen.no,skedsmokorset.no,slattum.no,spjelkavik.no,stathelle.no,stavern.no,stjordalshalsen.no,stjørdalshalsen.no,tananger.no,tranby.no,vossevangen.no,aarborte.no,aejrie.no,afjord.no,åfjord.no,agdenes.no,nes.akershus.no,aknoluokta.no,ákŋoluokta.no,al.no,ål.no,alaheadju.no,álaheadju.no,alesund.no,ålesund.no,alstahaug.no,alta.no,áltá.no,alvdal.no,amli.no,åmli.no,amot.no,åmot.no,andasuolo.no,andebu.no,andoy.no,andøy.no,ardal.no,årdal.no,aremark.no,arendal.no,ås.no,aseral.no,åseral.no,asker.no,askim.no,askoy.no,askøy.no,askvoll.no,asnes.no,åsnes.no,audnedaln.no,aukra.no,aure.no,aurland.no,aurskog-holand.no,aurskog-høland.no,austevoll.no,austrheim.no,averoy.no,averøy.no,badaddja.no,bådåddjå.no,bærum.no,bahcavuotna.no,báhcavuotna.no,bahccavuotna.no,báhccavuotna.no,baidar.no,báidár.no,bajddar.no,bájddar.no,balat.no,bálát.no,balestrand.no,ballangen.no,balsfjord.no,bamble.no,bardu.no,barum.no,batsfjord.no,båtsfjord.no,bearalvahki.no,bearalváhki.no,beardu.no,beiarn.no,berg.no,bergen.no,berlevag.no,berlevåg.no,bievat.no,bievát.no,bindal.no,birkenes.no,bjarkoy.no,bjarkøy.no,bjerkreim.no,bjugn.no,bodo.no,bodø.no,bokn.no,bomlo.no,bømlo.no,bremanger.no,bronnoy.no,brønnøy.no,budejju.no,nes.buskerud.no,bygland.no,bykle.no,cahcesuolo.no,čáhcesuolo.no,davvenjarga.no,davvenjárga.no,davvesiida.no,deatnu.no,dielddanuorri.no,divtasvuodna.no,divttasvuotna.no,donna.no,dønna.no,dovre.no,drammen.no,drangedal.no,dyroy.no,dyrøy.no,eid.no,eidfjord.no,eidsberg.no,eidskog.no,eidsvoll.no,eigersund.no,elverum.no,enebakk.no,engerdal.no,etne.no,etnedal.no,evenassi.no,evenášši.no,evenes.no,evje-og-hornnes.no,farsund.no,fauske.no,fedje.no,fet.no,finnoy.no,finnøy.no,fitjar.no,fjaler.no,fjell.no,fla.no,flå.no,flakstad.no,flatanger.no,flekkefjord.no,flesberg.no,flora.no,folldal.no,forde.no,førde.no,forsand.no,fosnes.no,fræna.no,frana.no,frei.no,frogn.no,froland.no,frosta.no,froya.no,frøya.no,fuoisku.no,fuossko.no,fusa.no,fyresdal.no,gaivuotna.no,gáivuotna.no,galsa.no,gálsá.no,gamvik.no,gangaviika.no,gáŋgaviika.no,gaular.no,gausdal.no,giehtavuoatna.no,gildeskal.no,gildeskål.no,giske.no,gjemnes.no,gjerdrum.no,gjerstad.no,gjesdal.no,gjovik.no,gjøvik.no,gloppen.no,gol.no,gran.no,grane.no,granvin.no,gratangen.no,grimstad.no,grong.no,grue.no,gulen.no,guovdageaidnu.no,ha.no,hå.no,habmer.no,hábmer.no,hadsel.no,hægebostad.no,hagebostad.no,halden.no,halsa.no,hamar.no,hamaroy.no,hammarfeasta.no,hámmárfeasta.no,hammerfest.no,hapmir.no,hápmir.no,haram.no,hareid.no,harstad.no,hasvik.no,hattfjelldal.no,haugesund.no,os.hedmark.no,valer.hedmark.no,våler.hedmark.no,hemne.no,hemnes.no,hemsedal.no,hitra.no,hjartdal.no,hjelmeland.no,hobol.no,hobøl.no,hof.no,hol.no,hole.no,holmestrand.no,holtalen.no,holtålen.no,os.hordaland.no,hornindal.no,horten.no,hoyanger.no,høyanger.no,hoylandet.no,høylandet.no,hurdal.no,hurum.no,hvaler.no,hyllestad.no,ibestad.no,inderoy.no,inderøy.no,iveland.no,ivgu.no,jevnaker.no,jolster.no,jølster.no,jondal.no,kafjord.no,kåfjord.no,karasjohka.no,kárášjohka.no,karasjok.no,karlsoy.no,karmoy.no,karmøy.no,kautokeino.no,klabu.no,klæbu.no,klepp.no,kongsberg.no,kongsvinger.no,kraanghke.no,kråanghke.no,kragero.no,kragerø.no,kristiansand.no,kristiansund.no,krodsherad.no,krødsherad.no,kvæfjord.no,kvænangen.no,kvafjord.no,kvalsund.no,kvam.no,kvanangen.no,kvinesdal.no,kvinnherad.no,kviteseid.no,kvitsoy.no,kvitsøy.no,laakesvuemie.no,lærdal.no,lahppi.no,láhppi.no,lardal.no,larvik.no,lavagis.no,lavangen.no,leangaviika.no,leaŋgaviika.no,lebesby.no,leikanger.no,leirfjord.no,leka.no,leksvik.no,lenvik.no,lerdal.no,lesja.no,levanger.no,lier.no,lierne.no,lillehammer.no,lillesand.no,lindas.no,lindås.no,lindesnes.no,loabat.no,loabát.no,lodingen.no,lødingen.no,lom.no,loppa.no,lorenskog.no,lørenskog.no,loten.no,løten.no,lund.no,lunner.no,luroy.no,lurøy.no,luster.no,lyngdal.no,lyngen.no,malatvuopmi.no,málatvuopmi.no,malselv.no,målselv.no,malvik.no,mandal.no,marker.no,marnardal.no,masfjorden.no,masoy.no,måsøy.no,matta-varjjat.no,mátta-várjjat.no,meland.no,meldal.no,melhus.no,meloy.no,meløy.no,meraker.no,meråker.no,midsund.no,midtre-gauldal.no,moareke.no,moåreke.no,modalen.no,modum.no,molde.no,heroy.more-og-romsdal.no,sande.more-og-romsdal.no,herøy.møre-og-romsdal.no,sande.møre-og-romsdal.no,moskenes.no,moss.no,mosvik.no,muosat.no,muosát.no,naamesjevuemie.no,nååmesjevuemie.no,nærøy.no,namdalseid.no,namsos.no,namsskogan.no,nannestad.no,naroy.no,narviika.no,narvik.no,naustdal.no,navuotna.no,návuotna.no,nedre-eiker.no,nesna.no,nesodden.no,nesseby.no,nesset.no,nissedal.no,nittedal.no,nord-aurdal.no,nord-fron.no,nord-odal.no,norddal.no,nordkapp.no,bo.nordland.no,bø.nordland.no,heroy.nordland.no,herøy.nordland.no,nordre-land.no,nordreisa.no,nore-og-uvdal.no,notodden.no,notteroy.no,nøtterøy.no,odda.no,oksnes.no,øksnes.no,omasvuotna.no,oppdal.no,oppegard.no,oppegård.no,orkdal.no,orland.no,ørland.no,orskog.no,ørskog.no,orsta.no,ørsta.no,osen.no,osteroy.no,osterøy.no,valer.ostfold.no,våler.østfold.no,ostre-toten.no,østre-toten.no,overhalla.no,ovre-eiker.no,øvre-eiker.no,oyer.no,øyer.no,oygarden.no,øygarden.no,oystre-slidre.no,øystre-slidre.no,porsanger.no,porsangu.no,porsáŋgu.no,porsgrunn.no,rade.no,råde.no,radoy.no,radøy.no,rælingen.no,rahkkeravju.no,ráhkkerávju.no,raisa.no,ráisa.no,rakkestad.no,ralingen.no,rana.no,randaberg.no,rauma.no,rendalen.no,rennebu.no,rennesoy.no,rennesøy.no,rindal.no,ringebu.no,ringerike.no,ringsaker.no,risor.no,risør.no,rissa.no,roan.no,rodoy.no,rødøy.no,rollag.no,romsa.no,romskog.no,rømskog.no,roros.no,røros.no,rost.no,røst.no,royken.no,røyken.no,royrvik.no,røyrvik.no,ruovat.no,rygge.no,salangen.no,salat.no,sálat.no,sálát.no,saltdal.no,samnanger.no,sandefjord.no,sandnes.no,sandoy.no,sandøy.no,sarpsborg.no,sauda.no,sauherad.no,sel.no,selbu.no,selje.no,seljord.no,siellak.no,sigdal.no,siljan.no,sirdal.no,skanit.no,skánit.no,skanland.no,skånland.no,skaun.no,skedsmo.no,ski.no,skien.no,skierva.no,skiervá.no,skiptvet.no,skjak.no,skjåk.no,skjervoy.no,skjervøy.no,skodje.no,smola.no,smøla.no,snaase.no,snåase.no,snasa.no,snåsa.no,snillfjord.no,snoasa.no,sogndal.no,sogne.no,søgne.no,sokndal.no,sola.no,solund.no,somna.no,sømna.no,sondre-land.no,søndre-land.no,songdalen.no,sor-aurdal.no,sør-aurdal.no,sor-fron.no,sør-fron.no,sor-odal.no,sør-odal.no,sor-varanger.no,sør-varanger.no,sorfold.no,sørfold.no,sorreisa.no,sørreisa.no,sortland.no,sorum.no,sørum.no,spydeberg.no,stange.no,stavanger.no,steigen.no,steinkjer.no,stjordal.no,stjørdal.no,stokke.no,stor-elvdal.no,stord.no,stordal.no,storfjord.no,strand.no,stranda.no,stryn.no,sula.no,suldal.no,sund.no,sunndal.no,surnadal.no,sveio.no,svelvik.no,sykkylven.no,tana.no,bo.telemark.no,bø.telemark.no,time.no,tingvoll.no,tinn.no,tjeldsund.no,tjome.no,tjøme.no,tokke.no,tolga.no,tonsberg.no,tønsberg.no,torsken.no,træna.no,trana.no,tranoy.no,tranøy.no,troandin.no,trogstad.no,trøgstad.no,tromsa.no,tromso.no,tromsø.no,trondheim.no,trysil.no,tvedestrand.no,tydal.no,tynset.no,tysfjord.no,tysnes.no,tysvær.no,tysvar.no,ullensaker.no,ullensvang.no,ulvik.no,unjarga.no,unjárga.no,utsira.no,vaapste.no,vadso.no,vadsø.no,værøy.no,vaga.no,vågå.no,vagan.no,vågan.no,vagsoy.no,vågsøy.no,vaksdal.no,valle.no,vang.no,vanylven.no,vardo.no,vardø.no,varggat.no,várggát.no,varoy.no,vefsn.no,vega.no,vegarshei.no,vegårshei.no,vennesla.no,verdal.no,verran.no,vestby.no,sande.vestfold.no,vestnes.no,vestre-slidre.no,vestre-toten.no,vestvagoy.no,vestvågøy.no,vevelstad.no,vik.no,vikna.no,vindafjord.no,voagat.no,volda.no,voss.no,*.np,nr,biz.nr,com.nr,edu.nr,gov.nr,info.nr,net.nr,org.nr,nu,nz,ac.nz,co.nz,cri.nz,geek.nz,gen.nz,govt.nz,health.nz,iwi.nz,kiwi.nz,maori.nz,māori.nz,mil.nz,net.nz,org.nz,parliament.nz,school.nz,om,co.om,com.om,edu.om,gov.om,med.om,museum.om,net.om,org.om,pro.om,onion,org,pa,abo.pa,ac.pa,com.pa,edu.pa,gob.pa,ing.pa,med.pa,net.pa,nom.pa,org.pa,sld.pa,pe,com.pe,edu.pe,gob.pe,mil.pe,net.pe,nom.pe,org.pe,pf,com.pf,edu.pf,org.pf,*.pg,ph,com.ph,edu.ph,gov.ph,i.ph,mil.ph,net.ph,ngo.ph,org.ph,pk,ac.pk,biz.pk,com.pk,edu.pk,fam.pk,gkp.pk,gob.pk,gog.pk,gok.pk,gon.pk,gop.pk,gos.pk,gov.pk,net.pk,org.pk,web.pk,pl,com.pl,net.pl,org.pl,agro.pl,aid.pl,atm.pl,auto.pl,biz.pl,edu.pl,gmina.pl,gsm.pl,info.pl,mail.pl,media.pl,miasta.pl,mil.pl,nieruchomosci.pl,nom.pl,pc.pl,powiat.pl,priv.pl,realestate.pl,rel.pl,sex.pl,shop.pl,sklep.pl,sos.pl,szkola.pl,targi.pl,tm.pl,tourism.pl,travel.pl,turystyka.pl,gov.pl,ap.gov.pl,griw.gov.pl,ic.gov.pl,is.gov.pl,kmpsp.gov.pl,konsulat.gov.pl,kppsp.gov.pl,kwp.gov.pl,kwpsp.gov.pl,mup.gov.pl,mw.gov.pl,oia.gov.pl,oirm.gov.pl,oke.gov.pl,oow.gov.pl,oschr.gov.pl,oum.gov.pl,pa.gov.pl,pinb.gov.pl,piw.gov.pl,po.gov.pl,pr.gov.pl,psp.gov.pl,psse.gov.pl,pup.gov.pl,rzgw.gov.pl,sa.gov.pl,sdn.gov.pl,sko.gov.pl,so.gov.pl,sr.gov.pl,starostwo.gov.pl,ug.gov.pl,ugim.gov.pl,um.gov.pl,umig.gov.pl,upow.gov.pl,uppo.gov.pl,us.gov.pl,uw.gov.pl,uzs.gov.pl,wif.gov.pl,wiih.gov.pl,winb.gov.pl,wios.gov.pl,witd.gov.pl,wiw.gov.pl,wkz.gov.pl,wsa.gov.pl,wskr.gov.pl,wsse.gov.pl,wuoz.gov.pl,wzmiuw.gov.pl,zp.gov.pl,zpisdn.gov.pl,augustow.pl,babia-gora.pl,bedzin.pl,beskidy.pl,bialowieza.pl,bialystok.pl,bielawa.pl,bieszczady.pl,boleslawiec.pl,bydgoszcz.pl,bytom.pl,cieszyn.pl,czeladz.pl,czest.pl,dlugoleka.pl,elblag.pl,elk.pl,glogow.pl,gniezno.pl,gorlice.pl,grajewo.pl,ilawa.pl,jaworzno.pl,jelenia-gora.pl,jgora.pl,kalisz.pl,karpacz.pl,kartuzy.pl,kaszuby.pl,katowice.pl,kazimierz-dolny.pl,kepno.pl,ketrzyn.pl,klodzko.pl,kobierzyce.pl,kolobrzeg.pl,konin.pl,konskowola.pl,kutno.pl,lapy.pl,lebork.pl,legnica.pl,lezajsk.pl,limanowa.pl,lomza.pl,lowicz.pl,lubin.pl,lukow.pl,malbork.pl,malopolska.pl,mazowsze.pl,mazury.pl,mielec.pl,mielno.pl,mragowo.pl,naklo.pl,nowaruda.pl,nysa.pl,olawa.pl,olecko.pl,olkusz.pl,olsztyn.pl,opoczno.pl,opole.pl,ostroda.pl,ostroleka.pl,ostrowiec.pl,ostrowwlkp.pl,pila.pl,pisz.pl,podhale.pl,podlasie.pl,polkowice.pl,pomorskie.pl,pomorze.pl,prochowice.pl,pruszkow.pl,przeworsk.pl,pulawy.pl,radom.pl,rawa-maz.pl,rybnik.pl,rzeszow.pl,sanok.pl,sejny.pl,skoczow.pl,slask.pl,slupsk.pl,sosnowiec.pl,stalowa-wola.pl,starachowice.pl,stargard.pl,suwalki.pl,swidnica.pl,swiebodzin.pl,swinoujscie.pl,szczecin.pl,szczytno.pl,tarnobrzeg.pl,tgory.pl,turek.pl,tychy.pl,ustka.pl,walbrzych.pl,warmia.pl,warszawa.pl,waw.pl,wegrow.pl,wielun.pl,wlocl.pl,wloclawek.pl,wodzislaw.pl,wolomin.pl,wroclaw.pl,zachpomor.pl,zagan.pl,zarow.pl,zgora.pl,zgorzelec.pl,pm,pn,co.pn,edu.pn,gov.pn,net.pn,org.pn,post,pr,biz.pr,com.pr,edu.pr,gov.pr,info.pr,isla.pr,name.pr,net.pr,org.pr,pro.pr,ac.pr,est.pr,prof.pr,pro,aaa.pro,aca.pro,acct.pro,avocat.pro,bar.pro,cpa.pro,eng.pro,jur.pro,law.pro,med.pro,recht.pro,ps,com.ps,edu.ps,gov.ps,net.ps,org.ps,plo.ps,sec.ps,pt,com.pt,edu.pt,gov.pt,int.pt,net.pt,nome.pt,org.pt,publ.pt,pw,belau.pw,co.pw,ed.pw,go.pw,or.pw,py,com.py,coop.py,edu.py,gov.py,mil.py,net.py,org.py,qa,com.qa,edu.qa,gov.qa,mil.qa,name.qa,net.qa,org.qa,sch.qa,re,asso.re,com.re,ro,arts.ro,com.ro,firm.ro,info.ro,nom.ro,nt.ro,org.ro,rec.ro,store.ro,tm.ro,www.ro,rs,ac.rs,co.rs,edu.rs,gov.rs,in.rs,org.rs,ru,rw,ac.rw,co.rw,coop.rw,gov.rw,mil.rw,net.rw,org.rw,sa,com.sa,edu.sa,gov.sa,med.sa,net.sa,org.sa,pub.sa,sch.sa,sb,com.sb,edu.sb,gov.sb,net.sb,org.sb,sc,com.sc,edu.sc,gov.sc,net.sc,org.sc,sd,com.sd,edu.sd,gov.sd,info.sd,med.sd,net.sd,org.sd,tv.sd,se,a.se,ac.se,b.se,bd.se,brand.se,c.se,d.se,e.se,f.se,fh.se,fhsk.se,fhv.se,g.se,h.se,i.se,k.se,komforb.se,kommunalforbund.se,komvux.se,l.se,lanbib.se,m.se,n.se,naturbruksgymn.se,o.se,org.se,p.se,parti.se,pp.se,press.se,r.se,s.se,t.se,tm.se,u.se,w.se,x.se,y.se,z.se,sg,com.sg,edu.sg,gov.sg,net.sg,org.sg,sh,com.sh,gov.sh,mil.sh,net.sh,org.sh,si,sj,sk,sl,com.sl,edu.sl,gov.sl,net.sl,org.sl,sm,sn,art.sn,com.sn,edu.sn,gouv.sn,org.sn,perso.sn,univ.sn,so,com.so,edu.so,gov.so,me.so,net.so,org.so,sr,ss,biz.ss,co.ss,com.ss,edu.ss,gov.ss,me.ss,net.ss,org.ss,sch.ss,st,co.st,com.st,consulado.st,edu.st,embaixada.st,mil.st,net.st,org.st,principe.st,saotome.st,store.st,su,sv,com.sv,edu.sv,gob.sv,org.sv,red.sv,sx,gov.sx,sy,com.sy,edu.sy,gov.sy,mil.sy,net.sy,org.sy,sz,ac.sz,co.sz,org.sz,tc,td,tel,tf,tg,th,ac.th,co.th,go.th,in.th,mi.th,net.th,or.th,tj,ac.tj,biz.tj,co.tj,com.tj,edu.tj,go.tj,gov.tj,int.tj,mil.tj,name.tj,net.tj,nic.tj,org.tj,test.tj,web.tj,tk,tl,gov.tl,tm,co.tm,com.tm,edu.tm,gov.tm,mil.tm,net.tm,nom.tm,org.tm,tn,com.tn,ens.tn,fin.tn,gov.tn,ind.tn,info.tn,intl.tn,mincom.tn,nat.tn,net.tn,org.tn,perso.tn,tourism.tn,to,com.to,edu.to,gov.to,mil.to,net.to,org.to,tr,av.tr,bbs.tr,bel.tr,biz.tr,com.tr,dr.tr,edu.tr,gen.tr,gov.tr,info.tr,k12.tr,kep.tr,mil.tr,name.tr,net.tr,org.tr,pol.tr,tel.tr,tsk.tr,tv.tr,web.tr,nc.tr,gov.nc.tr,tt,biz.tt,co.tt,com.tt,edu.tt,gov.tt,info.tt,mil.tt,name.tt,net.tt,org.tt,pro.tt,tv,tw,club.tw,com.tw,ebiz.tw,edu.tw,game.tw,gov.tw,idv.tw,mil.tw,net.tw,org.tw,tz,ac.tz,co.tz,go.tz,hotel.tz,info.tz,me.tz,mil.tz,mobi.tz,ne.tz,or.tz,sc.tz,tv.tz,ua,com.ua,edu.ua,gov.ua,in.ua,net.ua,org.ua,cherkassy.ua,cherkasy.ua,chernigov.ua,chernihiv.ua,chernivtsi.ua,chernovtsy.ua,ck.ua,cn.ua,cr.ua,crimea.ua,cv.ua,dn.ua,dnepropetrovsk.ua,dnipropetrovsk.ua,donetsk.ua,dp.ua,if.ua,ivano-frankivsk.ua,kh.ua,kharkiv.ua,kharkov.ua,kherson.ua,khmelnitskiy.ua,khmelnytskyi.ua,kiev.ua,kirovograd.ua,km.ua,kr.ua,kropyvnytskyi.ua,krym.ua,ks.ua,kv.ua,kyiv.ua,lg.ua,lt.ua,lugansk.ua,luhansk.ua,lutsk.ua,lv.ua,lviv.ua,mk.ua,mykolaiv.ua,nikolaev.ua,od.ua,odesa.ua,odessa.ua,pl.ua,poltava.ua,rivne.ua,rovno.ua,rv.ua,sb.ua,sebastopol.ua,sevastopol.ua,sm.ua,sumy.ua,te.ua,ternopil.ua,uz.ua,uzhgorod.ua,uzhhorod.ua,vinnica.ua,vinnytsia.ua,vn.ua,volyn.ua,yalta.ua,zakarpattia.ua,zaporizhzhe.ua,zaporizhzhia.ua,zhitomir.ua,zhytomyr.ua,zp.ua,zt.ua,ug,ac.ug,co.ug,com.ug,go.ug,ne.ug,or.ug,org.ug,sc.ug,uk,ac.uk,co.uk,gov.uk,ltd.uk,me.uk,net.uk,nhs.uk,org.uk,plc.uk,police.uk,*.sch.uk,us,dni.us,fed.us,isa.us,kids.us,nsn.us,ak.us,al.us,ar.us,as.us,az.us,ca.us,co.us,ct.us,dc.us,de.us,fl.us,ga.us,gu.us,hi.us,ia.us,id.us,il.us,in.us,ks.us,ky.us,la.us,ma.us,md.us,me.us,mi.us,mn.us,mo.us,ms.us,mt.us,nc.us,nd.us,ne.us,nh.us,nj.us,nm.us,nv.us,ny.us,oh.us,ok.us,or.us,pa.us,pr.us,ri.us,sc.us,sd.us,tn.us,tx.us,ut.us,va.us,vi.us,vt.us,wa.us,wi.us,wv.us,wy.us,k12.ak.us,k12.al.us,k12.ar.us,k12.as.us,k12.az.us,k12.ca.us,k12.co.us,k12.ct.us,k12.dc.us,k12.fl.us,k12.ga.us,k12.gu.us,k12.ia.us,k12.id.us,k12.il.us,k12.in.us,k12.ks.us,k12.ky.us,k12.la.us,k12.ma.us,k12.md.us,k12.me.us,k12.mi.us,k12.mn.us,k12.mo.us,k12.ms.us,k12.mt.us,k12.nc.us,k12.ne.us,k12.nh.us,k12.nj.us,k12.nm.us,k12.nv.us,k12.ny.us,k12.oh.us,k12.ok.us,k12.or.us,k12.pa.us,k12.pr.us,k12.sc.us,k12.tn.us,k12.tx.us,k12.ut.us,k12.va.us,k12.vi.us,k12.vt.us,k12.wa.us,k12.wi.us,cc.ak.us,lib.ak.us,cc.al.us,lib.al.us,cc.ar.us,lib.ar.us,cc.as.us,lib.as.us,cc.az.us,lib.az.us,cc.ca.us,lib.ca.us,cc.co.us,lib.co.us,cc.ct.us,lib.ct.us,cc.dc.us,lib.dc.us,cc.de.us,cc.fl.us,cc.ga.us,cc.gu.us,cc.hi.us,cc.ia.us,cc.id.us,cc.il.us,cc.in.us,cc.ks.us,cc.ky.us,cc.la.us,cc.ma.us,cc.md.us,cc.me.us,cc.mi.us,cc.mn.us,cc.mo.us,cc.ms.us,cc.mt.us,cc.nc.us,cc.nd.us,cc.ne.us,cc.nh.us,cc.nj.us,cc.nm.us,cc.nv.us,cc.ny.us,cc.oh.us,cc.ok.us,cc.or.us,cc.pa.us,cc.pr.us,cc.ri.us,cc.sc.us,cc.sd.us,cc.tn.us,cc.tx.us,cc.ut.us,cc.va.us,cc.vi.us,cc.vt.us,cc.wa.us,cc.wi.us,cc.wv.us,cc.wy.us,k12.wy.us,lib.fl.us,lib.ga.us,lib.gu.us,lib.hi.us,lib.ia.us,lib.id.us,lib.il.us,lib.in.us,lib.ks.us,lib.ky.us,lib.la.us,lib.ma.us,lib.md.us,lib.me.us,lib.mi.us,lib.mn.us,lib.mo.us,lib.ms.us,lib.mt.us,lib.nc.us,lib.nd.us,lib.ne.us,lib.nh.us,lib.nj.us,lib.nm.us,lib.nv.us,lib.ny.us,lib.oh.us,lib.ok.us,lib.or.us,lib.pa.us,lib.pr.us,lib.ri.us,lib.sc.us,lib.sd.us,lib.tn.us,lib.tx.us,lib.ut.us,lib.va.us,lib.vi.us,lib.vt.us,lib.wa.us,lib.wi.us,lib.wy.us,chtr.k12.ma.us,paroch.k12.ma.us,pvt.k12.ma.us,ann-arbor.mi.us,cog.mi.us,dst.mi.us,eaton.mi.us,gen.mi.us,mus.mi.us,tec.mi.us,washtenaw.mi.us,uy,com.uy,edu.uy,gub.uy,mil.uy,net.uy,org.uy,uz,co.uz,com.uz,net.uz,org.uz,va,vc,com.vc,edu.vc,gov.vc,mil.vc,net.vc,org.vc,ve,arts.ve,bib.ve,co.ve,com.ve,e12.ve,edu.ve,firm.ve,gob.ve,gov.ve,info.ve,int.ve,mil.ve,net.ve,nom.ve,org.ve,rar.ve,rec.ve,store.ve,tec.ve,web.ve,vg,vi,co.vi,com.vi,k12.vi,net.vi,org.vi,vn,ac.vn,ai.vn,biz.vn,com.vn,edu.vn,gov.vn,health.vn,id.vn,info.vn,int.vn,io.vn,name.vn,net.vn,org.vn,pro.vn,angiang.vn,bacgiang.vn,backan.vn,baclieu.vn,bacninh.vn,baria-vungtau.vn,bentre.vn,binhdinh.vn,binhduong.vn,binhphuoc.vn,binhthuan.vn,camau.vn,cantho.vn,caobang.vn,daklak.vn,daknong.vn,danang.vn,dienbien.vn,dongnai.vn,dongthap.vn,gialai.vn,hagiang.vn,haiduong.vn,haiphong.vn,hanam.vn,hanoi.vn,hatinh.vn,haugiang.vn,hoabinh.vn,hungyen.vn,khanhhoa.vn,kiengiang.vn,kontum.vn,laichau.vn,lamdong.vn,langson.vn,laocai.vn,longan.vn,namdinh.vn,nghean.vn,ninhbinh.vn,ninhthuan.vn,phutho.vn,phuyen.vn,quangbinh.vn,quangnam.vn,quangngai.vn,quangninh.vn,quangtri.vn,soctrang.vn,sonla.vn,tayninh.vn,thaibinh.vn,thainguyen.vn,thanhhoa.vn,thanhphohochiminh.vn,thuathienhue.vn,tiengiang.vn,travinh.vn,tuyenquang.vn,vinhlong.vn,vinhphuc.vn,yenbai.vn,vu,com.vu,edu.vu,net.vu,org.vu,wf,ws,com.ws,edu.ws,gov.ws,net.ws,org.ws,yt,امارات,հայ,বাংলা,бг,البحرين,бел,中国,中國,الجزائر,مصر,ею,ευ,موريتانيا,გე,ελ,香港,個人.香港,公司.香港,政府.香港,教育.香港,組織.香港,網絡.香港,ಭಾರತ,ଭାରତ,ভাৰত,भारतम्,भारोत,ڀارت,ഭാരതം,भारत,بارت,بھارت,భారత్,ભારત,ਭਾਰਤ,ভারত,இந்தியா,ایران,ايران,عراق,الاردن,한국,қаз,ລາວ,ලංකා,இலங்கை,المغرب,мкд,мон,澳門,澳门,مليسيا,عمان,پاکستان,پاكستان,فلسطين,срб,ак.срб,обр.срб,од.срб,орг.срб,пр.срб,упр.срб,рф,قطر,السعودية,السعودیة,السعودیۃ,السعوديه,سودان,新加坡,சிங்கப்பூர்,سورية,سوريا,ไทย,ทหาร.ไทย,ธุรกิจ.ไทย,เน็ต.ไทย,รัฐบาล.ไทย,ศึกษา.ไทย,องค์กร.ไทย,تونس,台灣,台湾,臺灣,укр,اليمن,xxx,ye,com.ye,edu.ye,gov.ye,mil.ye,net.ye,org.ye,ac.za,agric.za,alt.za,co.za,edu.za,gov.za,grondar.za,law.za,mil.za,net.za,ngo.za,nic.za,nis.za,nom.za,org.za,school.za,tm.za,web.za,zm,ac.zm,biz.zm,co.zm,com.zm,edu.zm,gov.zm,info.zm,mil.zm,net.zm,org.zm,sch.zm,zw,ac.zw,co.zw,gov.zw,mil.zw,org.zw,aaa,aarp,abb,abbott,abbvie,abc,able,abogado,abudhabi,academy,accenture,accountant,accountants,aco,actor,ads,adult,aeg,aetna,afl,africa,agakhan,agency,aig,airbus,airforce,airtel,akdn,alibaba,alipay,allfinanz,allstate,ally,alsace,alstom,amazon,americanexpress,americanfamily,amex,amfam,amica,amsterdam,analytics,android,anquan,anz,aol,apartments,app,apple,aquarelle,arab,aramco,archi,army,art,arte,asda,associates,athleta,attorney,auction,audi,audible,audio,auspost,author,auto,autos,aws,axa,azure,baby,baidu,banamex,band,bank,bar,barcelona,barclaycard,barclays,barefoot,bargains,baseball,basketball,bauhaus,bayern,bbc,bbt,bbva,bcg,bcn,beats,beauty,beer,bentley,berlin,best,bestbuy,bet,bharti,bible,bid,bike,bing,bingo,bio,black,blackfriday,blockbuster,blog,bloomberg,blue,bms,bmw,bnpparibas,boats,boehringer,bofa,bom,bond,boo,book,booking,bosch,bostik,boston,bot,boutique,box,bradesco,bridgestone,broadway,broker,brother,brussels,build,builders,business,buy,buzz,bzh,cab,cafe,cal,call,calvinklein,cam,camera,camp,canon,capetown,capital,capitalone,car,caravan,cards,care,career,careers,cars,casa,case,cash,casino,catering,catholic,cba,cbn,cbre,center,ceo,cern,cfa,cfd,chanel,channel,charity,chase,chat,cheap,chintai,christmas,chrome,church,cipriani,circle,cisco,citadel,citi,citic,city,claims,cleaning,click,clinic,clinique,clothing,cloud,club,clubmed,coach,codes,coffee,college,cologne,commbank,community,company,compare,computer,comsec,condos,construction,consulting,contact,contractors,cooking,cool,corsica,country,coupon,coupons,courses,cpa,credit,creditcard,creditunion,cricket,crown,crs,cruise,cruises,cuisinella,cymru,cyou,dad,dance,data,date,dating,datsun,day,dclk,dds,deal,dealer,deals,degree,delivery,dell,deloitte,delta,democrat,dental,dentist,desi,design,dev,dhl,diamonds,diet,digital,direct,directory,discount,discover,dish,diy,dnp,docs,doctor,dog,domains,dot,download,drive,dtv,dubai,dunlop,dupont,durban,dvag,dvr,earth,eat,eco,edeka,education,email,emerck,energy,engineer,engineering,enterprises,epson,equipment,ericsson,erni,esq,estate,eurovision,eus,events,exchange,expert,exposed,express,extraspace,fage,fail,fairwinds,faith,family,fan,fans,farm,farmers,fashion,fast,fedex,feedback,ferrari,ferrero,fidelity,fido,film,final,finance,financial,fire,firestone,firmdale,fish,fishing,fit,fitness,flickr,flights,flir,florist,flowers,fly,foo,food,football,ford,forex,forsale,forum,foundation,fox,free,fresenius,frl,frogans,frontier,ftr,fujitsu,fun,fund,furniture,futbol,fyi,gal,gallery,gallo,gallup,game,games,gap,garden,gay,gbiz,gdn,gea,gent,genting,george,ggee,gift,gifts,gives,giving,glass,gle,global,globo,gmail,gmbh,gmo,gmx,godaddy,gold,goldpoint,golf,goo,goodyear,goog,google,gop,got,grainger,graphics,gratis,green,gripe,grocery,group,gucci,guge,guide,guitars,guru,hair,hamburg,hangout,haus,hbo,hdfc,hdfcbank,health,healthcare,help,helsinki,here,hermes,hiphop,hisamitsu,hitachi,hiv,hkt,hockey,holdings,holiday,homedepot,homegoods,homes,homesense,honda,horse,hospital,host,hosting,hot,hotels,hotmail,house,how,hsbc,hughes,hyatt,hyundai,ibm,icbc,ice,icu,ieee,ifm,ikano,imamat,imdb,immo,immobilien,inc,industries,infiniti,ing,ink,institute,insurance,insure,international,intuit,investments,ipiranga,irish,ismaili,ist,istanbul,itau,itv,jaguar,java,jcb,jeep,jetzt,jewelry,jio,jll,jmp,jnj,joburg,jot,joy,jpmorgan,jprs,juegos,juniper,kaufen,kddi,kerryhotels,kerrylogistics,kerryproperties,kfh,kia,kids,kim,kindle,kitchen,kiwi,koeln,komatsu,kosher,kpmg,kpn,krd,kred,kuokgroup,kyoto,lacaixa,lamborghini,lamer,lancaster,land,landrover,lanxess,lasalle,lat,latino,latrobe,law,lawyer,lds,lease,leclerc,lefrak,legal,lego,lexus,lgbt,lidl,life,lifeinsurance,lifestyle,lighting,like,lilly,limited,limo,lincoln,link,lipsy,live,living,llc,llp,loan,loans,locker,locus,lol,london,lotte,lotto,love,lpl,lplfinancial,ltd,ltda,lundbeck,luxe,luxury,madrid,maif,maison,makeup,man,management,mango,map,market,marketing,markets,marriott,marshalls,mattel,mba,mckinsey,med,media,meet,melbourne,meme,memorial,men,menu,merck,merckmsd,miami,microsoft,mini,mint,mit,mitsubishi,mlb,mls,mma,mobile,moda,moe,moi,mom,monash,money,monster,mormon,mortgage,moscow,moto,motorcycles,mov,movie,msd,mtn,mtr,music,nab,nagoya,navy,nba,nec,netbank,netflix,network,neustar,new,news,next,nextdirect,nexus,nfl,ngo,nhk,nico,nike,nikon,ninja,nissan,nissay,nokia,norton,now,nowruz,nowtv,nra,nrw,ntt,nyc,obi,observer,office,okinawa,olayan,olayangroup,ollo,omega,one,ong,onl,online,ooo,open,oracle,orange,organic,origins,osaka,otsuka,ott,ovh,page,panasonic,paris,pars,partners,parts,party,pay,pccw,pet,pfizer,pharmacy,phd,philips,phone,photo,photography,photos,physio,pics,pictet,pictures,pid,pin,ping,pink,pioneer,pizza,place,play,playstation,plumbing,plus,pnc,pohl,poker,politie,porn,pramerica,praxi,press,prime,prod,productions,prof,progressive,promo,properties,property,protection,pru,prudential,pub,pwc,qpon,quebec,quest,racing,radio,read,realestate,realtor,realty,recipes,red,redstone,redumbrella,rehab,reise,reisen,reit,reliance,ren,rent,rentals,repair,report,republican,rest,restaurant,review,reviews,rexroth,rich,richardli,ricoh,ril,rio,rip,rocks,rodeo,rogers,room,rsvp,rugby,ruhr,run,rwe,ryukyu,saarland,safe,safety,sakura,sale,salon,samsclub,samsung,sandvik,sandvikcoromant,sanofi,sap,sarl,sas,save,saxo,sbi,sbs,scb,schaeffler,schmidt,scholarships,school,schule,schwarz,science,scot,search,seat,secure,security,seek,select,sener,services,seven,sew,sex,sexy,sfr,shangrila,sharp,shell,shia,shiksha,shoes,shop,shopping,shouji,show,silk,sina,singles,site,ski,skin,sky,skype,sling,smart,smile,sncf,soccer,social,softbank,software,sohu,solar,solutions,song,sony,soy,spa,space,sport,spot,srl,stada,staples,star,statebank,statefarm,stc,stcgroup,stockholm,storage,store,stream,studio,study,style,sucks,supplies,supply,support,surf,surgery,suzuki,swatch,swiss,sydney,systems,tab,taipei,talk,taobao,target,tatamotors,tatar,tattoo,tax,taxi,tci,tdk,team,tech,technology,temasek,tennis,teva,thd,theater,theatre,tiaa,tickets,tienda,tips,tires,tirol,tjmaxx,tjx,tkmaxx,tmall,today,tokyo,tools,top,toray,toshiba,total,tours,town,toyota,toys,trade,trading,training,travel,travelers,travelersinsurance,trust,trv,tube,tui,tunes,tushu,tvs,ubank,ubs,unicom,university,uno,uol,ups,vacations,vana,vanguard,vegas,ventures,verisign,versicherung,vet,viajes,video,vig,viking,villas,vin,vip,virgin,visa,vision,viva,vivo,vlaanderen,vodka,volvo,vote,voting,voto,voyage,wales,walmart,walter,wang,wanggou,watch,watches,weather,weatherchannel,webcam,weber,website,wed,wedding,weibo,weir,whoswho,wien,wiki,williamhill,win,windows,wine,winners,wme,wolterskluwer,woodside,work,works,world,wow,wtc,wtf,xbox,xerox,xihuan,xin,कॉम,セール,佛山,慈善,集团,在线,点看,คอม,八卦,موقع,公益,公司,香格里拉,网站,移动,我爱你,москва,католик,онлайн,сайт,联通,קום,时尚,微博,淡马锡,ファッション,орг,नेट,ストア,アマゾン,삼성,商标,商店,商城,дети,ポイント,新闻,家電,كوم,中文网,中信,娱乐,谷歌,電訊盈科,购物,クラウド,通販,网店,संगठन,餐厅,网络,ком,亚马逊,食品,飞利浦,手机,ارامكو,العليان,بازار,ابوظبي,كاثوليك,همراه,닷컴,政府,شبكة,بيتك,عرب,机构,组织机构,健康,招聘,рус,大拿,みんな,グーグル,世界,書籍,网址,닷넷,コム,天主教,游戏,vermögensberater,vermögensberatung,企业,信息,嘉里大酒店,嘉里,广东,政务,xyz,yachts,yahoo,yamaxun,yandex,yodobashi,yoga,yokohama,you,youtube,yun,zappos,zara,zero,zip,zone,zuerich,co.krd,edu.krd,art.pl,gliwice.pl,krakow.pl,poznan.pl,wroc.pl,zakopane.pl,lib.de.us,12chars.dev,12chars.it,12chars.pro,cc.ua,inf.ua,ltd.ua,611.to,a2hosted.com,cpserver.com,aaa.vodka,*.on-acorn.io,activetrail.biz,adaptable.app,adobeaemcloud.com,*.dev.adobeaemcloud.com,aem.live,hlx.live,adobeaemcloud.net,aem.page,hlx.page,hlx3.page,adobeio-static.net,adobeioruntime.net,africa.com,beep.pl,airkitapps.com,airkitapps-au.com,airkitapps.eu,aivencloud.com,akadns.net,akamai.net,akamai-staging.net,akamaiedge.net,akamaiedge-staging.net,akamaihd.net,akamaihd-staging.net,akamaiorigin.net,akamaiorigin-staging.net,akamaized.net,akamaized-staging.net,edgekey.net,edgekey-staging.net,edgesuite.net,edgesuite-staging.net,barsy.ca,*.compute.estate,*.alces.network,kasserver.com,altervista.org,alwaysdata.net,myamaze.net,execute-api.cn-north-1.amazonaws.com.cn,execute-api.cn-northwest-1.amazonaws.com.cn,execute-api.af-south-1.amazonaws.com,execute-api.ap-east-1.amazonaws.com,execute-api.ap-northeast-1.amazonaws.com,execute-api.ap-northeast-2.amazonaws.com,execute-api.ap-northeast-3.amazonaws.com,execute-api.ap-south-1.amazonaws.com,execute-api.ap-south-2.amazonaws.com,execute-api.ap-southeast-1.amazonaws.com,execute-api.ap-southeast-2.amazonaws.com,execute-api.ap-southeast-3.amazonaws.com,execute-api.ap-southeast-4.amazonaws.com,execute-api.ap-southeast-5.amazonaws.com,execute-api.ca-central-1.amazonaws.com,execute-api.ca-west-1.amazonaws.com,execute-api.eu-central-1.amazonaws.com,execute-api.eu-central-2.amazonaws.com,execute-api.eu-north-1.amazonaws.com,execute-api.eu-south-1.amazonaws.com,execute-api.eu-south-2.amazonaws.com,execute-api.eu-west-1.amazonaws.com,execute-api.eu-west-2.amazonaws.com,execute-api.eu-west-3.amazonaws.com,execute-api.il-central-1.amazonaws.com,execute-api.me-central-1.amazonaws.com,execute-api.me-south-1.amazonaws.com,execute-api.sa-east-1.amazonaws.com,execute-api.us-east-1.amazonaws.com,execute-api.us-east-2.amazonaws.com,execute-api.us-gov-east-1.amazonaws.com,execute-api.us-gov-west-1.amazonaws.com,execute-api.us-west-1.amazonaws.com,execute-api.us-west-2.amazonaws.com,cloudfront.net,auth.af-south-1.amazoncognito.com,auth.ap-east-1.amazoncognito.com,auth.ap-northeast-1.amazoncognito.com,auth.ap-northeast-2.amazoncognito.com,auth.ap-northeast-3.amazoncognito.com,auth.ap-south-1.amazoncognito.com,auth.ap-south-2.amazoncognito.com,auth.ap-southeast-1.amazoncognito.com,auth.ap-southeast-2.amazoncognito.com,auth.ap-southeast-3.amazoncognito.com,auth.ap-southeast-4.amazoncognito.com,auth.ca-central-1.amazoncognito.com,auth.ca-west-1.amazoncognito.com,auth.eu-central-1.amazoncognito.com,auth.eu-central-2.amazoncognito.com,auth.eu-north-1.amazoncognito.com,auth.eu-south-1.amazoncognito.com,auth.eu-south-2.amazoncognito.com,auth.eu-west-1.amazoncognito.com,auth.eu-west-2.amazoncognito.com,auth.eu-west-3.amazoncognito.com,auth.il-central-1.amazoncognito.com,auth.me-central-1.amazoncognito.com,auth.me-south-1.amazoncognito.com,auth.sa-east-1.amazoncognito.com,auth.us-east-1.amazoncognito.com,auth-fips.us-east-1.amazoncognito.com,auth.us-east-2.amazoncognito.com,auth-fips.us-east-2.amazoncognito.com,auth-fips.us-gov-west-1.amazoncognito.com,auth.us-west-1.amazoncognito.com,auth-fips.us-west-1.amazoncognito.com,auth.us-west-2.amazoncognito.com,auth-fips.us-west-2.amazoncognito.com,*.compute.amazonaws.com.cn,*.compute.amazonaws.com,*.compute-1.amazonaws.com,us-east-1.amazonaws.com,emrappui-prod.cn-north-1.amazonaws.com.cn,emrnotebooks-prod.cn-north-1.amazonaws.com.cn,emrstudio-prod.cn-north-1.amazonaws.com.cn,emrappui-prod.cn-northwest-1.amazonaws.com.cn,emrnotebooks-prod.cn-northwest-1.amazonaws.com.cn,emrstudio-prod.cn-northwest-1.amazonaws.com.cn,emrappui-prod.af-south-1.amazonaws.com,emrnotebooks-prod.af-south-1.amazonaws.com,emrstudio-prod.af-south-1.amazonaws.com,emrappui-prod.ap-east-1.amazonaws.com,emrnotebooks-prod.ap-east-1.amazonaws.com,emrstudio-prod.ap-east-1.amazonaws.com,emrappui-prod.ap-northeast-1.amazonaws.com,emrnotebooks-prod.ap-northeast-1.amazonaws.com,emrstudio-prod.ap-northeast-1.amazonaws.com,emrappui-prod.ap-northeast-2.amazonaws.com,emrnotebooks-prod.ap-northeast-2.amazonaws.com,emrstudio-prod.ap-northeast-2.amazonaws.com,emrappui-prod.ap-northeast-3.amazonaws.com,emrnotebooks-prod.ap-northeast-3.amazonaws.com,emrstudio-prod.ap-northeast-3.amazonaws.com,emrappui-prod.ap-south-1.amazonaws.com,emrnotebooks-prod.ap-south-1.amazonaws.com,emrstudio-prod.ap-south-1.amazonaws.com,emrappui-prod.ap-south-2.amazonaws.com,emrnotebooks-prod.ap-south-2.amazonaws.com,emrstudio-prod.ap-south-2.amazonaws.com,emrappui-prod.ap-southeast-1.amazonaws.com,emrnotebooks-prod.ap-southeast-1.amazonaws.com,emrstudio-prod.ap-southeast-1.amazonaws.com,emrappui-prod.ap-southeast-2.amazonaws.com,emrnotebooks-prod.ap-southeast-2.amazonaws.com,emrstudio-prod.ap-southeast-2.amazonaws.com,emrappui-prod.ap-southeast-3.amazonaws.com,emrnotebooks-prod.ap-southeast-3.amazonaws.com,emrstudio-prod.ap-southeast-3.amazonaws.com,emrappui-prod.ap-southeast-4.amazonaws.com,emrnotebooks-prod.ap-southeast-4.amazonaws.com,emrstudio-prod.ap-southeast-4.amazonaws.com,emrappui-prod.ca-central-1.amazonaws.com,emrnotebooks-prod.ca-central-1.amazonaws.com,emrstudio-prod.ca-central-1.amazonaws.com,emrappui-prod.ca-west-1.amazonaws.com,emrnotebooks-prod.ca-west-1.amazonaws.com,emrstudio-prod.ca-west-1.amazonaws.com,emrappui-prod.eu-central-1.amazonaws.com,emrnotebooks-prod.eu-central-1.amazonaws.com,emrstudio-prod.eu-central-1.amazonaws.com,emrappui-prod.eu-central-2.amazonaws.com,emrnotebooks-prod.eu-central-2.amazonaws.com,emrstudio-prod.eu-central-2.amazonaws.com,emrappui-prod.eu-north-1.amazonaws.com,emrnotebooks-prod.eu-north-1.amazonaws.com,emrstudio-prod.eu-north-1.amazonaws.com,emrappui-prod.eu-south-1.amazonaws.com,emrnotebooks-prod.eu-south-1.amazonaws.com,emrstudio-prod.eu-south-1.amazonaws.com,emrappui-prod.eu-south-2.amazonaws.com,emrnotebooks-prod.eu-south-2.amazonaws.com,emrstudio-prod.eu-south-2.amazonaws.com,emrappui-prod.eu-west-1.amazonaws.com,emrnotebooks-prod.eu-west-1.amazonaws.com,emrstudio-prod.eu-west-1.amazonaws.com,emrappui-prod.eu-west-2.amazonaws.com,emrnotebooks-prod.eu-west-2.amazonaws.com,emrstudio-prod.eu-west-2.amazonaws.com,emrappui-prod.eu-west-3.amazonaws.com,emrnotebooks-prod.eu-west-3.amazonaws.com,emrstudio-prod.eu-west-3.amazonaws.com,emrappui-prod.il-central-1.amazonaws.com,emrnotebooks-prod.il-central-1.amazonaws.com,emrstudio-prod.il-central-1.amazonaws.com,emrappui-prod.me-central-1.amazonaws.com,emrnotebooks-prod.me-central-1.amazonaws.com,emrstudio-prod.me-central-1.amazonaws.com,emrappui-prod.me-south-1.amazonaws.com,emrnotebooks-prod.me-south-1.amazonaws.com,emrstudio-prod.me-south-1.amazonaws.com,emrappui-prod.sa-east-1.amazonaws.com,emrnotebooks-prod.sa-east-1.amazonaws.com,emrstudio-prod.sa-east-1.amazonaws.com,emrappui-prod.us-east-1.amazonaws.com,emrnotebooks-prod.us-east-1.amazonaws.com,emrstudio-prod.us-east-1.amazonaws.com,emrappui-prod.us-east-2.amazonaws.com,emrnotebooks-prod.us-east-2.amazonaws.com,emrstudio-prod.us-east-2.amazonaws.com,emrappui-prod.us-gov-east-1.amazonaws.com,emrnotebooks-prod.us-gov-east-1.amazonaws.com,emrstudio-prod.us-gov-east-1.amazonaws.com,emrappui-prod.us-gov-west-1.amazonaws.com,emrnotebooks-prod.us-gov-west-1.amazonaws.com,emrstudio-prod.us-gov-west-1.amazonaws.com,emrappui-prod.us-west-1.amazonaws.com,emrnotebooks-prod.us-west-1.amazonaws.com,emrstudio-prod.us-west-1.amazonaws.com,emrappui-prod.us-west-2.amazonaws.com,emrnotebooks-prod.us-west-2.amazonaws.com,emrstudio-prod.us-west-2.amazonaws.com,*.cn-north-1.airflow.amazonaws.com.cn,*.cn-northwest-1.airflow.amazonaws.com.cn,*.af-south-1.airflow.amazonaws.com,*.ap-east-1.airflow.amazonaws.com,*.ap-northeast-1.airflow.amazonaws.com,*.ap-northeast-2.airflow.amazonaws.com,*.ap-northeast-3.airflow.amazonaws.com,*.ap-south-1.airflow.amazonaws.com,*.ap-south-2.airflow.amazonaws.com,*.ap-southeast-1.airflow.amazonaws.com,*.ap-southeast-2.airflow.amazonaws.com,*.ap-southeast-3.airflow.amazonaws.com,*.ap-southeast-4.airflow.amazonaws.com,*.ca-central-1.airflow.amazonaws.com,*.ca-west-1.airflow.amazonaws.com,*.eu-central-1.airflow.amazonaws.com,*.eu-central-2.airflow.amazonaws.com,*.eu-north-1.airflow.amazonaws.com,*.eu-south-1.airflow.amazonaws.com,*.eu-south-2.airflow.amazonaws.com,*.eu-west-1.airflow.amazonaws.com,*.eu-west-2.airflow.amazonaws.com,*.eu-west-3.airflow.amazonaws.com,*.il-central-1.airflow.amazonaws.com,*.me-central-1.airflow.amazonaws.com,*.me-south-1.airflow.amazonaws.com,*.sa-east-1.airflow.amazonaws.com,*.us-east-1.airflow.amazonaws.com,*.us-east-2.airflow.amazonaws.com,*.us-west-1.airflow.amazonaws.com,*.us-west-2.airflow.amazonaws.com,s3.dualstack.cn-north-1.amazonaws.com.cn,s3-accesspoint.dualstack.cn-north-1.amazonaws.com.cn,s3-website.dualstack.cn-north-1.amazonaws.com.cn,s3.cn-north-1.amazonaws.com.cn,s3-accesspoint.cn-north-1.amazonaws.com.cn,s3-deprecated.cn-north-1.amazonaws.com.cn,s3-object-lambda.cn-north-1.amazonaws.com.cn,s3-website.cn-north-1.amazonaws.com.cn,s3.dualstack.cn-northwest-1.amazonaws.com.cn,s3-accesspoint.dualstack.cn-northwest-1.amazonaws.com.cn,s3.cn-northwest-1.amazonaws.com.cn,s3-accesspoint.cn-northwest-1.amazonaws.com.cn,s3-object-lambda.cn-northwest-1.amazonaws.com.cn,s3-website.cn-northwest-1.amazonaws.com.cn,s3.dualstack.af-south-1.amazonaws.com,s3-accesspoint.dualstack.af-south-1.amazonaws.com,s3-website.dualstack.af-south-1.amazonaws.com,s3.af-south-1.amazonaws.com,s3-accesspoint.af-south-1.amazonaws.com,s3-object-lambda.af-south-1.amazonaws.com,s3-website.af-south-1.amazonaws.com,s3.dualstack.ap-east-1.amazonaws.com,s3-accesspoint.dualstack.ap-east-1.amazonaws.com,s3.ap-east-1.amazonaws.com,s3-accesspoint.ap-east-1.amazonaws.com,s3-object-lambda.ap-east-1.amazonaws.com,s3-website.ap-east-1.amazonaws.com,s3.dualstack.ap-northeast-1.amazonaws.com,s3-accesspoint.dualstack.ap-northeast-1.amazonaws.com,s3-website.dualstack.ap-northeast-1.amazonaws.com,s3.ap-northeast-1.amazonaws.com,s3-accesspoint.ap-northeast-1.amazonaws.com,s3-object-lambda.ap-northeast-1.amazonaws.com,s3-website.ap-northeast-1.amazonaws.com,s3.dualstack.ap-northeast-2.amazonaws.com,s3-accesspoint.dualstack.ap-northeast-2.amazonaws.com,s3-website.dualstack.ap-northeast-2.amazonaws.com,s3.ap-northeast-2.amazonaws.com,s3-accesspoint.ap-northeast-2.amazonaws.com,s3-object-lambda.ap-northeast-2.amazonaws.com,s3-website.ap-northeast-2.amazonaws.com,s3.dualstack.ap-northeast-3.amazonaws.com,s3-accesspoint.dualstack.ap-northeast-3.amazonaws.com,s3-website.dualstack.ap-northeast-3.amazonaws.com,s3.ap-northeast-3.amazonaws.com,s3-accesspoint.ap-northeast-3.amazonaws.com,s3-object-lambda.ap-northeast-3.amazonaws.com,s3-website.ap-northeast-3.amazonaws.com,s3.dualstack.ap-south-1.amazonaws.com,s3-accesspoint.dualstack.ap-south-1.amazonaws.com,s3-website.dualstack.ap-south-1.amazonaws.com,s3.ap-south-1.amazonaws.com,s3-accesspoint.ap-south-1.amazonaws.com,s3-object-lambda.ap-south-1.amazonaws.com,s3-website.ap-south-1.amazonaws.com,s3.dualstack.ap-south-2.amazonaws.com,s3-accesspoint.dualstack.ap-south-2.amazonaws.com,s3-website.dualstack.ap-south-2.amazonaws.com,s3.ap-south-2.amazonaws.com,s3-accesspoint.ap-south-2.amazonaws.com,s3-object-lambda.ap-south-2.amazonaws.com,s3-website.ap-south-2.amazonaws.com,s3.dualstack.ap-southeast-1.amazonaws.com,s3-accesspoint.dualstack.ap-southeast-1.amazonaws.com,s3-website.dualstack.ap-southeast-1.amazonaws.com,s3.ap-southeast-1.amazonaws.com,s3-accesspoint.ap-southeast-1.amazonaws.com,s3-object-lambda.ap-southeast-1.amazonaws.com,s3-website.ap-southeast-1.amazonaws.com,s3.dualstack.ap-southeast-2.amazonaws.com,s3-accesspoint.dualstack.ap-southeast-2.amazonaws.com,s3-website.dualstack.ap-southeast-2.amazonaws.com,s3.ap-southeast-2.amazonaws.com,s3-accesspoint.ap-southeast-2.amazonaws.com,s3-object-lambda.ap-southeast-2.amazonaws.com,s3-website.ap-southeast-2.amazonaws.com,s3.dualstack.ap-southeast-3.amazonaws.com,s3-accesspoint.dualstack.ap-southeast-3.amazonaws.com,s3-website.dualstack.ap-southeast-3.amazonaws.com,s3.ap-southeast-3.amazonaws.com,s3-accesspoint.ap-southeast-3.amazonaws.com,s3-object-lambda.ap-southeast-3.amazonaws.com,s3-website.ap-southeast-3.amazonaws.com,s3.dualstack.ap-southeast-4.amazonaws.com,s3-accesspoint.dualstack.ap-southeast-4.amazonaws.com,s3-website.dualstack.ap-southeast-4.amazonaws.com,s3.ap-southeast-4.amazonaws.com,s3-accesspoint.ap-southeast-4.amazonaws.com,s3-object-lambda.ap-southeast-4.amazonaws.com,s3-website.ap-southeast-4.amazonaws.com,s3.dualstack.ap-southeast-5.amazonaws.com,s3-accesspoint.dualstack.ap-southeast-5.amazonaws.com,s3-website.dualstack.ap-southeast-5.amazonaws.com,s3.ap-southeast-5.amazonaws.com,s3-accesspoint.ap-southeast-5.amazonaws.com,s3-deprecated.ap-southeast-5.amazonaws.com,s3-object-lambda.ap-southeast-5.amazonaws.com,s3-website.ap-southeast-5.amazonaws.com,s3.dualstack.ca-central-1.amazonaws.com,s3-accesspoint.dualstack.ca-central-1.amazonaws.com,s3-accesspoint-fips.dualstack.ca-central-1.amazonaws.com,s3-fips.dualstack.ca-central-1.amazonaws.com,s3-website.dualstack.ca-central-1.amazonaws.com,s3.ca-central-1.amazonaws.com,s3-accesspoint.ca-central-1.amazonaws.com,s3-accesspoint-fips.ca-central-1.amazonaws.com,s3-fips.ca-central-1.amazonaws.com,s3-object-lambda.ca-central-1.amazonaws.com,s3-website.ca-central-1.amazonaws.com,s3.dualstack.ca-west-1.amazonaws.com,s3-accesspoint.dualstack.ca-west-1.amazonaws.com,s3-accesspoint-fips.dualstack.ca-west-1.amazonaws.com,s3-fips.dualstack.ca-west-1.amazonaws.com,s3-website.dualstack.ca-west-1.amazonaws.com,s3.ca-west-1.amazonaws.com,s3-accesspoint.ca-west-1.amazonaws.com,s3-accesspoint-fips.ca-west-1.amazonaws.com,s3-fips.ca-west-1.amazonaws.com,s3-object-lambda.ca-west-1.amazonaws.com,s3-website.ca-west-1.amazonaws.com,s3.dualstack.eu-central-1.amazonaws.com,s3-accesspoint.dualstack.eu-central-1.amazonaws.com,s3-website.dualstack.eu-central-1.amazonaws.com,s3.eu-central-1.amazonaws.com,s3-accesspoint.eu-central-1.amazonaws.com,s3-object-lambda.eu-central-1.amazonaws.com,s3-website.eu-central-1.amazonaws.com,s3.dualstack.eu-central-2.amazonaws.com,s3-accesspoint.dualstack.eu-central-2.amazonaws.com,s3-website.dualstack.eu-central-2.amazonaws.com,s3.eu-central-2.amazonaws.com,s3-accesspoint.eu-central-2.amazonaws.com,s3-object-lambda.eu-central-2.amazonaws.com,s3-website.eu-central-2.amazonaws.com,s3.dualstack.eu-north-1.amazonaws.com,s3-accesspoint.dualstack.eu-north-1.amazonaws.com,s3.eu-north-1.amazonaws.com,s3-accesspoint.eu-north-1.amazonaws.com,s3-object-lambda.eu-north-1.amazonaws.com,s3-website.eu-north-1.amazonaws.com,s3.dualstack.eu-south-1.amazonaws.com,s3-accesspoint.dualstack.eu-south-1.amazonaws.com,s3-website.dualstack.eu-south-1.amazonaws.com,s3.eu-south-1.amazonaws.com,s3-accesspoint.eu-south-1.amazonaws.com,s3-object-lambda.eu-south-1.amazonaws.com,s3-website.eu-south-1.amazonaws.com,s3.dualstack.eu-south-2.amazonaws.com,s3-accesspoint.dualstack.eu-south-2.amazonaws.com,s3-website.dualstack.eu-south-2.amazonaws.com,s3.eu-south-2.amazonaws.com,s3-accesspoint.eu-south-2.amazonaws.com,s3-object-lambda.eu-south-2.amazonaws.com,s3-website.eu-south-2.amazonaws.com,s3.dualstack.eu-west-1.amazonaws.com,s3-accesspoint.dualstack.eu-west-1.amazonaws.com,s3-website.dualstack.eu-west-1.amazonaws.com,s3.eu-west-1.amazonaws.com,s3-accesspoint.eu-west-1.amazonaws.com,s3-deprecated.eu-west-1.amazonaws.com,s3-object-lambda.eu-west-1.amazonaws.com,s3-website.eu-west-1.amazonaws.com,s3.dualstack.eu-west-2.amazonaws.com,s3-accesspoint.dualstack.eu-west-2.amazonaws.com,s3.eu-west-2.amazonaws.com,s3-accesspoint.eu-west-2.amazonaws.com,s3-object-lambda.eu-west-2.amazonaws.com,s3-website.eu-west-2.amazonaws.com,s3.dualstack.eu-west-3.amazonaws.com,s3-accesspoint.dualstack.eu-west-3.amazonaws.com,s3-website.dualstack.eu-west-3.amazonaws.com,s3.eu-west-3.amazonaws.com,s3-accesspoint.eu-west-3.amazonaws.com,s3-object-lambda.eu-west-3.amazonaws.com,s3-website.eu-west-3.amazonaws.com,s3.dualstack.il-central-1.amazonaws.com,s3-accesspoint.dualstack.il-central-1.amazonaws.com,s3-website.dualstack.il-central-1.amazonaws.com,s3.il-central-1.amazonaws.com,s3-accesspoint.il-central-1.amazonaws.com,s3-object-lambda.il-central-1.amazonaws.com,s3-website.il-central-1.amazonaws.com,s3.dualstack.me-central-1.amazonaws.com,s3-accesspoint.dualstack.me-central-1.amazonaws.com,s3-website.dualstack.me-central-1.amazonaws.com,s3.me-central-1.amazonaws.com,s3-accesspoint.me-central-1.amazonaws.com,s3-object-lambda.me-central-1.amazonaws.com,s3-website.me-central-1.amazonaws.com,s3.dualstack.me-south-1.amazonaws.com,s3-accesspoint.dualstack.me-south-1.amazonaws.com,s3.me-south-1.amazonaws.com,s3-accesspoint.me-south-1.amazonaws.com,s3-object-lambda.me-south-1.amazonaws.com,s3-website.me-south-1.amazonaws.com,s3.amazonaws.com,s3-1.amazonaws.com,s3-ap-east-1.amazonaws.com,s3-ap-northeast-1.amazonaws.com,s3-ap-northeast-2.amazonaws.com,s3-ap-northeast-3.amazonaws.com,s3-ap-south-1.amazonaws.com,s3-ap-southeast-1.amazonaws.com,s3-ap-southeast-2.amazonaws.com,s3-ca-central-1.amazonaws.com,s3-eu-central-1.amazonaws.com,s3-eu-north-1.amazonaws.com,s3-eu-west-1.amazonaws.com,s3-eu-west-2.amazonaws.com,s3-eu-west-3.amazonaws.com,s3-external-1.amazonaws.com,s3-fips-us-gov-east-1.amazonaws.com,s3-fips-us-gov-west-1.amazonaws.com,mrap.accesspoint.s3-global.amazonaws.com,s3-me-south-1.amazonaws.com,s3-sa-east-1.amazonaws.com,s3-us-east-2.amazonaws.com,s3-us-gov-east-1.amazonaws.com,s3-us-gov-west-1.amazonaws.com,s3-us-west-1.amazonaws.com,s3-us-west-2.amazonaws.com,s3-website-ap-northeast-1.amazonaws.com,s3-website-ap-southeast-1.amazonaws.com,s3-website-ap-southeast-2.amazonaws.com,s3-website-eu-west-1.amazonaws.com,s3-website-sa-east-1.amazonaws.com,s3-website-us-east-1.amazonaws.com,s3-website-us-gov-west-1.amazonaws.com,s3-website-us-west-1.amazonaws.com,s3-website-us-west-2.amazonaws.com,s3.dualstack.sa-east-1.amazonaws.com,s3-accesspoint.dualstack.sa-east-1.amazonaws.com,s3-website.dualstack.sa-east-1.amazonaws.com,s3.sa-east-1.amazonaws.com,s3-accesspoint.sa-east-1.amazonaws.com,s3-object-lambda.sa-east-1.amazonaws.com,s3-website.sa-east-1.amazonaws.com,s3.dualstack.us-east-1.amazonaws.com,s3-accesspoint.dualstack.us-east-1.amazonaws.com,s3-accesspoint-fips.dualstack.us-east-1.amazonaws.com,s3-fips.dualstack.us-east-1.amazonaws.com,s3-website.dualstack.us-east-1.amazonaws.com,s3.us-east-1.amazonaws.com,s3-accesspoint.us-east-1.amazonaws.com,s3-accesspoint-fips.us-east-1.amazonaws.com,s3-deprecated.us-east-1.amazonaws.com,s3-fips.us-east-1.amazonaws.com,s3-object-lambda.us-east-1.amazonaws.com,s3-website.us-east-1.amazonaws.com,s3.dualstack.us-east-2.amazonaws.com,s3-accesspoint.dualstack.us-east-2.amazonaws.com,s3-accesspoint-fips.dualstack.us-east-2.amazonaws.com,s3-fips.dualstack.us-east-2.amazonaws.com,s3-website.dualstack.us-east-2.amazonaws.com,s3.us-east-2.amazonaws.com,s3-accesspoint.us-east-2.amazonaws.com,s3-accesspoint-fips.us-east-2.amazonaws.com,s3-deprecated.us-east-2.amazonaws.com,s3-fips.us-east-2.amazonaws.com,s3-object-lambda.us-east-2.amazonaws.com,s3-website.us-east-2.amazonaws.com,s3.dualstack.us-gov-east-1.amazonaws.com,s3-accesspoint.dualstack.us-gov-east-1.amazonaws.com,s3-accesspoint-fips.dualstack.us-gov-east-1.amazonaws.com,s3-fips.dualstack.us-gov-east-1.amazonaws.com,s3.us-gov-east-1.amazonaws.com,s3-accesspoint.us-gov-east-1.amazonaws.com,s3-accesspoint-fips.us-gov-east-1.amazonaws.com,s3-fips.us-gov-east-1.amazonaws.com,s3-object-lambda.us-gov-east-1.amazonaws.com,s3-website.us-gov-east-1.amazonaws.com,s3.dualstack.us-gov-west-1.amazonaws.com,s3-accesspoint.dualstack.us-gov-west-1.amazonaws.com,s3-accesspoint-fips.dualstack.us-gov-west-1.amazonaws.com,s3-fips.dualstack.us-gov-west-1.amazonaws.com,s3.us-gov-west-1.amazonaws.com,s3-accesspoint.us-gov-west-1.amazonaws.com,s3-accesspoint-fips.us-gov-west-1.amazonaws.com,s3-fips.us-gov-west-1.amazonaws.com,s3-object-lambda.us-gov-west-1.amazonaws.com,s3-website.us-gov-west-1.amazonaws.com,s3.dualstack.us-west-1.amazonaws.com,s3-accesspoint.dualstack.us-west-1.amazonaws.com,s3-accesspoint-fips.dualstack.us-west-1.amazonaws.com,s3-fips.dualstack.us-west-1.amazonaws.com,s3-website.dualstack.us-west-1.amazonaws.com,s3.us-west-1.amazonaws.com,s3-accesspoint.us-west-1.amazonaws.com,s3-accesspoint-fips.us-west-1.amazonaws.com,s3-fips.us-west-1.amazonaws.com,s3-object-lambda.us-west-1.amazonaws.com,s3-website.us-west-1.amazonaws.com,s3.dualstack.us-west-2.amazonaws.com,s3-accesspoint.dualstack.us-west-2.amazonaws.com,s3-accesspoint-fips.dualstack.us-west-2.amazonaws.com,s3-fips.dualstack.us-west-2.amazonaws.com,s3-website.dualstack.us-west-2.amazonaws.com,s3.us-west-2.amazonaws.com,s3-accesspoint.us-west-2.amazonaws.com,s3-accesspoint-fips.us-west-2.amazonaws.com,s3-deprecated.us-west-2.amazonaws.com,s3-fips.us-west-2.amazonaws.com,s3-object-lambda.us-west-2.amazonaws.com,s3-website.us-west-2.amazonaws.com,labeling.ap-northeast-1.sagemaker.aws,labeling.ap-northeast-2.sagemaker.aws,labeling.ap-south-1.sagemaker.aws,labeling.ap-southeast-1.sagemaker.aws,labeling.ap-southeast-2.sagemaker.aws,labeling.ca-central-1.sagemaker.aws,labeling.eu-central-1.sagemaker.aws,labeling.eu-west-1.sagemaker.aws,labeling.eu-west-2.sagemaker.aws,labeling.us-east-1.sagemaker.aws,labeling.us-east-2.sagemaker.aws,labeling.us-west-2.sagemaker.aws,notebook.af-south-1.sagemaker.aws,notebook.ap-east-1.sagemaker.aws,notebook.ap-northeast-1.sagemaker.aws,notebook.ap-northeast-2.sagemaker.aws,notebook.ap-northeast-3.sagemaker.aws,notebook.ap-south-1.sagemaker.aws,notebook.ap-south-2.sagemaker.aws,notebook.ap-southeast-1.sagemaker.aws,notebook.ap-southeast-2.sagemaker.aws,notebook.ap-southeast-3.sagemaker.aws,notebook.ap-southeast-4.sagemaker.aws,notebook.ca-central-1.sagemaker.aws,notebook-fips.ca-central-1.sagemaker.aws,notebook.ca-west-1.sagemaker.aws,notebook-fips.ca-west-1.sagemaker.aws,notebook.eu-central-1.sagemaker.aws,notebook.eu-central-2.sagemaker.aws,notebook.eu-north-1.sagemaker.aws,notebook.eu-south-1.sagemaker.aws,notebook.eu-south-2.sagemaker.aws,notebook.eu-west-1.sagemaker.aws,notebook.eu-west-2.sagemaker.aws,notebook.eu-west-3.sagemaker.aws,notebook.il-central-1.sagemaker.aws,notebook.me-central-1.sagemaker.aws,notebook.me-south-1.sagemaker.aws,notebook.sa-east-1.sagemaker.aws,notebook.us-east-1.sagemaker.aws,notebook-fips.us-east-1.sagemaker.aws,notebook.us-east-2.sagemaker.aws,notebook-fips.us-east-2.sagemaker.aws,notebook.us-gov-east-1.sagemaker.aws,notebook-fips.us-gov-east-1.sagemaker.aws,notebook.us-gov-west-1.sagemaker.aws,notebook-fips.us-gov-west-1.sagemaker.aws,notebook.us-west-1.sagemaker.aws,notebook-fips.us-west-1.sagemaker.aws,notebook.us-west-2.sagemaker.aws,notebook-fips.us-west-2.sagemaker.aws,notebook.cn-north-1.sagemaker.com.cn,notebook.cn-northwest-1.sagemaker.com.cn,studio.af-south-1.sagemaker.aws,studio.ap-east-1.sagemaker.aws,studio.ap-northeast-1.sagemaker.aws,studio.ap-northeast-2.sagemaker.aws,studio.ap-northeast-3.sagemaker.aws,studio.ap-south-1.sagemaker.aws,studio.ap-southeast-1.sagemaker.aws,studio.ap-southeast-2.sagemaker.aws,studio.ap-southeast-3.sagemaker.aws,studio.ca-central-1.sagemaker.aws,studio.eu-central-1.sagemaker.aws,studio.eu-north-1.sagemaker.aws,studio.eu-south-1.sagemaker.aws,studio.eu-south-2.sagemaker.aws,studio.eu-west-1.sagemaker.aws,studio.eu-west-2.sagemaker.aws,studio.eu-west-3.sagemaker.aws,studio.il-central-1.sagemaker.aws,studio.me-central-1.sagemaker.aws,studio.me-south-1.sagemaker.aws,studio.sa-east-1.sagemaker.aws,studio.us-east-1.sagemaker.aws,studio.us-east-2.sagemaker.aws,studio.us-gov-east-1.sagemaker.aws,studio-fips.us-gov-east-1.sagemaker.aws,studio.us-gov-west-1.sagemaker.aws,studio-fips.us-gov-west-1.sagemaker.aws,studio.us-west-1.sagemaker.aws,studio.us-west-2.sagemaker.aws,studio.cn-north-1.sagemaker.com.cn,studio.cn-northwest-1.sagemaker.com.cn,*.experiments.sagemaker.aws,analytics-gateway.ap-northeast-1.amazonaws.com,analytics-gateway.ap-northeast-2.amazonaws.com,analytics-gateway.ap-south-1.amazonaws.com,analytics-gateway.ap-southeast-1.amazonaws.com,analytics-gateway.ap-southeast-2.amazonaws.com,analytics-gateway.eu-central-1.amazonaws.com,analytics-gateway.eu-west-1.amazonaws.com,analytics-gateway.us-east-1.amazonaws.com,analytics-gateway.us-east-2.amazonaws.com,analytics-gateway.us-west-2.amazonaws.com,amplifyapp.com,*.awsapprunner.com,webview-assets.aws-cloud9.af-south-1.amazonaws.com,vfs.cloud9.af-south-1.amazonaws.com,webview-assets.cloud9.af-south-1.amazonaws.com,webview-assets.aws-cloud9.ap-east-1.amazonaws.com,vfs.cloud9.ap-east-1.amazonaws.com,webview-assets.cloud9.ap-east-1.amazonaws.com,webview-assets.aws-cloud9.ap-northeast-1.amazonaws.com,vfs.cloud9.ap-northeast-1.amazonaws.com,webview-assets.cloud9.ap-northeast-1.amazonaws.com,webview-assets.aws-cloud9.ap-northeast-2.amazonaws.com,vfs.cloud9.ap-northeast-2.amazonaws.com,webview-assets.cloud9.ap-northeast-2.amazonaws.com,webview-assets.aws-cloud9.ap-northeast-3.amazonaws.com,vfs.cloud9.ap-northeast-3.amazonaws.com,webview-assets.cloud9.ap-northeast-3.amazonaws.com,webview-assets.aws-cloud9.ap-south-1.amazonaws.com,vfs.cloud9.ap-south-1.amazonaws.com,webview-assets.cloud9.ap-south-1.amazonaws.com,webview-assets.aws-cloud9.ap-southeast-1.amazonaws.com,vfs.cloud9.ap-southeast-1.amazonaws.com,webview-assets.cloud9.ap-southeast-1.amazonaws.com,webview-assets.aws-cloud9.ap-southeast-2.amazonaws.com,vfs.cloud9.ap-southeast-2.amazonaws.com,webview-assets.cloud9.ap-southeast-2.amazonaws.com,webview-assets.aws-cloud9.ca-central-1.amazonaws.com,vfs.cloud9.ca-central-1.amazonaws.com,webview-assets.cloud9.ca-central-1.amazonaws.com,webview-assets.aws-cloud9.eu-central-1.amazonaws.com,vfs.cloud9.eu-central-1.amazonaws.com,webview-assets.cloud9.eu-central-1.amazonaws.com,webview-assets.aws-cloud9.eu-north-1.amazonaws.com,vfs.cloud9.eu-north-1.amazonaws.com,webview-assets.cloud9.eu-north-1.amazonaws.com,webview-assets.aws-cloud9.eu-south-1.amazonaws.com,vfs.cloud9.eu-south-1.amazonaws.com,webview-assets.cloud9.eu-south-1.amazonaws.com,webview-assets.aws-cloud9.eu-west-1.amazonaws.com,vfs.cloud9.eu-west-1.amazonaws.com,webview-assets.cloud9.eu-west-1.amazonaws.com,webview-assets.aws-cloud9.eu-west-2.amazonaws.com,vfs.cloud9.eu-west-2.amazonaws.com,webview-assets.cloud9.eu-west-2.amazonaws.com,webview-assets.aws-cloud9.eu-west-3.amazonaws.com,vfs.cloud9.eu-west-3.amazonaws.com,webview-assets.cloud9.eu-west-3.amazonaws.com,webview-assets.aws-cloud9.il-central-1.amazonaws.com,vfs.cloud9.il-central-1.amazonaws.com,webview-assets.aws-cloud9.me-south-1.amazonaws.com,vfs.cloud9.me-south-1.amazonaws.com,webview-assets.cloud9.me-south-1.amazonaws.com,webview-assets.aws-cloud9.sa-east-1.amazonaws.com,vfs.cloud9.sa-east-1.amazonaws.com,webview-assets.cloud9.sa-east-1.amazonaws.com,webview-assets.aws-cloud9.us-east-1.amazonaws.com,vfs.cloud9.us-east-1.amazonaws.com,webview-assets.cloud9.us-east-1.amazonaws.com,webview-assets.aws-cloud9.us-east-2.amazonaws.com,vfs.cloud9.us-east-2.amazonaws.com,webview-assets.cloud9.us-east-2.amazonaws.com,webview-assets.aws-cloud9.us-west-1.amazonaws.com,vfs.cloud9.us-west-1.amazonaws.com,webview-assets.cloud9.us-west-1.amazonaws.com,webview-assets.aws-cloud9.us-west-2.amazonaws.com,vfs.cloud9.us-west-2.amazonaws.com,webview-assets.cloud9.us-west-2.amazonaws.com,awsapps.com,cn-north-1.eb.amazonaws.com.cn,cn-northwest-1.eb.amazonaws.com.cn,elasticbeanstalk.com,af-south-1.elasticbeanstalk.com,ap-east-1.elasticbeanstalk.com,ap-northeast-1.elasticbeanstalk.com,ap-northeast-2.elasticbeanstalk.com,ap-northeast-3.elasticbeanstalk.com,ap-south-1.elasticbeanstalk.com,ap-southeast-1.elasticbeanstalk.com,ap-southeast-2.elasticbeanstalk.com,ap-southeast-3.elasticbeanstalk.com,ca-central-1.elasticbeanstalk.com,eu-central-1.elasticbeanstalk.com,eu-north-1.elasticbeanstalk.com,eu-south-1.elasticbeanstalk.com,eu-west-1.elasticbeanstalk.com,eu-west-2.elasticbeanstalk.com,eu-west-3.elasticbeanstalk.com,il-central-1.elasticbeanstalk.com,me-south-1.elasticbeanstalk.com,sa-east-1.elasticbeanstalk.com,us-east-1.elasticbeanstalk.com,us-east-2.elasticbeanstalk.com,us-gov-east-1.elasticbeanstalk.com,us-gov-west-1.elasticbeanstalk.com,us-west-1.elasticbeanstalk.com,us-west-2.elasticbeanstalk.com,*.elb.amazonaws.com.cn,*.elb.amazonaws.com,awsglobalaccelerator.com,*.private.repost.aws,eero.online,eero-stage.online,apigee.io,panel.dev,siiites.com,appspacehosted.com,appspaceusercontent.com,appudo.net,on-aptible.com,f5.si,arvanedge.ir,user.aseinet.ne.jp,gv.vc,d.gv.vc,user.party.eus,pimienta.org,poivron.org,potager.org,sweetpepper.org,myasustor.com,cdn.prod.atlassian-dev.net,translated.page,myfritz.link,myfritz.net,onavstack.net,*.awdev.ca,*.advisor.ws,ecommerce-shop.pl,b-data.io,balena-devices.com,base.ec,official.ec,buyshop.jp,fashionstore.jp,handcrafted.jp,kawaiishop.jp,supersale.jp,theshop.jp,shopselect.net,base.shop,beagleboard.io,*.beget.app,pages.gay,bnr.la,bitbucket.io,blackbaudcdn.net,of.je,bluebite.io,boomla.net,boutir.com,boxfuse.io,square7.ch,bplaced.com,bplaced.de,square7.de,bplaced.net,square7.net,*.s.brave.io,shop.brendly.hr,shop.brendly.rs,browsersafetymark.io,radio.am,radio.fm,uk0.bigv.io,dh.bytemark.co.uk,vm.bytemark.co.uk,cafjs.com,canva-apps.cn,*.my.canvasite.cn,canva-apps.com,*.my.canva.site,drr.ac,uwu.ai,carrd.co,crd.co,ju.mp,api.gov.uk,cdn77-storage.com,rsc.contentproxy9.cz,r.cdn77.net,cdn77-ssl.net,c.cdn77.org,rsc.cdn77.org,ssl.origin.cdn77-secure.org,za.bz,br.com,cn.com,de.com,eu.com,jpn.com,mex.com,ru.com,sa.com,uk.com,us.com,za.com,com.de,gb.net,hu.net,jp.net,se.net,uk.net,ae.org,com.se,cx.ua,discourse.group,discourse.team,clerk.app,clerkstage.app,*.lcl.dev,*.lclstage.dev,*.stg.dev,*.stgstage.dev,cleverapps.cc,*.services.clever-cloud.com,cleverapps.io,cleverapps.tech,clickrising.net,cloudns.asia,cloudns.be,cloud-ip.biz,cloudns.biz,cloudns.cc,cloudns.ch,cloudns.cl,cloudns.club,dnsabr.com,ip-ddns.com,cloudns.cx,cloudns.eu,cloudns.in,cloudns.info,ddns-ip.net,dns-cloud.net,dns-dynamic.net,cloudns.nz,cloudns.org,ip-dynamic.org,cloudns.ph,cloudns.pro,cloudns.pw,cloudns.us,c66.me,cloud66.ws,cloud66.zone,jdevcloud.com,wpdevcloud.com,cloudaccess.host,freesite.host,cloudaccess.net,*.cloudera.site,cf-ipfs.com,cloudflare-ipfs.com,trycloudflare.com,pages.dev,r2.dev,workers.dev,cloudflare.net,cdn.cloudflare.net,cdn.cloudflareanycast.net,cdn.cloudflarecn.net,cdn.cloudflareglobal.net,cust.cloudscale.ch,objects.lpg.cloudscale.ch,objects.rma.cloudscale.ch,wnext.app,cnpy.gdn,*.otap.co,co.ca,co.com,codeberg.page,csb.app,preview.csb.app,co.nl,co.no,webhosting.be,hosting-cluster.nl,ctfcloud.net,convex.site,ac.ru,edu.ru,gov.ru,int.ru,mil.ru,test.ru,dyn.cosidns.de,dnsupdater.de,dynamisches-dns.de,internet-dns.de,l-o-g-i-n.de,dynamic-dns.info,feste-ip.net,knx-server.net,static-access.net,craft.me,realm.cz,on.crisp.email,*.cryptonomic.net,curv.dev,cfolks.pl,cyon.link,cyon.site,platform0.app,fnwk.site,folionetwork.site,biz.dk,co.dk,firm.dk,reg.dk,store.dk,dyndns.dappnode.io,builtwithdark.com,darklang.io,demo.datadetect.com,instance.datadetect.com,edgestack.me,dattolocal.com,dattorelay.com,dattoweb.com,mydatto.com,dattolocal.net,mydatto.net,ddnss.de,dyn.ddnss.de,dyndns.ddnss.de,dyn-ip24.de,dyndns1.de,home-webserver.de,dyn.home-webserver.de,myhome-server.de,ddnss.org,debian.net,definima.io,definima.net,deno.dev,deno-staging.dev,dedyn.io,deta.app,deta.dev,dfirma.pl,dkonto.pl,you2.pl,ondigitalocean.app,*.digitaloceanspaces.com,us.kg,rss.my.id,diher.solutions,discordsays.com,discordsez.com,jozi.biz,dnshome.de,online.th,shop.th,drayddns.com,shoparena.pl,dreamhosters.com,durumis.com,mydrobo.com,drud.io,drud.us,duckdns.org,dy.fi,tunk.org,dyndns.biz,for-better.biz,for-more.biz,for-some.biz,for-the.biz,selfip.biz,webhop.biz,ftpaccess.cc,game-server.cc,myphotos.cc,scrapping.cc,blogdns.com,cechire.com,dnsalias.com,dnsdojo.com,doesntexist.com,dontexist.com,doomdns.com,dyn-o-saur.com,dynalias.com,dyndns-at-home.com,dyndns-at-work.com,dyndns-blog.com,dyndns-free.com,dyndns-home.com,dyndns-ip.com,dyndns-mail.com,dyndns-office.com,dyndns-pics.com,dyndns-remote.com,dyndns-server.com,dyndns-web.com,dyndns-wiki.com,dyndns-work.com,est-a-la-maison.com,est-a-la-masion.com,est-le-patron.com,est-mon-blogueur.com,from-ak.com,from-al.com,from-ar.com,from-ca.com,from-ct.com,from-dc.com,from-de.com,from-fl.com,from-ga.com,from-hi.com,from-ia.com,from-id.com,from-il.com,from-in.com,from-ks.com,from-ky.com,from-ma.com,from-md.com,from-mi.com,from-mn.com,from-mo.com,from-ms.com,from-mt.com,from-nc.com,from-nd.com,from-ne.com,from-nh.com,from-nj.com,from-nm.com,from-nv.com,from-oh.com,from-ok.com,from-or.com,from-pa.com,from-pr.com,from-ri.com,from-sc.com,from-sd.com,from-tn.com,from-tx.com,from-ut.com,from-va.com,from-vt.com,from-wa.com,from-wi.com,from-wv.com,from-wy.com,getmyip.com,gotdns.com,hobby-site.com,homelinux.com,homeunix.com,iamallama.com,is-a-anarchist.com,is-a-blogger.com,is-a-bookkeeper.com,is-a-bulls-fan.com,is-a-caterer.com,is-a-chef.com,is-a-conservative.com,is-a-cpa.com,is-a-cubicle-slave.com,is-a-democrat.com,is-a-designer.com,is-a-doctor.com,is-a-financialadvisor.com,is-a-geek.com,is-a-green.com,is-a-guru.com,is-a-hard-worker.com,is-a-hunter.com,is-a-landscaper.com,is-a-lawyer.com,is-a-liberal.com,is-a-libertarian.com,is-a-llama.com,is-a-musician.com,is-a-nascarfan.com,is-a-nurse.com,is-a-painter.com,is-a-personaltrainer.com,is-a-photographer.com,is-a-player.com,is-a-republican.com,is-a-rockstar.com,is-a-socialist.com,is-a-student.com,is-a-teacher.com,is-a-techie.com,is-a-therapist.com,is-an-accountant.com,is-an-actor.com,is-an-actress.com,is-an-anarchist.com,is-an-artist.com,is-an-engineer.com,is-an-entertainer.com,is-certified.com,is-gone.com,is-into-anime.com,is-into-cars.com,is-into-cartoons.com,is-into-games.com,is-leet.com,is-not-certified.com,is-slick.com,is-uberleet.com,is-with-theband.com,isa-geek.com,isa-hockeynut.com,issmarterthanyou.com,likes-pie.com,likescandy.com,neat-url.com,saves-the-whales.com,selfip.com,sells-for-less.com,sells-for-u.com,servebbs.com,simple-url.com,space-to-rent.com,teaches-yoga.com,writesthisblog.com,ath.cx,fuettertdasnetz.de,isteingeek.de,istmein.de,lebtimnetz.de,leitungsen.de,traeumtgerade.de,barrel-of-knowledge.info,barrell-of-knowledge.info,dyndns.info,for-our.info,groks-the.info,groks-this.info,here-for-more.info,knowsitall.info,selfip.info,webhop.info,forgot.her.name,forgot.his.name,at-band-camp.net,blogdns.net,broke-it.net,buyshouses.net,dnsalias.net,dnsdojo.net,does-it.net,dontexist.net,dynalias.net,dynathome.net,endofinternet.net,from-az.net,from-co.net,from-la.net,from-ny.net,gets-it.net,ham-radio-op.net,homeftp.net,homeip.net,homelinux.net,homeunix.net,in-the-band.net,is-a-chef.net,is-a-geek.net,isa-geek.net,kicks-ass.net,office-on-the.net,podzone.net,scrapper-site.net,selfip.net,sells-it.net,servebbs.net,serveftp.net,thruhere.net,webhop.net,merseine.nu,mine.nu,shacknet.nu,blogdns.org,blogsite.org,boldlygoingnowhere.org,dnsalias.org,dnsdojo.org,doesntexist.org,dontexist.org,doomdns.org,dvrdns.org,dynalias.org,dyndns.org,go.dyndns.org,home.dyndns.org,endofinternet.org,endoftheinternet.org,from-me.org,game-host.org,gotdns.org,hobby-site.org,homedns.org,homeftp.org,homelinux.org,homeunix.org,is-a-bruinsfan.org,is-a-candidate.org,is-a-celticsfan.org,is-a-chef.org,is-a-geek.org,is-a-knight.org,is-a-linux-user.org,is-a-patsfan.org,is-a-soxfan.org,is-found.org,is-lost.org,is-saved.org,is-very-bad.org,is-very-evil.org,is-very-good.org,is-very-nice.org,is-very-sweet.org,isa-geek.org,kicks-ass.org,misconfused.org,podzone.org,readmyblog.org,selfip.org,sellsyourhome.org,servebbs.org,serveftp.org,servegame.org,stuff-4-sale.org,webhop.org,better-than.tv,dyndns.tv,on-the-web.tv,worse-than.tv,is-by.us,land-4-sale.us,stuff-4-sale.us,dyndns.ws,mypets.ws,ddnsfree.com,ddnsgeek.com,giize.com,gleeze.com,kozow.com,loseyourip.com,ooguy.com,theworkpc.com,casacam.net,dynu.net,accesscam.org,camdvr.org,freeddns.org,mywire.org,webredirect.org,myddns.rocks,dynv6.net,e4.cz,easypanel.app,easypanel.host,*.ewp.live,twmail.cc,twmail.net,twmail.org,mymailer.com.tw,url.tw,at.emf.camp,rt.ht,elementor.cloud,elementor.cool,en-root.fr,mytuleap.com,tuleap-partners.com,encr.app,encoreapi.com,eu.encoway.cloud,eu.org,al.eu.org,asso.eu.org,at.eu.org,au.eu.org,be.eu.org,bg.eu.org,ca.eu.org,cd.eu.org,ch.eu.org,cn.eu.org,cy.eu.org,cz.eu.org,de.eu.org,dk.eu.org,edu.eu.org,ee.eu.org,es.eu.org,fi.eu.org,fr.eu.org,gr.eu.org,hr.eu.org,hu.eu.org,ie.eu.org,il.eu.org,in.eu.org,int.eu.org,is.eu.org,it.eu.org,jp.eu.org,kr.eu.org,lt.eu.org,lu.eu.org,lv.eu.org,me.eu.org,mk.eu.org,mt.eu.org,my.eu.org,net.eu.org,ng.eu.org,nl.eu.org,no.eu.org,nz.eu.org,pl.eu.org,pt.eu.org,ro.eu.org,ru.eu.org,se.eu.org,si.eu.org,sk.eu.org,tr.eu.org,uk.eu.org,us.eu.org,eurodir.ru,eu-1.evennode.com,eu-2.evennode.com,eu-3.evennode.com,eu-4.evennode.com,us-1.evennode.com,us-2.evennode.com,us-3.evennode.com,us-4.evennode.com,relay.evervault.app,relay.evervault.dev,expo.app,staging.expo.app,onfabrica.com,ru.net,adygeya.ru,bashkiria.ru,bir.ru,cbg.ru,com.ru,dagestan.ru,grozny.ru,kalmykia.ru,kustanai.ru,marine.ru,mordovia.ru,msk.ru,mytis.ru,nalchik.ru,nov.ru,pyatigorsk.ru,spb.ru,vladikavkaz.ru,vladimir.ru,abkhazia.su,adygeya.su,aktyubinsk.su,arkhangelsk.su,armenia.su,ashgabad.su,azerbaijan.su,balashov.su,bashkiria.su,bryansk.su,bukhara.su,chimkent.su,dagestan.su,east-kazakhstan.su,exnet.su,georgia.su,grozny.su,ivanovo.su,jambyl.su,kalmykia.su,kaluga.su,karacol.su,karaganda.su,karelia.su,khakassia.su,krasnodar.su,kurgan.su,kustanai.su,lenug.su,mangyshlak.su,mordovia.su,msk.su,murmansk.su,nalchik.su,navoi.su,north-kazakhstan.su,nov.su,obninsk.su,penza.su,pokrovsk.su,sochi.su,spb.su,tashkent.su,termez.su,togliatti.su,troitsk.su,tselinograd.su,tula.su,tuva.su,vladikavkaz.su,vladimir.su,vologda.su,channelsdvr.net,u.channelsdvr.net,edgecompute.app,fastly-edge.com,fastly-terrarium.com,freetls.fastly.net,map.fastly.net,a.prod.fastly.net,global.prod.fastly.net,a.ssl.fastly.net,b.ssl.fastly.net,global.ssl.fastly.net,fastlylb.net,map.fastlylb.net,*.user.fm,fastvps-server.com,fastvps.host,myfast.host,fastvps.site,myfast.space,conn.uk,copro.uk,hosp.uk,fedorainfracloud.org,fedorapeople.org,cloud.fedoraproject.org,app.os.fedoraproject.org,app.os.stg.fedoraproject.org,mydobiss.com,fh-muenster.io,filegear.me,firebaseapp.com,fldrv.com,flutterflow.app,fly.dev,shw.io,edgeapp.net,forgeblocks.com,id.forgerock.io,framer.ai,framer.app,framercanvas.com,framer.media,framer.photos,framer.website,framer.wiki,0e.vc,freebox-os.com,freeboxos.com,fbx-os.fr,fbxos.fr,freebox-os.fr,freeboxos.fr,freedesktop.org,freemyip.com,*.frusky.de,wien.funkfeuer.at,daemon.asia,dix.asia,mydns.bz,0am.jp,0g0.jp,0j0.jp,0t0.jp,mydns.jp,pgw.jp,wjg.jp,keyword-on.net,live-on.net,server-on.net,mydns.tw,mydns.vc,*.futurecms.at,*.ex.futurecms.at,*.in.futurecms.at,futurehosting.at,futuremailing.at,*.ex.ortsinfo.at,*.kunden.ortsinfo.at,*.statics.cloud,aliases121.com,campaign.gov.uk,service.gov.uk,independent-commission.uk,independent-inquest.uk,independent-inquiry.uk,independent-panel.uk,independent-review.uk,public-inquiry.uk,royal-commission.uk,gehirn.ne.jp,usercontent.jp,gentapps.com,gentlentapis.com,lab.ms,cdn-edges.net,localcert.net,localhostcert.net,gsj.bz,githubusercontent.com,githubpreview.dev,github.io,gitlab.io,gitapp.si,gitpage.si,glitch.me,nog.community,co.ro,shop.ro,lolipop.io,angry.jp,babyblue.jp,babymilk.jp,backdrop.jp,bambina.jp,bitter.jp,blush.jp,boo.jp,boy.jp,boyfriend.jp,but.jp,candypop.jp,capoo.jp,catfood.jp,cheap.jp,chicappa.jp,chillout.jp,chips.jp,chowder.jp,chu.jp,ciao.jp,cocotte.jp,coolblog.jp,cranky.jp,cutegirl.jp,daa.jp,deca.jp,deci.jp,digick.jp,egoism.jp,fakefur.jp,fem.jp,flier.jp,floppy.jp,fool.jp,frenchkiss.jp,girlfriend.jp,girly.jp,gloomy.jp,gonna.jp,greater.jp,hacca.jp,heavy.jp,her.jp,hiho.jp,hippy.jp,holy.jp,hungry.jp,icurus.jp,itigo.jp,jellybean.jp,kikirara.jp,kill.jp,kilo.jp,kuron.jp,littlestar.jp,lolipopmc.jp,lolitapunk.jp,lomo.jp,lovepop.jp,lovesick.jp,main.jp,mods.jp,mond.jp,mongolian.jp,moo.jp,namaste.jp,nikita.jp,nobushi.jp,noor.jp,oops.jp,parallel.jp,parasite.jp,pecori.jp,peewee.jp,penne.jp,pepper.jp,perma.jp,pigboat.jp,pinoko.jp,punyu.jp,pupu.jp,pussycat.jp,pya.jp,raindrop.jp,readymade.jp,sadist.jp,schoolbus.jp,secret.jp,staba.jp,stripper.jp,sub.jp,sunnyday.jp,thick.jp,tonkotsu.jp,under.jp,upper.jp,velvet.jp,verse.jp,versus.jp,vivian.jp,watson.jp,weblike.jp,whitesnow.jp,zombie.jp,heteml.net,graphic.design,goip.de,blogspot.ae,blogspot.al,blogspot.am,*.hosted.app,*.run.app,web.app,blogspot.com.ar,blogspot.co.at,blogspot.com.au,blogspot.ba,blogspot.be,blogspot.bg,blogspot.bj,blogspot.com.br,blogspot.com.by,blogspot.ca,blogspot.cf,blogspot.ch,blogspot.cl,blogspot.com.co,*.0emm.com,appspot.com,*.r.appspot.com,blogspot.com,codespot.com,googleapis.com,googlecode.com,pagespeedmobilizer.com,withgoogle.com,withyoutube.com,blogspot.cv,blogspot.com.cy,blogspot.cz,blogspot.de,*.gateway.dev,blogspot.dk,blogspot.com.ee,blogspot.com.eg,blogspot.com.es,blogspot.fi,blogspot.fr,cloud.goog,translate.goog,*.usercontent.goog,blogspot.gr,blogspot.hk,blogspot.hr,blogspot.hu,blogspot.co.id,blogspot.ie,blogspot.co.il,blogspot.in,blogspot.is,blogspot.it,blogspot.jp,blogspot.co.ke,blogspot.kr,blogspot.li,blogspot.lt,blogspot.lu,blogspot.md,blogspot.mk,blogspot.com.mt,blogspot.mx,blogspot.my,cloudfunctions.net,blogspot.com.ng,blogspot.nl,blogspot.no,blogspot.co.nz,blogspot.pe,blogspot.pt,blogspot.qa,blogspot.re,blogspot.ro,blogspot.rs,blogspot.ru,blogspot.se,blogspot.sg,blogspot.si,blogspot.sk,blogspot.sn,blogspot.td,blogspot.com.tr,blogspot.tw,blogspot.ug,blogspot.co.uk,blogspot.com.uy,blogspot.vn,blogspot.co.za,goupile.fr,pymnt.uk,cloudapps.digital,london.cloudapps.digital,gov.nl,grafana-dev.net,grayjayleagues.com,günstigbestellen.de,günstigliefern.de,fin.ci,free.hr,caa.li,ua.rs,conf.se,häkkinen.fi,hrsn.dev,hashbang.sh,hasura.app,hasura-app.io,hatenablog.com,hatenadiary.com,hateblo.jp,hatenablog.jp,hatenadiary.jp,hatenadiary.org,pages.it.hs-heilbronn.de,pages-research.it.hs-heilbronn.de,heiyu.space,helioho.st,heliohost.us,hepforge.org,herokuapp.com,herokussl.com,heyflow.page,heyflow.site,ravendb.cloud,ravendb.community,development.run,ravendb.run,homesklep.pl,*.kin.one,*.id.pub,*.kin.pub,secaas.hk,hoplix.shop,orx.biz,biz.gl,biz.ng,co.biz.ng,dl.biz.ng,go.biz.ng,lg.biz.ng,on.biz.ng,col.ng,firm.ng,gen.ng,ltd.ng,ngo.ng,plc.ng,ie.ua,hostyhosting.io,hf.space,static.hf.space,hypernode.io,iobb.net,co.cz,*.moonscale.io,moonscale.net,gr.com,iki.fi,ibxos.it,iliadboxos.it,smushcdn.com,wphostedmail.com,wpmucdn.com,tempurl.host,wpmudev.host,dyn-berlin.de,in-berlin.de,in-brb.de,in-butter.de,in-dsl.de,in-vpn.de,in-dsl.net,in-vpn.net,in-dsl.org,in-vpn.org,biz.at,info.at,info.cx,ac.leg.br,al.leg.br,am.leg.br,ap.leg.br,ba.leg.br,ce.leg.br,df.leg.br,es.leg.br,go.leg.br,ma.leg.br,mg.leg.br,ms.leg.br,mt.leg.br,pa.leg.br,pb.leg.br,pe.leg.br,pi.leg.br,pr.leg.br,rj.leg.br,rn.leg.br,ro.leg.br,rr.leg.br,rs.leg.br,sc.leg.br,se.leg.br,sp.leg.br,to.leg.br,pixolino.com,na4u.ru,apps-1and1.com,live-website.com,apps-1and1.net,websitebuilder.online,app-ionos.space,iopsys.se,*.dweb.link,ipifony.net,ir.md,is-a-good.dev,is-a.dev,iservschule.de,mein-iserv.de,schulplattform.de,schulserver.de,test-iserv.de,iserv.dev,mel.cloudlets.com.au,cloud.interhostsolutions.be,alp1.ae.flow.ch,appengine.flow.ch,es-1.axarnet.cloud,diadem.cloud,vip.jelastic.cloud,jele.cloud,it1.eur.aruba.jenv-aruba.cloud,it1.jenv-aruba.cloud,keliweb.cloud,cs.keliweb.cloud,oxa.cloud,tn.oxa.cloud,uk.oxa.cloud,primetel.cloud,uk.primetel.cloud,ca.reclaim.cloud,uk.reclaim.cloud,us.reclaim.cloud,ch.trendhosting.cloud,de.trendhosting.cloud,jele.club,dopaas.com,paas.hosted-by-previder.com,rag-cloud.hosteur.com,rag-cloud-ch.hosteur.com,jcloud.ik-server.com,jcloud-ver-jpc.ik-server.com,demo.jelastic.com,paas.massivegrid.com,jed.wafaicloud.com,ryd.wafaicloud.com,j.scaleforce.com.cy,jelastic.dogado.eu,fi.cloudplatform.fi,demo.datacenter.fi,paas.datacenter.fi,jele.host,mircloud.host,paas.beebyte.io,sekd1.beebyteapp.io,jele.io,jc.neen.it,jcloud.kz,cloudjiffy.net,fra1-de.cloudjiffy.net,west1-us.cloudjiffy.net,jls-sto1.elastx.net,jls-sto2.elastx.net,jls-sto3.elastx.net,fr-1.paas.massivegrid.net,lon-1.paas.massivegrid.net,lon-2.paas.massivegrid.net,ny-1.paas.massivegrid.net,ny-2.paas.massivegrid.net,sg-1.paas.massivegrid.net,jelastic.saveincloud.net,nordeste-idc.saveincloud.net,j.scaleforce.net,sdscloud.pl,unicloud.pl,mircloud.ru,enscaled.sg,jele.site,jelastic.team,orangecloud.tn,j.layershift.co.uk,phx.enscaled.us,mircloud.us,myjino.ru,*.hosting.myjino.ru,*.landing.myjino.ru,*.spectrum.myjino.ru,*.vps.myjino.ru,jotelulu.cloud,webadorsite.com,jouwweb.site,*.cns.joyent.com,*.triton.zone,js.org,kaas.gg,khplay.nl,kapsi.fi,ezproxy.kuleuven.be,kuleuven.cloud,keymachine.de,kinghost.net,uni5.net,knightpoint.systems,koobin.events,webthings.io,krellian.net,oya.to,git-repos.de,lcube-server.de,svn-repos.de,leadpages.co,lpages.co,lpusercontent.com,lelux.site,libp2p.direct,runcontainers.dev,co.business,co.education,co.events,co.financial,co.network,co.place,co.technology,linkyard-cloud.ch,linkyard.cloud,members.linode.com,*.nodebalancer.linode.com,*.linodeobjects.com,ip.linodeusercontent.com,we.bs,filegear-sg.me,ggff.net,*.user.localcert.dev,lodz.pl,pabianice.pl,plock.pl,sieradz.pl,skierniewice.pl,zgierz.pl,loginline.app,loginline.dev,loginline.io,loginline.services,loginline.site,lohmus.me,servers.run,krasnik.pl,leczna.pl,lubartow.pl,lublin.pl,poniatowa.pl,swidnik.pl,glug.org.uk,lug.org.uk,lugs.org.uk,barsy.bg,barsy.club,barsycenter.com,barsyonline.com,barsy.de,barsy.dev,barsy.eu,barsy.gr,barsy.in,barsy.info,barsy.io,barsy.me,barsy.menu,barsyonline.menu,barsy.mobi,barsy.net,barsy.online,barsy.org,barsy.pro,barsy.pub,barsy.ro,barsy.rs,barsy.shop,barsyonline.shop,barsy.site,barsy.store,barsy.support,barsy.uk,barsy.co.uk,barsyonline.co.uk,*.magentosite.cloud,hb.cldmail.ru,matlab.cloud,modelscape.com,mwcloudnonprod.com,polyspace.com,mayfirst.info,mayfirst.org,mazeplay.com,mcdir.me,mcdir.ru,vps.mcdir.ru,mcpre.ru,mediatech.by,mediatech.dev,hra.health,medusajs.app,miniserver.com,memset.net,messerli.app,atmeta.com,apps.fbsbx.com,*.cloud.metacentrum.cz,custom.metacentrum.cz,flt.cloud.muni.cz,usr.cloud.muni.cz,meteorapp.com,eu.meteorapp.com,co.pl,*.azurecontainer.io,azure-api.net,azure-mobile.net,azureedge.net,azurefd.net,azurestaticapps.net,1.azurestaticapps.net,2.azurestaticapps.net,3.azurestaticapps.net,4.azurestaticapps.net,5.azurestaticapps.net,6.azurestaticapps.net,7.azurestaticapps.net,centralus.azurestaticapps.net,eastasia.azurestaticapps.net,eastus2.azurestaticapps.net,westeurope.azurestaticapps.net,westus2.azurestaticapps.net,azurewebsites.net,cloudapp.net,trafficmanager.net,blob.core.windows.net,servicebus.windows.net,routingthecloud.com,sn.mynetname.net,routingthecloud.net,routingthecloud.org,csx.cc,mydbserver.com,webspaceconfig.de,mittwald.info,mittwaldserver.info,typo3server.info,project.space,modx.dev,bmoattachments.org,net.ru,org.ru,pp.ru,hostedpi.com,caracal.mythic-beasts.com,customer.mythic-beasts.com,fentiger.mythic-beasts.com,lynx.mythic-beasts.com,ocelot.mythic-beasts.com,oncilla.mythic-beasts.com,onza.mythic-beasts.com,sphinx.mythic-beasts.com,vs.mythic-beasts.com,x.mythic-beasts.com,yali.mythic-beasts.com,cust.retrosnub.co.uk,ui.nabu.casa,cloud.nospamproxy.com,netfy.app,netlify.app,4u.com,nfshost.com,ipfs.nftstorage.link,ngo.us,ngrok.app,ngrok-free.app,ngrok.dev,ngrok-free.dev,ngrok.io,ap.ngrok.io,au.ngrok.io,eu.ngrok.io,in.ngrok.io,jp.ngrok.io,sa.ngrok.io,us.ngrok.io,ngrok.pizza,ngrok.pro,torun.pl,nh-serv.co.uk,nimsite.uk,mmafan.biz,myftp.biz,no-ip.biz,no-ip.ca,fantasyleague.cc,gotdns.ch,3utilities.com,blogsyte.com,ciscofreak.com,damnserver.com,ddnsking.com,ditchyourip.com,dnsiskinky.com,dynns.com,geekgalaxy.com,health-carereform.com,homesecuritymac.com,homesecuritypc.com,myactivedirectory.com,mysecuritycamera.com,myvnc.com,net-freaks.com,onthewifi.com,point2this.com,quicksytes.com,securitytactics.com,servebeer.com,servecounterstrike.com,serveexchange.com,serveftp.com,servegame.com,servehalflife.com,servehttp.com,servehumour.com,serveirc.com,servemp3.com,servep2p.com,servepics.com,servequake.com,servesarcasm.com,stufftoread.com,unusualperson.com,workisboring.com,dvrcam.info,ilovecollege.info,no-ip.info,brasilia.me,ddns.me,dnsfor.me,hopto.me,loginto.me,noip.me,webhop.me,bounceme.net,ddns.net,eating-organic.net,mydissent.net,myeffect.net,mymediapc.net,mypsx.net,mysecuritycamera.net,nhlfan.net,no-ip.net,pgafan.net,privatizehealthinsurance.net,redirectme.net,serveblog.net,serveminecraft.net,sytes.net,cable-modem.org,collegefan.org,couchpotatofries.org,hopto.org,mlbfan.org,myftp.org,mysecuritycamera.org,nflfan.org,no-ip.org,read-books.org,ufcfan.org,zapto.org,no-ip.co.uk,golffan.us,noip.us,pointto.us,stage.nodeart.io,*.developer.app,noop.app,*.northflank.app,*.build.run,*.code.run,*.database.run,*.migration.run,noticeable.news,notion.site,dnsking.ch,mypi.co,n4t.co,001www.com,myiphost.com,forumz.info,soundcast.me,tcp4.me,dnsup.net,hicam.net,now-dns.net,ownip.net,vpndns.net,dynserv.org,now-dns.org,x443.pw,now-dns.top,ntdll.top,freeddns.us,nsupdate.info,nerdpol.ovh,nyc.mn,prvcy.page,obl.ong,observablehq.cloud,static.observableusercontent.com,omg.lol,cloudycluster.net,omniwe.site,123webseite.at,123website.be,simplesite.com.br,123website.ch,simplesite.com,123webseite.de,123hjemmeside.dk,123miweb.es,123kotisivu.fi,123siteweb.fr,simplesite.gr,123homepage.it,123website.lu,123website.nl,123hjemmeside.no,service.one,simplesite.pl,123paginaweb.pt,123minsida.se,is-a-fullstack.dev,is-cool.dev,is-not-a.dev,localplayer.dev,is-local.org,opensocial.site,opencraft.hosting,16-b.it,32-b.it,64-b.it,orsites.com,operaunite.com,*.customer-oci.com,*.oci.customer-oci.com,*.ocp.customer-oci.com,*.ocs.customer-oci.com,*.oraclecloudapps.com,*.oraclegovcloudapps.com,*.oraclegovcloudapps.uk,tech.orange,can.re,authgear-staging.com,authgearapps.com,skygearapp.com,outsystemscloud.com,*.hosting.ovh.net,*.webpaas.ovh.net,ownprovider.com,own.pm,*.owo.codes,ox.rs,oy.lc,pgfog.com,pagexl.com,gotpantheon.com,pantheonsite.io,*.paywhirl.com,*.xmit.co,xmit.dev,madethis.site,srv.us,gh.srv.us,gl.srv.us,lk3.ru,mypep.link,perspecta.cloud,on-web.fr,*.upsun.app,upsunapp.com,ent.platform.sh,eu.platform.sh,us.platform.sh,*.platformsh.site,*.tst.site,platter-app.com,platter-app.dev,platterp.us,pley.games,onporter.run,co.bn,postman-echo.com,pstmn.io,mock.pstmn.io,httpbin.org,prequalifyme.today,xen.prgmr.com,priv.at,protonet.io,chirurgiens-dentistes-en-france.fr,byen.site,pubtls.org,pythonanywhere.com,eu.pythonanywhere.com,qa2.com,qcx.io,*.sys.qcx.io,myqnapcloud.cn,alpha-myqnapcloud.com,dev-myqnapcloud.com,mycloudnas.com,mynascloud.com,myqnapcloud.com,qoto.io,qualifioapp.com,ladesk.com,qbuser.com,*.quipelements.com,vapor.cloud,vaporcloud.io,rackmaze.com,rackmaze.net,cloudsite.builders,myradweb.net,servername.us,web.in,in.net,myrdbx.io,site.rb-hosting.io,*.on-rancher.cloud,*.on-k3s.io,*.on-rio.io,ravpage.co.il,readthedocs-hosted.com,readthedocs.io,rhcloud.com,instances.spawn.cc,onrender.com,app.render.com,replit.app,id.replit.app,firewalledreplit.co,id.firewalledreplit.co,repl.co,id.repl.co,replit.dev,archer.replit.dev,bones.replit.dev,canary.replit.dev,global.replit.dev,hacker.replit.dev,id.replit.dev,janeway.replit.dev,kim.replit.dev,kira.replit.dev,kirk.replit.dev,odo.replit.dev,paris.replit.dev,picard.replit.dev,pike.replit.dev,prerelease.replit.dev,reed.replit.dev,riker.replit.dev,sisko.replit.dev,spock.replit.dev,staging.replit.dev,sulu.replit.dev,tarpit.replit.dev,teams.replit.dev,tucker.replit.dev,wesley.replit.dev,worf.replit.dev,repl.run,resindevice.io,devices.resinstaging.io,hzc.io,adimo.co.uk,itcouldbewor.se,aus.basketball,nz.basketball,git-pages.rit.edu,rocky.page,rub.de,ruhr-uni-bochum.de,io.noc.ruhr-uni-bochum.de,биз.рус,ком.рус,крым.рус,мир.рус,мск.рус,орг.рус,самара.рус,сочи.рус,спб.рус,я.рус,ras.ru,nyat.app,180r.com,dojin.com,sakuratan.com,sakuraweb.com,x0.com,2-d.jp,bona.jp,crap.jp,daynight.jp,eek.jp,flop.jp,halfmoon.jp,jeez.jp,matrix.jp,mimoza.jp,ivory.ne.jp,mail-box.ne.jp,mints.ne.jp,mokuren.ne.jp,opal.ne.jp,sakura.ne.jp,sumomo.ne.jp,topaz.ne.jp,netgamers.jp,nyanta.jp,o0o0.jp,rdy.jp,rgr.jp,rulez.jp,s3.isk01.sakurastorage.jp,s3.isk02.sakurastorage.jp,saloon.jp,sblo.jp,skr.jp,tank.jp,uh-oh.jp,undo.jp,rs.webaccel.jp,user.webaccel.jp,websozai.jp,xii.jp,squares.net,jpn.org,kirara.st,x0.to,from.tv,sakura.tv,*.builder.code.com,*.dev-builder.code.com,*.stg-builder.code.com,*.001.test.code-builder-stg.platform.salesforce.com,*.d.crm.dev,*.w.crm.dev,*.wa.crm.dev,*.wb.crm.dev,*.wc.crm.dev,*.wd.crm.dev,*.we.crm.dev,*.wf.crm.dev,sandcats.io,logoip.com,logoip.de,fr-par-1.baremetal.scw.cloud,fr-par-2.baremetal.scw.cloud,nl-ams-1.baremetal.scw.cloud,cockpit.fr-par.scw.cloud,fnc.fr-par.scw.cloud,functions.fnc.fr-par.scw.cloud,k8s.fr-par.scw.cloud,nodes.k8s.fr-par.scw.cloud,s3.fr-par.scw.cloud,s3-website.fr-par.scw.cloud,whm.fr-par.scw.cloud,priv.instances.scw.cloud,pub.instances.scw.cloud,k8s.scw.cloud,cockpit.nl-ams.scw.cloud,k8s.nl-ams.scw.cloud,nodes.k8s.nl-ams.scw.cloud,s3.nl-ams.scw.cloud,s3-website.nl-ams.scw.cloud,whm.nl-ams.scw.cloud,cockpit.pl-waw.scw.cloud,k8s.pl-waw.scw.cloud,nodes.k8s.pl-waw.scw.cloud,s3.pl-waw.scw.cloud,s3-website.pl-waw.scw.cloud,scalebook.scw.cloud,smartlabeling.scw.cloud,dedibox.fr,schokokeks.net,gov.scot,service.gov.scot,scrysec.com,client.scrypted.io,firewall-gateway.com,firewall-gateway.de,my-gateway.de,my-router.de,spdns.de,spdns.eu,firewall-gateway.net,my-firewall.org,myfirewall.org,spdns.org,seidat.net,sellfy.store,minisite.ms,senseering.net,servebolt.cloud,biz.ua,co.ua,pp.ua,as.sh.cn,sheezy.games,shiftedit.io,myshopblocks.com,myshopify.com,shopitsite.com,shopware.shop,shopware.store,mo-siemens.io,1kapp.com,appchizi.com,applinzi.com,sinaapp.com,vipsinaapp.com,siteleaf.net,small-web.org,aeroport.fr,avocat.fr,chambagri.fr,chirurgiens-dentistes.fr,experts-comptables.fr,medecin.fr,notaires.fr,pharmacien.fr,port.fr,veterinaire.fr,vp4.me,*.snowflake.app,*.privatelink.snowflake.app,streamlit.app,streamlitapp.com,try-snowplow.com,mafelo.net,playstation-cloud.com,srht.site,apps.lair.io,*.stolos.io,spacekit.io,ind.mom,customer.speedpartner.de,myspreadshop.at,myspreadshop.com.au,myspreadshop.be,myspreadshop.ca,myspreadshop.ch,myspreadshop.com,myspreadshop.de,myspreadshop.dk,myspreadshop.es,myspreadshop.fi,myspreadshop.fr,myspreadshop.ie,myspreadshop.it,myspreadshop.net,myspreadshop.nl,myspreadshop.no,myspreadshop.pl,myspreadshop.se,myspreadshop.co.uk,w-corp-staticblitz.com,w-credentialless-staticblitz.com,w-staticblitz.com,stackhero-network.com,runs.onstackit.cloud,stackit.gg,stackit.rocks,stackit.run,stackit.zone,musician.io,novecore.site,api.stdlib.com,feedback.ac,forms.ac,assessments.cx,calculators.cx,funnels.cx,paynow.cx,quizzes.cx,researched.cx,tests.cx,surveys.so,storebase.store,storipress.app,storj.farm,strapiapp.com,media.strapiapp.com,vps-host.net,atl.jelastic.vps-host.net,njs.jelastic.vps-host.net,ric.jelastic.vps-host.net,streak-link.com,streaklinks.com,streakusercontent.com,soc.srcf.net,user.srcf.net,utwente.io,temp-dns.com,supabase.co,supabase.in,supabase.net,syncloud.it,dscloud.biz,direct.quickconnect.cn,dsmynas.com,familyds.com,diskstation.me,dscloud.me,i234.me,myds.me,synology.me,dscloud.mobi,dsmynas.net,familyds.net,dsmynas.org,familyds.org,direct.quickconnect.to,vpnplus.to,mytabit.com,mytabit.co.il,tabitorder.co.il,taifun-dns.de,ts.net,*.c.ts.net,gda.pl,gdansk.pl,gdynia.pl,med.pl,sopot.pl,taveusercontent.com,p.tawk.email,p.tawkto.email,site.tb-hosting.com,edugit.io,s3.teckids.org,telebit.app,telebit.io,*.telebit.xyz,*.firenet.ch,*.svc.firenet.ch,reservd.com,thingdustdata.com,cust.dev.thingdust.io,reservd.dev.thingdust.io,cust.disrec.thingdust.io,reservd.disrec.thingdust.io,cust.prod.thingdust.io,cust.testing.thingdust.io,reservd.testing.thingdust.io,tickets.io,arvo.network,azimuth.network,tlon.network,torproject.net,pages.torproject.net,townnews-staging.com,12hp.at,2ix.at,4lima.at,lima-city.at,12hp.ch,2ix.ch,4lima.ch,lima-city.ch,trafficplex.cloud,de.cool,12hp.de,2ix.de,4lima.de,lima-city.de,1337.pictures,clan.rip,lima-city.rocks,webspace.rocks,lima.zone,*.transurl.be,*.transurl.eu,site.transip.me,*.transurl.nl,tuxfamily.org,dd-dns.de,dray-dns.de,draydns.de,dyn-vpn.de,dynvpn.de,mein-vigor.de,my-vigor.de,my-wan.de,syno-ds.de,synology-diskstation.de,synology-ds.de,diskstation.eu,diskstation.org,typedream.app,pro.typeform.com,*.uberspace.de,uber.space,hk.com,inc.hk,ltd.hk,hk.org,it.com,unison-services.cloud,virtual-user.de,virtualuser.de,name.pm,sch.tf,biz.wf,sch.wf,org.yt,rs.ba,bielsko.pl,upli.io,urown.cloud,dnsupdate.info,us.org,v.ua,express.val.run,web.val.run,vercel.app,v0.build,vercel.dev,vusercontent.net,now.sh,2038.io,router.management,v-info.info,voorloper.cloud,*.vultrobjects.com,wafflecell.com,webflow.io,webflowtest.io,*.webhare.dev,bookonline.app,hotelwithflight.com,reserve-online.com,reserve-online.net,cprapid.com,pleskns.com,wp2.host,pdns.page,plesk.page,wpsquared.site,*.wadl.top,remotewd.com,box.ca,pages.wiardweb.com,toolforge.org,wmcloud.org,wmflabs.org,wdh.app,panel.gg,daemon.panel.gg,wixsite.com,wixstudio.com,editorx.io,wixstudio.io,wix.run,messwithdns.com,woltlab-demo.com,myforum.community,community-pro.de,diskussionsbereich.de,community-pro.net,meinforum.net,affinitylottery.org.uk,raffleentry.org.uk,weeklylottery.org.uk,wpenginepowered.com,js.wpenginepowered.com,half.host,xnbay.com,u2.xnbay.com,u2-local.xnbay.com,cistron.nl,demon.nl,xs4all.space,yandexcloud.net,storage.yandexcloud.net,website.yandexcloud.net,official.academy,yolasite.com,yombo.me,ynh.fr,nohost.me,noho.st,za.net,za.org,zap.cloud,zeabur.app,bss.design,basicserver.io,virtualserver.io,enterprisecloud.nu`.split(`,`).reduce( (e, t) => {
    let n = t.replace(/^(\*\.|\!)/, ``)
      , r = LC.toASCII(n)
      , i = t.charAt(0);
    if (e.has(r))
        throw Error(`Multiple rules found for ${t} (${r})`);
    return e.set(r, {
        rule: t,
        suffix: n,
        punySuffix: r,
        wildcard: i === `*`,
        exception: i === `!`
    }),
    e
}
, new Map)
  , zC = e => {
    let t = LC.toASCII(e).split(`.`);
    for (let e = 0; e < t.length; e++) {
        let n = t.slice(e).join(`.`)
          , r = RC.get(n);
        if (r)
            return r
    }
    return null
}
  , BC = {
    DOMAIN_TOO_SHORT: `Domain name too short.`,
    DOMAIN_TOO_LONG: `Domain name too long. It should be no more than 255 chars.`,
    LABEL_STARTS_WITH_DASH: `Domain name label can not start with a dash.`,
    LABEL_ENDS_WITH_DASH: `Domain name label can not end with a dash.`,
    LABEL_TOO_LONG: `Domain name label should be at most 63 chars long.`,
    LABEL_TOO_SHORT: `Domain name label should be at least 1 character long.`,
    LABEL_INVALID_CHARS: `Domain name label can only contain alphanumeric characters or dashes.`
}
  , VC = e => {
    let t = LC.toASCII(e);
    if (t.length < 1)
        return `DOMAIN_TOO_SHORT`;
    if (t.length > 255)
        return `DOMAIN_TOO_LONG`;
    let n = t.split(`.`), r;
    for (let e = 0; e < n.length; ++e) {
        if (r = n[e],
        !r.length)
            return `LABEL_TOO_SHORT`;
        if (r.length > 63)
            return `LABEL_TOO_LONG`;
        if (r.charAt(0) === `-`)
            return `LABEL_STARTS_WITH_DASH`;
        if (r.charAt(r.length - 1) === `-`)
            return `LABEL_ENDS_WITH_DASH`;
        if (!/^[a-z0-9\-_]+$/.test(r))
            return `LABEL_INVALID_CHARS`
    }
}
  , HC = e => {
    if (typeof e != `string`)
        throw TypeError(`Domain name must be a string.`);
    let t = e.slice(0).toLowerCase();
    t.charAt(t.length - 1) === `.` && (t = t.slice(0, t.length - 1));
    let n = VC(t);
    if (n)
        return {
            input: e,
            error: {
                message: BC[n],
                code: n
            }
        };
    let r = {
        input: e,
        tld: null,
        sld: null,
        domain: null,
        subdomain: null,
        listed: !1
    }
      , i = t.split(`.`);
    if (i[i.length - 1] === `local`)
        return r;
    let a = () => (/xn--/.test(t) && (r.domain &&= LC.toASCII(r.domain),
    r.subdomain &&= LC.toASCII(r.subdomain)),
    r)
      , o = zC(t);
    if (!o)
        return i.length < 2 ? r : (r.tld = i.pop(),
        r.sld = i.pop(),
        r.domain = [r.sld, r.tld].join(`.`),
        i.length && (r.subdomain = i.pop()),
        a());
    r.listed = !0;
    let s = o.suffix.split(`.`)
      , c = i.slice(0, i.length - s.length);
    return o.exception && c.push(s.shift()),
    r.tld = s.join(`.`),
    !c.length || (o.wildcard && (s.unshift(c.pop()),
    r.tld = s.join(`.`)),
    !c.length) || (r.sld = c.pop(),
    r.domain = [r.sld, r.tld].join(`.`),
    c.length && (r.subdomain = c.join(`.`))),
    a()
}
  , UC = e => {
    let t = HC(e);
    return !!(t.domain && t.listed)
}
  , WC = 2147483647
  , GC = 36
  , KC = 1
  , qC = 26
  , JC = 38
  , YC = 700
  , XC = 72
  , ZC = 128
  , QC = `-`
  , $C = /^xn--/
  , ew = /[^\0-\x7F]/
  , tw = /[\x2E\u3002\uFF0E\uFF61]/g
  , nw = {
    overflow: `Overflow: input needs wider integers to process`,
    "not-basic": `Illegal input >= 0x80 (not a basic code point)`,
    "invalid-input": `Invalid input`
}
  , rw = GC - KC
  , iw = Math.floor
  , aw = String.fromCharCode;
function ow(e) {
    throw RangeError(nw[e])
}
function sw(e, t) {
    let n = []
      , r = e.length;
    for (; r--; )
        n[r] = t(e[r]);
    return n
}
function cw(e, t) {
    let n = e.split(`@`)
      , r = ``;
    n.length > 1 && (r = n[0] + `@`,
    e = n[1]),
    e = e.replace(tw, `.`);
    let i = sw(e.split(`.`), t).join(`.`);
    return r + i
}
function lw(e) {
    let t = []
      , n = 0
      , r = e.length;
    for (; n < r; ) {
        let i = e.charCodeAt(n++);
        if (i >= 55296 && i <= 56319 && n < r) {
            let r = e.charCodeAt(n++);
            (r & 64512) == 56320 ? t.push(((i & 1023) << 10) + (r & 1023) + 65536) : (t.push(i),
            n--)
        } else
            t.push(i)
    }
    return t
}
var uw = function(e) {
    return e >= 48 && e < 58 ? 26 + (e - 48) : e >= 65 && e < 91 ? e - 65 : e >= 97 && e < 123 ? e - 97 : GC
}
  , dw = function(e, t) {
    return e + 22 + 75 * (e < 26) - ((t != 0) << 5)
}
  , fw = function(e, t, n) {
    let r = 0;
    for (e = n ? iw(e / YC) : e >> 1,
    e += iw(e / t); e > 455; r += GC)
        e = iw(e / rw);
    return iw(r + 36 * e / (e + JC))
}
  , pw = function(e) {
    let t = []
      , n = e.length
      , r = 0
      , i = ZC
      , a = XC
      , o = e.lastIndexOf(QC);
    o < 0 && (o = 0);
    for (let n = 0; n < o; ++n)
        e.charCodeAt(n) >= 128 && ow(`not-basic`),
        t.push(e.charCodeAt(n));
    for (let s = o > 0 ? o + 1 : 0; s < n; ) {
        let o = r;
        for (let t = 1, i = GC; ; i += GC) {
            s >= n && ow(`invalid-input`);
            let o = uw(e.charCodeAt(s++));
            o >= GC && ow(`invalid-input`),
            o > iw((WC - r) / t) && ow(`overflow`),
            r += o * t;
            let c = i <= a ? KC : i >= a + qC ? qC : i - a;
            if (o < c)
                break;
            let l = GC - c;
            t > iw(WC / l) && ow(`overflow`),
            t *= l
        }
        let c = t.length + 1;
        a = fw(r - o, c, o == 0),
        iw(r / c) > WC - i && ow(`overflow`),
        i += iw(r / c),
        r %= c,
        t.splice(r++, 0, i)
    }
    return String.fromCodePoint(...t)
}
  , mw = function(e) {
    let t = [];
    e = lw(e);
    let n = e.length
      , r = ZC
      , i = 0
      , a = XC;
    for (let n of e)
        n < 128 && t.push(aw(n));
    let o = t.length
      , s = o;
    for (o && t.push(QC); s < n; ) {
        let n = WC;
        for (let t of e)
            t >= r && t < n && (n = t);
        let c = s + 1;
        n - r > iw((WC - i) / c) && ow(`overflow`),
        i += (n - r) * c,
        r = n;
        for (let n of e)
            if (n < r && ++i > WC && ow(`overflow`),
            n === r) {
                let e = i;
                for (let n = GC; ; n += GC) {
                    let r = n <= a ? KC : n >= a + qC ? qC : n - a;
                    if (e < r)
                        break;
                    let i = e - r
                      , o = GC - r;
                    t.push(aw(dw(r + i % o, 0))),
                    e = iw(i / o)
                }
                t.push(aw(dw(e, 0))),
                a = fw(i, c, s === o),
                i = 0,
                ++s
            }
        ++i,
        ++r
    }
    return t.join(``)
}
  , hw = function(e) {
    return cw(e, function(e) {
        return $C.test(e) ? pw(e.slice(4).toLowerCase()) : e
    })
}
  , gw = function(e) {
    return cw(e, function(e) {
        return ew.test(e) ? `xn--` + mw(e) : e
    })
}
  , _w = n(( (e, t) => {
    t.exports = {
        aa: {
            name: `Afar`,
            nativeName: `Afaraf`
        },
        ab: {
            name: `Abkhaz`,
            nativeName: `аҧсуа бызшәа`
        },
        ae: {
            name: `Avestan`,
            nativeName: `avesta`
        },
        af: {
            name: `Afrikaans`,
            nativeName: `Afrikaans`
        },
        ak: {
            name: `Akan`,
            nativeName: `Akan`
        },
        am: {
            name: `Amharic`,
            nativeName: `አማርኛ`
        },
        an: {
            name: `Aragonese`,
            nativeName: `aragonés`
        },
        ar: {
            name: `Arabic`,
            nativeName: `العربية`
        },
        as: {
            name: `Assamese`,
            nativeName: `অসমীয়া`
        },
        av: {
            name: `Avaric`,
            nativeName: `авар мацӀ`
        },
        ay: {
            name: `Aymara`,
            nativeName: `aymar aru`
        },
        az: {
            name: `Azerbaijani`,
            nativeName: `azərbaycan dili`
        },
        ba: {
            name: `Bashkir`,
            nativeName: `башҡорт теле`
        },
        be: {
            name: `Belarusian`,
            nativeName: `беларуская мова`
        },
        bg: {
            name: `Bulgarian`,
            nativeName: `български език`
        },
        bi: {
            name: `Bislama`,
            nativeName: `Bislama`
        },
        bm: {
            name: `Bambara`,
            nativeName: `bamanankan`
        },
        bn: {
            name: `Bengali`,
            nativeName: `বাংলা`
        },
        bo: {
            name: `Tibetan`,
            nativeName: `བོད་ཡིག`
        },
        br: {
            name: `Breton`,
            nativeName: `brezhoneg`
        },
        bs: {
            name: `Bosnian`,
            nativeName: `bosanski jezik`
        },
        ca: {
            name: `Catalan`,
            nativeName: `Català`
        },
        ce: {
            name: `Chechen`,
            nativeName: `нохчийн мотт`
        },
        ch: {
            name: `Chamorro`,
            nativeName: `Chamoru`
        },
        co: {
            name: `Corsican`,
            nativeName: `corsu`
        },
        cr: {
            name: `Cree`,
            nativeName: `ᓀᐦᐃᔭᐍᐏᐣ`
        },
        cs: {
            name: `Czech`,
            nativeName: `Čeština`
        },
        cu: {
            name: `Old Church Slavonic`,
            nativeName: `ѩзыкъ словѣньскъ`
        },
        cv: {
            name: `Chuvash`,
            nativeName: `чӑваш чӗлхи`
        },
        cy: {
            name: `Welsh`,
            nativeName: `Cymraeg`
        },
        da: {
            name: `Danish`,
            nativeName: `Dansk`
        },
        de: {
            name: `German`,
            nativeName: `Deutsch`
        },
        dv: {
            name: `Divehi`,
            nativeName: `ދިވެހި`
        },
        dz: {
            name: `Dzongkha`,
            nativeName: `རྫོང་ཁ`
        },
        ee: {
            name: `Ewe`,
            nativeName: `Eʋegbe`
        },
        el: {
            name: `Greek`,
            nativeName: `Ελληνικά`
        },
        en: {
            name: `English`,
            nativeName: `English`
        },
        eo: {
            name: `Esperanto`,
            nativeName: `Esperanto`
        },
        es: {
            name: `Spanish`,
            nativeName: `Español`
        },
        et: {
            name: `Estonian`,
            nativeName: `eesti`
        },
        eu: {
            name: `Basque`,
            nativeName: `euskara`
        },
        fa: {
            name: `Persian`,
            nativeName: `فارسی`
        },
        ff: {
            name: `Fula`,
            nativeName: `Fulfulde`
        },
        fi: {
            name: `Finnish`,
            nativeName: `suomi`
        },
        fj: {
            name: `Fijian`,
            nativeName: `vosa Vakaviti`
        },
        fo: {
            name: `Faroese`,
            nativeName: `Føroyskt`
        },
        fr: {
            name: `French`,
            nativeName: `Français`
        },
        fy: {
            name: `Western Frisian`,
            nativeName: `Frysk`
        },
        ga: {
            name: `Irish`,
            nativeName: `Gaeilge`
        },
        gd: {
            name: `Scottish Gaelic`,
            nativeName: `Gàidhlig`
        },
        gl: {
            name: `Galician`,
            nativeName: `galego`
        },
        gn: {
            name: `Guaraní`,
            nativeName: `Avañe'ẽ`
        },
        gu: {
            name: `Gujarati`,
            nativeName: `ગુજરાતી`
        },
        gv: {
            name: `Manx`,
            nativeName: `Gaelg`
        },
        ha: {
            name: `Hausa`,
            nativeName: `هَوُسَ`
        },
        he: {
            name: `Hebrew`,
            nativeName: `עברית`
        },
        hi: {
            name: `Hindi`,
            nativeName: `हिन्दी`
        },
        ho: {
            name: `Hiri Motu`,
            nativeName: `Hiri Motu`
        },
        hr: {
            name: `Croatian`,
            nativeName: `Hrvatski`
        },
        ht: {
            name: `Haitian`,
            nativeName: `Kreyòl ayisyen`
        },
        hu: {
            name: `Hungarian`,
            nativeName: `magyar`
        },
        hy: {
            name: `Armenian`,
            nativeName: `Հայերեն`
        },
        hz: {
            name: `Herero`,
            nativeName: `Otjiherero`
        },
        ia: {
            name: `Interlingua`,
            nativeName: `Interlingua`
        },
        id: {
            name: `Indonesian`,
            nativeName: `Bahasa Indonesia`
        },
        ie: {
            name: `Interlingue`,
            nativeName: `Interlingue`
        },
        ig: {
            name: `Igbo`,
            nativeName: `Asụsụ Igbo`
        },
        ii: {
            name: `Nuosu`,
            nativeName: `ꆈꌠ꒿ Nuosuhxop`
        },
        ik: {
            name: `Inupiaq`,
            nativeName: `Iñupiaq`
        },
        io: {
            name: `Ido`,
            nativeName: `Ido`
        },
        is: {
            name: `Icelandic`,
            nativeName: `Íslenska`
        },
        it: {
            name: `Italian`,
            nativeName: `Italiano`
        },
        iu: {
            name: `Inuktitut`,
            nativeName: `ᐃᓄᒃᑎᑐᑦ`
        },
        ja: {
            name: `Japanese`,
            nativeName: `日本語`
        },
        jv: {
            name: `Javanese`,
            nativeName: `basa Jawa`
        },
        ka: {
            name: `Georgian`,
            nativeName: `ქართული`
        },
        kg: {
            name: `Kongo`,
            nativeName: `Kikongo`
        },
        ki: {
            name: `Kikuyu`,
            nativeName: `Gĩkũyũ`
        },
        kj: {
            name: `Kwanyama`,
            nativeName: `Kuanyama`
        },
        kk: {
            name: `Kazakh`,
            nativeName: `қазақ тілі`
        },
        kl: {
            name: `Kalaallisut`,
            nativeName: `kalaallisut`
        },
        km: {
            name: `Khmer`,
            nativeName: `ខេមរភាសា`
        },
        kn: {
            name: `Kannada`,
            nativeName: `ಕನ್ನಡ`
        },
        ko: {
            name: `Korean`,
            nativeName: `한국어`
        },
        kr: {
            name: `Kanuri`,
            nativeName: `Kanuri`
        },
        ks: {
            name: `Kashmiri`,
            nativeName: `कश्मीरी`
        },
        ku: {
            name: `Kurdish`,
            nativeName: `Kurdî`
        },
        kv: {
            name: `Komi`,
            nativeName: `коми кыв`
        },
        kw: {
            name: `Cornish`,
            nativeName: `Kernewek`
        },
        ky: {
            name: `Kyrgyz`,
            nativeName: `Кыргызча`
        },
        la: {
            name: `Latin`,
            nativeName: `latine`
        },
        lb: {
            name: `Luxembourgish`,
            nativeName: `Lëtzebuergesch`
        },
        lg: {
            name: `Ganda`,
            nativeName: `Luganda`
        },
        li: {
            name: `Limburgish`,
            nativeName: `Limburgs`
        },
        ln: {
            name: `Lingala`,
            nativeName: `Lingála`
        },
        lo: {
            name: `Lao`,
            nativeName: `ພາສາລາວ`
        },
        lt: {
            name: `Lithuanian`,
            nativeName: `lietuvių kalba`
        },
        lu: {
            name: `Luba-Katanga`,
            nativeName: `Kiluba`
        },
        lv: {
            name: `Latvian`,
            nativeName: `latviešu valoda`
        },
        mg: {
            name: `Malagasy`,
            nativeName: `fiteny malagasy`
        },
        mh: {
            name: `Marshallese`,
            nativeName: `Kajin M̧ajeļ`
        },
        mi: {
            name: `Māori`,
            nativeName: `te reo Māori`
        },
        mk: {
            name: `Macedonian`,
            nativeName: `македонски јазик`
        },
        ml: {
            name: `Malayalam`,
            nativeName: `മലയാളം`
        },
        mn: {
            name: `Mongolian`,
            nativeName: `Монгол хэл`
        },
        mr: {
            name: `Marathi`,
            nativeName: `मराठी`
        },
        ms: {
            name: `Malay`,
            nativeName: `Bahasa Melayu`
        },
        mt: {
            name: `Maltese`,
            nativeName: `Malti`
        },
        my: {
            name: `Burmese`,
            nativeName: `ဗမာစာ`
        },
        na: {
            name: `Nauru`,
            nativeName: `Dorerin Naoero`
        },
        nb: {
            name: `Norwegian Bokmål`,
            nativeName: `Norsk bokmål`
        },
        nd: {
            name: `Northern Ndebele`,
            nativeName: `isiNdebele`
        },
        ne: {
            name: `Nepali`,
            nativeName: `नेपाली`
        },
        ng: {
            name: `Ndonga`,
            nativeName: `Owambo`
        },
        nl: {
            name: `Dutch`,
            nativeName: `Nederlands`
        },
        nn: {
            name: `Norwegian Nynorsk`,
            nativeName: `Norsk nynorsk`
        },
        no: {
            name: `Norwegian`,
            nativeName: `Norsk`
        },
        nr: {
            name: `Southern Ndebele`,
            nativeName: `isiNdebele`
        },
        nv: {
            name: `Navajo`,
            nativeName: `Diné bizaad`
        },
        ny: {
            name: `Chichewa`,
            nativeName: `chiCheŵa`
        },
        oc: {
            name: `Occitan`,
            nativeName: `occitan`
        },
        oj: {
            name: `Ojibwe`,
            nativeName: `ᐊᓂᔑᓈᐯᒧᐎᓐ`
        },
        om: {
            name: `Oromo`,
            nativeName: `Afaan Oromoo`
        },
        or: {
            name: `Oriya`,
            nativeName: `ଓଡ଼ିଆ`
        },
        os: {
            name: `Ossetian`,
            nativeName: `ирон æвзаг`
        },
        pa: {
            name: `Panjabi`,
            nativeName: `ਪੰਜਾਬੀ`
        },
        pi: {
            name: `Pāli`,
            nativeName: `पाऴि`
        },
        pl: {
            name: `Polish`,
            nativeName: `Polski`
        },
        ps: {
            name: `Pashto`,
            nativeName: `پښتو`
        },
        pt: {
            name: `Portuguese`,
            nativeName: `Português`
        },
        qu: {
            name: `Quechua`,
            nativeName: `Runa Simi`
        },
        rm: {
            name: `Romansh`,
            nativeName: `rumantsch grischun`
        },
        rn: {
            name: `Kirundi`,
            nativeName: `Ikirundi`
        },
        ro: {
            name: `Romanian`,
            nativeName: `Română`
        },
        ru: {
            name: `Russian`,
            nativeName: `Русский`
        },
        rw: {
            name: `Kinyarwanda`,
            nativeName: `Ikinyarwanda`
        },
        sa: {
            name: `Sanskrit`,
            nativeName: `संस्कृतम्`
        },
        sc: {
            name: `Sardinian`,
            nativeName: `sardu`
        },
        sd: {
            name: `Sindhi`,
            nativeName: `सिन्धी`
        },
        se: {
            name: `Northern Sami`,
            nativeName: `Davvisámegiella`
        },
        sg: {
            name: `Sango`,
            nativeName: `yângâ tî sängö`
        },
        si: {
            name: `Sinhala`,
            nativeName: `සිංහල`
        },
        sk: {
            name: `Slovak`,
            nativeName: `Slovenčina`
        },
        sl: {
            name: `Slovenian`,
            nativeName: `slovenščina`
        },
        sm: {
            name: `Samoan`,
            nativeName: `gagana fa'a Samoa`
        },
        sn: {
            name: `Shona`,
            nativeName: `chiShona`
        },
        so: {
            name: `Somali`,
            nativeName: `Soomaaliga`
        },
        sq: {
            name: `Albanian`,
            nativeName: `Shqip`
        },
        sr: {
            name: `Serbian`,
            nativeName: `српски језик`
        },
        ss: {
            name: `Swati`,
            nativeName: `SiSwati`
        },
        st: {
            name: `Southern Sotho`,
            nativeName: `Sesotho`
        },
        su: {
            name: `Sundanese`,
            nativeName: `Basa Sunda`
        },
        sv: {
            name: `Swedish`,
            nativeName: `Svenska`
        },
        sw: {
            name: `Swahili`,
            nativeName: `Kiswahili`
        },
        ta: {
            name: `Tamil`,
            nativeName: `தமிழ்`
        },
        te: {
            name: `Telugu`,
            nativeName: `తెలుగు`
        },
        tg: {
            name: `Tajik`,
            nativeName: `тоҷикӣ`
        },
        th: {
            name: `Thai`,
            nativeName: `ไทย`
        },
        ti: {
            name: `Tigrinya`,
            nativeName: `ትግርኛ`
        },
        tk: {
            name: `Turkmen`,
            nativeName: `Türkmençe`
        },
        tl: {
            name: `Tagalog`,
            nativeName: `Wikang Tagalog`
        },
        tn: {
            name: `Tswana`,
            nativeName: `Setswana`
        },
        to: {
            name: `Tonga`,
            nativeName: `faka Tonga`
        },
        tr: {
            name: `Turkish`,
            nativeName: `Türkçe`
        },
        ts: {
            name: `Tsonga`,
            nativeName: `Xitsonga`
        },
        tt: {
            name: `Tatar`,
            nativeName: `татар теле`
        },
        tw: {
            name: `Twi`,
            nativeName: `Twi`
        },
        ty: {
            name: `Tahitian`,
            nativeName: `Reo Tahiti`
        },
        ug: {
            name: `Uyghur`,
            nativeName: `ئۇيغۇرچە‎`
        },
        uk: {
            name: `Ukrainian`,
            nativeName: `Українська`
        },
        ur: {
            name: `Urdu`,
            nativeName: `اردو`
        },
        uz: {
            name: `Uzbek`,
            nativeName: `Ўзбек`
        },
        ve: {
            name: `Venda`,
            nativeName: `Tshivenḓa`
        },
        vi: {
            name: `Vietnamese`,
            nativeName: `Tiếng Việt`
        },
        vo: {
            name: `Volapük`,
            nativeName: `Volapük`
        },
        wa: {
            name: `Walloon`,
            nativeName: `walon`
        },
        wo: {
            name: `Wolof`,
            nativeName: `Wollof`
        },
        xh: {
            name: `Xhosa`,
            nativeName: `isiXhosa`
        },
        yi: {
            name: `Yiddish`,
            nativeName: `ייִדיש`
        },
        yo: {
            name: `Yoruba`,
            nativeName: `Yorùbá`
        },
        za: {
            name: `Zhuang`,
            nativeName: `Saɯ cueŋƅ`
        },
        zh: {
            name: `Chinese`,
            nativeName: `中文`
        },
        zu: {
            name: `Zulu`,
            nativeName: `isiZulu`
        }
    }
}
))
  , vw = e(n(( (e, t) => {
    var n = _w()
      , r = {}
      , i = {}
      , a = []
      , o = []
      , s = [];
    for (let e in n) {
        let {name: t, nativeName: c} = n[e];
        r[e] = i[t.toLowerCase()] = i[c.toLowerCase()] = {
            code: e,
            name: t,
            nativeName: c
        },
        a.push(e),
        o.push(t),
        s.push(c)
    }
    t.exports = class e {
        static getLanguages(t=[]) {
            return t.map(t => e.validate(t) ? Object.assign({}, r[t]) : {
                code: t,
                name: ``,
                nativeName: ``
            })
        }
        static getName(t) {
            return e.validate(t) ? n[t].name : ``
        }
        static getAllNames() {
            return o.slice()
        }
        static getNativeName(t) {
            return e.validate(t) ? n[t].nativeName : ``
        }
        static getAllNativeNames() {
            return s.slice()
        }
        static getCode(e) {
            return e = e.toLowerCase(),
            i.hasOwnProperty(e) ? i[e].code : ``
        }
        static getAllCodes() {
            return a.slice()
        }
        static validate(e) {
            return n.hasOwnProperty(e)
        }
    }
}
))())
  , yw = [`cu`, `kp`, `sy`, `xn--ogbpf8fl`, `سورية`, `ir`, `xn--mgba3a4f16a`, `ایران`]
  , bw = [`ישראל`, `co.az`, `la.gov`, `hz.de`, `as`, `in.gov`, `ll.land`, `co.pt`, `ag.org`]
  , xw = e => e.indexOf(`..`) >= 0
  , Sw = e => yw.indexOf(e.toLowerCase()) >= 0
  , Cw = e => !e || hw(e).length < 1
  , ww = e => {
    if (!e)
        return {
            error: `DOMAIN_TOO_SHORT`,
            input: e
        };
    if (e.input)
        return e;
    let t = e;
    if (xw(t))
        return {
            error: `TWO_CONSECUTIVE_DOTS`,
            input: t
        };
    let n = Dw(t)
      , r = HC(Ow(t));
    if (`error`in r)
        return {
            error: Tw[r.error.code],
            input: t
        };
    if (r.sld == null)
        return {
            error: `INVALID_DOMAIN_NAME`,
            input: t
        };
    r = Pw(r);
    let {domain: i, tld: a, sld: o, subdomain: s, input: c} = r
      , l = a && Sw(a)
      , u = Cw(o);
    return {
        input: c,
        main: i,
        tld: a,
        sld: o,
        subdomain: s || null,
        error: ( () => {
            switch (!0) {
            case l:
                return `OFAC_TLD`;
            case u:
                return `DOMAIN_TOO_SHORT`;
            default:
                return null
            }
        }
        )(),
        isValidTld: kw(r),
        formattedInput: hw(n),
        asciiDomain: gw(i),
        fullAsciiDomain: gw(n)
    }
}
  , Tw = {
    DOMAIN_TOO_SHORT: `DOMAIN_TOO_SHORT`,
    DOMAIN_TOO_LONG: `DOMAIN_TOO_LONG`,
    LABEL_STARTS_WITH_DASH: `INVALID_DASH_USAGE`,
    LABEL_ENDS_WITH_DASH: `INVALID_DASH_USAGE`,
    LABEL_TOO_LONG: `DOMAIN_TOO_LONG`,
    LABEL_TOO_SHORT: `DOMAIN_TOO_SHORT`,
    LABEL_INVALID_CHARS: `LABEL_INVALID_CHARS`
}
  , Ew = e => {
    let t = e.split(`.`);
    return t.length === 3 ? `${t[1]}.${t[2]}` : t[1]
}
  , Dw = e => {
    let t = e.trim();
    t.endsWith(`.`) && (t = t.slice(0, -1));
    let n = Ew(t);
    return !n || n === `.` ? `${t}.com`.replace(/\.{2,}/, `.`) : t.startsWith(`www.`) && t.split(`.`).length <= 2 ? `${t}.com` : t
}
  , Ow = e => Dw(e.trimEnd().toLowerCase().replace(/^(www\.)/, ``))
  , kw = e => {
    if (!e.tld)
        return !1;
    let t = UC(e.input);
    return !t && bw.includes(e.tld) ? !0 : t
}
;
vw.default.getAllCodes();
var Aw = e => {
    if (!e)
        return !1;
    let t = ww(e);
    return !t.error && !!t.subdomain
}
  , jw = `app`
  , Mw = `app.example.com`
  , Nw = e => {
    if (!e)
        return {
            prefix: jw,
            fullHost: Mw
        };
    let t = ww(e);
    return t.error || !t.subdomain || !t.main ? {
        prefix: jw,
        fullHost: Mw
    } : {
        prefix: t.subdomain,
        fullHost: `${t.subdomain}.${t.main}`
    }
}
  , Pw = e => {
    let t = Ow(e.input)?.split(`.`) ?? [];
    if (t.length < 2)
        return e;
    let n = t.pop();
    n && !bw.includes(n) && (n = `${t.pop()}.${n}`);
    let r = t.pop() ?? null
      , i = t.join(`.`);
    return n && bw.includes(n) && r ? {
        ...e,
        tld: n,
        sld: r,
        domain: `${r}.${n}`,
        subdomain: i
    } : e
}
;
function Fw(e) {
    let t = `; ${document.cookie}`.split(`; ${e}=`);
    return t.length === 2 && t.pop()?.split(`;`).shift() || null
}
function Iw(e, t, n=30) {
    if (document == null)
        return t();
    let r = document.cookie.split(`; `).find(t => t.startsWith(e + `=`));
    if (r)
        return r.split(`=`)[1];
    let i = t()
      , a = new Date(Date.now() + n * 60 * 1e3).toUTCString();
    return document.cookie = [`${e}=${i}`, `path=/`, `expires=${a}`, `SameSite=Lax`].join(`; `),
    i
}
function Lw() {
    return `xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`.replace(/[xy]/g, function(e) {
        var t = Math.random() * 16 | 0;
        return (e === `x` ? t : t & 3 | 8).toString(16)
    })
}
function Rw() {
    return Iw(`_base44_sessionId`, () => Lw(), 30)
}
var zw = () => {
    let e = window.location.hostname
      , t = ww(e);
    return t.error || !t.main ? e : `.` + t.main
}
  , Bw = (e, t, n=90) => {
    let r = zw()
      , i = new Date;
    i.setTime(i.getTime() + n * 24 * 60 * 60 * 1e3),
    document.cookie = `${e}=${t}; expires=${i.toUTCString()}; domain=${r}; path=/; SameSite=None; Secure`
}
  , Vw = e => {
    let t = zw();
    document.cookie = `${e}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; domain=${t}; path=/; SameSite=None; Secure`
}
  , Hw = `mixpanel_utm_params`
  , Uw = `mixpanel_utm_timestamp`
  , Ww = [`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `utm_id`, `utm_campaign_id`, `utm_source_platform`, `utm_creative_format`, `utm_marketing_tactic`]
  , Gw = [`impact_click_id`]
  , Kw = [...Ww, ...Gw]
  , qw = () => {
    try {
        let e = new URLSearchParams(window.location.search)
          , t = {}
          , n = !1;
        if (Kw.forEach(r => {
            let i = e.get(r);
            i && (t[r] = i,
            n ||= !0)
        }
        ),
        n) {
            let e = Jw();
            return !e.params || Object.keys(e.params).length === 0 ? (localStorage.setItem(Hw, JSON.stringify(t)),
            localStorage.setItem(Uw, Date.now().toString()),
            t) : e.params
        }
        return {}
    } catch {
        return {}
    }
}
  , Jw = () => {
    try {
        let e = localStorage.getItem(Hw)
          , t = localStorage.getItem(Uw);
        return {
            params: e ? JSON.parse(e) : {},
            timestamp: t ? parseInt(t) : null
        }
    } catch {
        return {
            params: {},
            timestamp: null
        }
    }
}
  , Yw = {
    production: `prod`,
    staging: `staging`,
    development: `dev`
};
function Xw() {
    return Yw[s()]
}
var Zw = {
    feature_flags: [],
    tier: null,
    organization_id: null,
    user_role: null,
    platform: null
}
  , Qw = []
  , $w = [];
function eT() {
    return Fw(`_wixCIDX`) || `no-cookie-found`
}
function tT() {
    for (; Qw.length > 0; )
        Qw.shift()?.()
}
function nT({onLoaded: e, platform: t}={}) {
    if (t && (Zw.platform = t),
    MC.__loaded) {
        Zw.platform && MC.register({
            platform: Zw.platform
        }),
        e?.(),
        tT();
        return
    }
    e && $w.push(e),
    !MC.__initializing && (MC.__initializing = !0,
    MC.init(`eff913a25a5a2642acc7794bb28dc621`, {
        debug: !1,
        opt_out_tracking_by_default: !1,
        ignore_dnt: !0,
        loaded: () => {
            MC.__loaded = !0,
            MC.__initializing = !1;
            let {params: e} = Jw();
            for (MC.register({
                environment: Xw()
            }),
            Zw.platform && MC.register({
                platform: Zw.platform
            }),
            Object.keys(e).length > 0 && MC.register(e); $w.length > 0; )
                $w.shift()?.();
            tT()
        }
    }))
}
function rT() {
    if (typeof window > `u`)
        return null;
    try {
        if (!u(window.location.host))
            return null;
        let e = new URL(c()).host
          , t = new URL(window.location.href);
        return t.host = e,
        t.toString()
    } catch {
        return null
    }
}
function iT(e, t, n) {
    let r = eT()
      , i = Rw()
      , a = {
        ...t,
        feature_flags: t.feature_flags || Zw.feature_flags,
        tier: t.tier || Zw.tier,
        client_id: r,
        session_id: i,
        organization_id: t.organization_id || Zw.organization_id,
        user_role: t.user_role || Zw.user_role,
        platform: t.platform || Zw.platform,
        environment: Xw()
    }
      , o = rT();
    o && (a.$current_url = o),
    n?.transport ? MC.track(e, a, {
        transport: n.transport
    }) : MC.track(e, a)
}
var aT = (e, t={}, n) => {
    MC.__loaded ? iT(e, t, n) : Qw.push( () => iT(e, t, n))
}
  , oT = e => {
    MC.__loaded ? MC.identify(e) : Qw.push( () => MC.identify(e))
}
  , sT = (e, t) => {
    MC.__loaded ? (MC.identify(e),
    MC.people.set(t)) : Qw.push( () => {
        MC.identify(e),
        MC.people.set(t)
    }
    )
}
  , cT = {
    signup: {
        src: 189,
        evid: 1204
    },
    login: {
        src: 189,
        evid: 1200
    }
}
  , lT = (e, t=`signup`, n={}) => {
    try {
        if (!e)
            return;
        let r = cT[t];
        if (!r)
            return;
        let i = Fw(`_wixCIDX`) || `no-cookie-found`
          , a = e || `no-user-id`
          , o = {
            dt: 0,
            e: [{
                dt: 0,
                f: {
                    src: r.src,
                    evid: r.evid
                }
            }],
            g: {
                uuid: a,
                client_id: i
            }
        };
        Object.keys(n).length > 0 && (o.additional_data = n),
        fetch(`https://frog.wix.com/base44`, {
            method: `POST`,
            headers: {
                "Content-Type": `application/json`
            },
            body: JSON.stringify(o),
            keepalive: !0
        }).then(e => {
            if (!e.ok)
                throw Error(`Frog service responded with status: ${e.status}`);
            return e.text()
        }
        ).then(e => {}
        ).catch(e => {}
        )
    } catch {}
}
  , uT = e => {
    lT(e, `signup`, {
        event_type: `signup`,
        timestamp: new Date().toISOString()
    })
}
  , dT = e => {
    lT(e, `login`, {
        event_type: `login`,
        timestamp: new Date().toISOString()
    })
}
  , fT = e => {
    if (!e)
        return null;
    let t = e.indexOf(`@`);
    return t === -1 ? null : e.slice(t + 1).toLowerCase().trim() || null
}
  , pT = (e, t, n) => {
    let {params: r} = Jw();
    aT(`User Login`, {
        auth_method: e,
        ...n,
        ...r
    }),
    dT(t ?? null)
}
  , mT = e => {
    aT(`Auth: Login - login with SSO clicked`, {
        auth_method: `workspace_sso`,
        entry_point: e.entryPoint,
        email_prefilled: e.emailPrefilled
    }, {
        transport: `sendBeacon`
    })
}
  , hT = e => {
    let {params: t} = Jw();
    aT(`Auth: SSO - prompt page viewed`, {
        page_path: typeof window < `u` ? window.location.pathname : ``,
        email_prefilled: e.emailPrefilled,
        has_from_url: e.hasFromUrl,
        has_ref: e.hasRef,
        has_mcp_context: e.hasMcpContext,
        ...t
    })
}
  , gT = e => {
    let t = {
        outcome: e.outcome,
        email_domain: e.emailDomain
    };
    e.workspaceId && (t.workspace_id = e.workspaceId),
    e.ssoProvider && (t.sso_provider = e.ssoProvider),
    aT(`Auth: SSO - check resolved`, t, e.outcome === `found` ? {
        transport: `sendBeacon`
    } : void 0)
}
  , _T = e => {
    aT(`Auth: Login - SSO discovered button clicked`, {
        entry_point: e.entryPoint,
        email_domain: e.emailDomain,
        workspace_id: e.workspaceId,
        sso_provider: e.ssoProvider
    }, {
        transport: `sendBeacon`
    })
}
  , vT = () => {
    let {params: e} = Jw();
    aT(`Auth: Register - page viewed`, {
        page_path: typeof window < `u` ? window.location.pathname : ``,
        ...e
    })
}
  , yT = e => {
    let {params: t} = Jw();
    aT(`Auth: Login - page viewed`, {
        page_path: typeof window < `u` ? window.location.pathname : ``,
        email_prefilled: e.emailPrefilled,
        has_from_url: e.hasFromUrl,
        has_mfa_challenge: e.hasMfaChallenge,
        ...t
    })
}
  , bT = () => {
    aT(`Auth: Signup - signup clicked`, {
        auth_method: `google`
    }, {
        transport: `sendBeacon`
    })
}
  , xT = () => {
    aT(`Auth: Login - login with google clicked`, {
        auth_method: `google`
    }, {
        transport: `sendBeacon`
    })
}
  , ST = () => {
    aT(`Auth: Signup - signup clicked`, {
        auth_method: `apple`
    }, {
        transport: `sendBeacon`
    })
}
  , CT = () => {
    aT(`Auth: Login - login with apple clicked`, {
        auth_method: `apple`
    }, {
        transport: `sendBeacon`
    })
}
  , wT = e => {
    aT(`Auth: Register - page left`, {
        reason: e,
        page_path: typeof window < `u` ? window.location.pathname : ``
    }, {
        transport: `sendBeacon`
    })
}
  , TT = () => ({
    reportGoogleOneTapEvent: (e, t, n) => {
        aT(`Google One Tap ${e}: ${t}`, {
            ...n
        })
    }
    ,
    reportVerifyEmailClick: () => {
        aT(`Auth: Verify Email - verify email clicked`)
    }
    ,
    reportResendVerifyEmailClick: () => {
        aT(`Auth: Verify Email - resend email clicked`)
    }
    ,
    reportSignupOnClick: () => {
        aT(`Auth: Signup - signup clicked`, {
            auth_method: `email`
        })
    }
    ,
    reportRegisterEmailInputFocus: () => {
        aT(`Auth: Register - email input focused`)
    }
    ,
    reportRegisterPasswordInputFocus: () => {
        aT(`Auth: Register - password input focused`)
    }
    ,
    reportRegisterPageView: vT,
    reportGoogleSignupButtonClick: bT,
    reportGoogleLoginButtonClick: xT,
    reportAppleSignupButtonClick: ST,
    reportAppleLoginButtonClick: CT,
    reportRegisterPageLeave: wT
});
function ET(e) {
    try {
        let t = e.split(`.`)[1]
          , n = JSON.parse(atob(t.replace(/-/g, `+`).replace(/_/g, `/`)));
        return n.sub ?? n.user_id ?? null
    } catch {
        return null
    }
}
var DT = new class {
    constructor() {
        this.listeners = new Set,
        this._refreshPromise = null;
        let {accessToken: e, authMethod: t, ssoTokens: n} = ee();
        this.capturedAccessToken = e,
        this.capturedSsoTokens = n,
        this.oauthRedirectAuthMethod = e ? t : null,
        this.oauthRedirectUserId = e ? ET(e) : null,
        setTimeout( () => {
            this.processCapturedSSOTokens(),
            this.trackLoginFromRedirect()
        }
        , 0)
    }
    trackLoginFromRedirect() {
        this.oauthRedirectAuthMethod && (pT(this.oauthRedirectAuthMethod, this.oauthRedirectUserId),
        this.oauthRedirectAuthMethod = null,
        this.oauthRedirectUserId = null)
    }
    getToken() {
        return this.fetchToken(!1) || localStorage.getItem(`token`) || localStorage.getItem(`base44_access_token`)
    }
    getPrincipalId() {
        let e = this.getToken();
        return e && ET(e) || `anon`
    }
    fetchToken(e=!0) {
        let t = this.capturedAccessToken || localStorage.getItem(`token`) || localStorage.getItem(`base44_access_token`);
        return e && this.capturedAccessToken && (this.capturedAccessToken = null),
        t
    }
    setToken(e) {
        e ? (localStorage.setItem(`token`, e),
        localStorage.setItem(`base44_access_token`, e),
        r(`Authorization`, `Bearer ${e}`)) : (localStorage.removeItem(`token`),
        localStorage.removeItem(`base44_access_token`),
        o(`Authorization`)),
        this.notifyListeners(`token_changed`, {
            token: e
        })
    }
    addListener(e) {
        return this.listeners.add(e),
        () => this.listeners.delete(e)
    }
    notifyListeners(e, t={}) {
        this.listeners.forEach(n => {
            try {
                n(e, t)
            } catch {}
        }
        )
    }
    async refreshAccessToken() {
        if (this._refreshPromise)
            return this._refreshPromise;
        this._refreshPromise = this._doRefresh();
        try {
            return await this._refreshPromise
        } finally {
            this._refreshPromise = null
        }
    }
    async _doRefresh() {
        let e = await fetch(`${d()}/auth/refresh`, {
            method: `POST`,
            credentials: `include`
        });
        if (!e.ok)
            throw Error(`Refresh failed`);
        let t = await e.json();
        return this.setToken(t.access_token),
        t.access_token
    }
    processCapturedSSOTokens() {
        let e = this.capturedSsoTokens;
        e && (this.setSSOTokens(e),
        this.capturedSsoTokens = null,
        this.notifyListeners(`sso_tokens_updated`, {
            tokens: this.getSSOTokens()
        }))
    }
    setSSOTokens(e) {
        let t = {
            access_token: e.sso_access_token,
            token_type: e.sso_token_type,
            expires_at: e.sso_expires_at,
            scope: e.sso_scope,
            provider: e.sso_provider,
            id_token: e.sso_id_token,
            stored_at: Date.now()
        }
          , n = Object.fromEntries(Object.entries(t).filter( ([e,t]) => t != null));
        if (localStorage.setItem(`sso_tokens`, JSON.stringify(n)),
        n.access_token)
            try {
                r(`SSO_AUTHORIZATION`, `${n.token_type} ${n.access_token}`)
            } catch {
                setTimeout( () => {
                    try {
                        r(`SSO_AUTHORIZATION`, `${n.token_type} ${n.access_token}`)
                    } catch {}
                }
                , 100)
            }
    }
    getSSOTokens() {
        try {
            let e = localStorage.getItem(`sso_tokens`);
            if (!e)
                return null;
            let t = JSON.parse(e);
            return t.expires_at && new Date(Number(t.expires_at) * 1e3) <= new Date ? (this.clearSSOTokens(),
            null) : t
        } catch {
            return this.clearSSOTokens(),
            null
        }
    }
    clearSSOTokens() {
        localStorage.removeItem(`sso_tokens`);
        try {
            o(`SSO_AUTHORIZATION`)
        } catch {
            setTimeout( () => {
                try {
                    o(`SSO_AUTHORIZATION`)
                } catch {}
            }
            , 100)
        }
        this.notifyListeners(`sso_tokens_cleared`)
    }
}
;
function OT(e=!0) {
    return DT.fetchToken(e)
}
function kT(e) {
    DT.setToken(e)
}
function AT() {
    DT.setToken(null)
}
var $ = {
    CLAIM_ACTIVE: `canvas:claim_active`,
    CURSOR_BATCH: `canvas:cursor_batch`,
    CURSOR_LEAVE: `canvas:notify_cursor_leave`,
    SELECTION_UPDATE: `canvas:broadcast_selection_update`,
    SELECTIONS_REQUEST: `canvas:send_selections_snapshot`,
    NODE_UPDATE: `canvas:notify_node_update`,
    NODE_UPDATE_END: `canvas:notify_node_update_end`,
    LAYOUT_REQUEST: `canvas:send_layout_snapshot`,
    NODE_LOCK: `canvas:notify_node_lock`,
    USER_NODE_UPSERT: `canvas:user_node_upsert`,
    USER_NODE_REMOVE: `canvas:user_node_remove`,
    USER_NODE_LIVE_TICK: `canvas:user_node_live_tick`,
    CONNECTOR_UPSERT: `canvas:connector_upsert`,
    CONNECTOR_REMOVE: `canvas:connector_remove`,
    CURSOR_BATCH_UPDATE: `canvas:cursor_batch_update`,
    CURSOR_LEFT: `canvas:cursor_left`,
    SELECTION_UPDATED: `canvas:broadcast_selection_updated`,
    SELECTIONS_SNAPSHOT: `canvas:selections_snapshot`,
    NODE_UPDATED: `canvas:notify_node_updated`,
    LAYOUT_SNAPSHOT: `canvas:layout_snapshot`,
    NODE_LOCK_UPDATED: `canvas:node_lock_updated`,
    USER_NODE_UPSERTED: `canvas:user_node_upserted`,
    USER_NODE_REMOVED: `canvas:user_node_removed`,
    CONNECTOR_UPSERTED: `canvas:connector_upserted`,
    CONNECTOR_REMOVED: `canvas:connector_removed`
}
  , jT = class {
    constructor() {
        this._cursorCallbacks = {},
        this._selectionCallbacks = {},
        this._layoutCallbacks = {},
        this._socket = null
    }
    _wireEvent(e, t, n, r) {
        e.on(t, ({room: e, data: t}) => {
            e && n[e] && Object.values(n[e]).forEach(e => e[r]?.(t))
        }
        )
    }
    _addListener(e, t, n) {
        e[t] || (e[t] = {});
        let r = RT();
        return e[t][r] = n,
        () => {
            delete e[t]?.[r],
            e[t] && Object.keys(e[t]).length === 0 && delete e[t]
        }
    }
    init(e) {
        this._socket = e,
        this._wireEvent(e, $.CURSOR_BATCH_UPDATE, this._cursorCallbacks, `onCursorBatch`),
        this._wireEvent(e, $.CURSOR_LEFT, this._cursorCallbacks, `onCursorLeft`),
        this._wireEvent(e, $.SELECTION_UPDATED, this._selectionCallbacks, `onSelectionUpdate`),
        this._wireEvent(e, $.SELECTIONS_SNAPSHOT, this._selectionCallbacks, `onSelectionsSnapshot`),
        this._wireEvent(e, $.NODE_UPDATED, this._layoutCallbacks, `onNodeUpdated`),
        this._wireEvent(e, $.LAYOUT_SNAPSHOT, this._layoutCallbacks, `onLayoutSnapshot`),
        this._wireEvent(e, $.NODE_LOCK_UPDATED, this._layoutCallbacks, `onNodeLock`),
        this._wireEvent(e, $.USER_NODE_UPSERTED, this._layoutCallbacks, `onUserNodeUpserted`),
        this._wireEvent(e, $.USER_NODE_REMOVED, this._layoutCallbacks, `onUserNodeRemoved`),
        this._wireEvent(e, $.CONNECTOR_UPSERTED, this._layoutCallbacks, `onConnectorUpserted`),
        this._wireEvent(e, $.CONNECTOR_REMOVED, this._layoutCallbacks, `onConnectorRemoved`)
    }
    emitCursorBatch(e, t) {
        this._socket?.emit($.CURSOR_BATCH, e, t)
    }
    emitCursorLeave(e) {
        this._socket?.emit($.CURSOR_LEAVE, e)
    }
    emitClaimActive(e) {
        this._socket?.emit($.CLAIM_ACTIVE, e)
    }
    addCursorListener(e, t) {
        return this._addListener(this._cursorCallbacks, e, t)
    }
    emitSelectionUpdate(e, t) {
        this._socket?.emit($.SELECTION_UPDATE, e, t)
    }
    requestSelections(e) {
        this._socket?.emit($.SELECTIONS_REQUEST, e)
    }
    addSelectionListener(e, t) {
        return this._addListener(this._selectionCallbacks, e, t)
    }
    reclaimActive() {
        new Set([...Object.keys(this._cursorCallbacks), ...Object.keys(this._selectionCallbacks), ...Object.keys(this._layoutCallbacks)]).forEach(e => this.emitClaimActive(e))
    }
    notifyReconnect() {
        let e = e => {
            Object.values(e).forEach(e => Object.values(e).forEach(e => e.onReconnect?.()))
        }
        ;
        e(this._cursorCallbacks),
        e(this._selectionCallbacks),
        e(this._layoutCallbacks)
    }
    emitNodeUpdate(e, t) {
        this._socket?.emit($.NODE_UPDATE, e, t)
    }
    emitNodeUpdateEnd(e, t) {
        this._socket?.emit($.NODE_UPDATE_END, e, t)
    }
    requestLayout(e) {
        this._socket?.emit($.LAYOUT_REQUEST, e)
    }
    emitNodeLock(e, t) {
        this._socket?.emit($.NODE_LOCK, e, t)
    }
    emitUserNodeUpsert(e, t) {
        this._socket?.emit($.USER_NODE_UPSERT, e, t)
    }
    emitUserNodeRemove(e, t) {
        this._socket?.emit($.USER_NODE_REMOVE, e, {
            node_id: t
        })
    }
    emitUserNodeLiveTick(e, t) {
        this._socket?.emit($.USER_NODE_LIVE_TICK, e, t)
    }
    emitConnectorUpsert(e, t) {
        this._socket?.emit($.CONNECTOR_UPSERT, e, t)
    }
    emitConnectorRemove(e, t) {
        this._socket?.emit($.CONNECTOR_REMOVE, e, {
            edge_id: t
        })
    }
    addLayoutListener(e, t) {
        return this._addListener(this._layoutCallbacks, e, t)
    }
}
  , MT = `preview_lens_tab_id`
  , NT = null;
function PT() {
    if (NT)
        return NT;
    try {
        let e = sessionStorage.getItem(MT);
        if (e)
            return NT = e,
            e
    } catch {}
    let e = m();
    NT = e;
    try {
        sessionStorage.setItem(MT, e)
    } catch {}
    return e
}
var FT = `preview_lens.iframe_connected`
  , IT = `preview_lens.iframe_disconnected`
  , LT = class {
    constructor() {
        this._socket = null,
        this._activeAppId = null,
        this._hasBridgeEverSignaledReady = !1
    }
    init(e) {
        this._socket = e
    }
    setActiveAppId(e) {
        this._activeAppId = e
    }
    markBridgeReady() {
        this._hasBridgeEverSignaledReady = !0
    }
    markBridgeNotReady() {
        this._hasBridgeEverSignaledReady = !1
    }
    clearActiveContext() {
        this._socket !== null && this._activeAppId && this._socket.emit(IT, {
            app_id: this._activeAppId
        }),
        this._activeAppId = null,
        this._hasBridgeEverSignaledReady = !1
    }
    reclaimIframeRoom() {
        this._socket !== null && this._hasBridgeEverSignaledReady && this._activeAppId && this._socket.emit(FT, {
            app_id: this._activeAppId,
            tab_id: PT()
        })
    }
}
;
function RT() {
    return `xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`.replace(/[xy]/g, function(e) {
        var t = Math.random() * 16 | 0;
        return (e === `x` ? t : t & 3 | 8).toString(16)
    })
}
var zT = class {
    constructor() {
        this.tokenUnsubscribe = null,
        this._connectionPromise = null,
        this._connectionResolver = null,
        this._roomToListeners = {},
        this._notificationListeners = {},
        this._directiveCallbacks = {},
        this._statusBannerListeners = {},
        this._collaboratorCallbacks = {},
        this._canvasSocketMethods = new jT,
        this._previewLensSocketMethods = new LT,
        this._oauthResultCallbacks = {},
        this._serverEventSubscriptions = {},
        this._roomMetadata = {},
        this.historicalSocketIds = [],
        this.initializeSocket(),
        this.setupTokenListener()
    }
    waitForConnection() {
        return this.socket?.connected ? Promise.resolve() : (this._connectionPromise ||= new Promise(e => {
            this._connectionResolver = e
        }
        ),
        this._connectionPromise)
    }
    setupTokenListener() {
        this.tokenUnsubscribe = DT.addListener(e => {
            e === `token_changed` && this.reconnectWithAuth()
        }
        )
    }
    getMountPath() {
        throw Error(`Not implemented`)
    }
    getSocketQuery() {
        let e = DT.getToken();
        return e ? {
            token: e
        } : {}
    }
    initializeSocket() {
        let e = {
            path: this.getMountPath(),
            transports: [`websocket`]
        };
        e.query = this.getSocketQuery(),
        this.socket = Wt(l(), e),
        this.socket.on(`connect`, () => {
            this.historicalSocketIds = ne.default.uniq(this.historicalSocketIds.concat([this.socket.id])),
            this.reconnectAllRooms(),
            this._connectionResolver && (this._connectionResolver(),
            this._connectionResolver = null,
            this._connectionPromise = null)
        }
        ),
        this.socket.on(`disconnect`, () => {}
        ),
        this.socket.on(`update_model`, e => this.onUpdateModel(e)),
        this.socket.on(`agent_done`, e => this.onAgentDone(e)),
        this.socket.on(`new_notification`, e => this.onNewNotification(e)),
        this.socket.on(`github_changes`, e => this.onGitHubChanges(e)),
        this.socket.on(`mobile_build_update`, e => {
            this.onMobileBuildUpdate(e)
        }
        ),
        this.socket.on(`directive`, e => this.onDirective(e)),
        this.socket.on(`status_banner_update`, e => this.onStatusBannerUpdate(e)),
        this.socket.on(`task_update`, e => {
            this.onTaskUpdate(e)
        }
        ),
        this.socket.on(`testing_agent_execution_update`, e => {
            this.onTestingAgentExecutionUpdate(e)
        }
        ),
        this.socket.on(`image_ready`, e => {
            this.onImageReady(e)
        }
        ),
        Object.entries({
            migration_progress: `onMigrationProgress`,
            migration_entity_completed: `onMigrationEntityCompleted`,
            migration_completed: `onMigrationJobUpdate`,
            migration_failed: `onMigrationJobUpdate`,
            migration_cancelled: `onMigrationJobUpdate`
        }).forEach( ([e,t]) => {
            this.socket.on(e, e => this.onMigrationEvent(t, e))
        }
        ),
        this.socket.on(`collaborators:list`, e => {
            let {room: t, data: n, total_active_users: r} = e;
            t && this._collaboratorCallbacks[t] && Object.values(this._collaboratorCallbacks[t]).forEach(e => e.onList?.(n, r))
        }
        ),
        this._canvasSocketMethods.init(this.socket),
        this._previewLensSocketMethods.init(this.socket),
        Object.entries(this._serverEventSubscriptions).forEach( ([e,t]) => {
            t.forEach(t => this.socket.on(e, t))
        }
        ),
        this.socket.on(`oauth_connection_result`, e => {
            this.onOAuthConnectionResult(e)
        }
        ),
        this.socket.on(`error`, e => {
            e.message === `Authentication required to join rooms` || e.message === `Access denied to this room` || e.message
        }
        ),
        this.setupCustomListeners(this.socket),
        this.socket.on(`*`, e => {}
        )
    }
    setupCustomListeners(e) {}
    reconnectWithAuth() {
        this.socket && this.socket.disconnect(),
        this.initializeSocket()
    }
    getSocketId() {
        return this.socket.id
    }
    reconnectAllRooms() {
        Object.keys(this._roomToListeners).forEach(e => {
            this.joinRoom(e, this._roomMetadata[e]),
            Object.values(this._roomToListeners[e]).forEach( ({reconnectCallback: e}) => {
                e && e()
            }
            )
        }
        ),
        Object.keys(this._notificationListeners).forEach(e => {
            this.joinRoom(e),
            Object.values(this._notificationListeners[e]).forEach( ({reconnectCallback: e}) => {
                e && e()
            }
            )
        }
        ),
        Object.values(this._collaboratorCallbacks).forEach(e => {
            Object.values(e).forEach(e => e.onReconnect?.())
        }
        ),
        this._canvasSocketMethods.reclaimActive(),
        this._canvasSocketMethods.notifyReconnect(),
        this._previewLensSocketMethods.reclaimIframeRoom()
    }
    hasListeners(e) {
        return Object.keys(this._roomToListeners[e] || {}).length > 0
    }
    joinRoom(e, t) {
        t ? this.socket.emit(`join`, e, t) : this.socket.emit(`join`, e)
    }
    leaveRoom(e) {
        this.socket.emit(`leave`, e)
    }
    subscribeToServerEvent(e, t) {
        return this.socket.on(e, t),
        this._serverEventSubscriptions[e] || (this._serverEventSubscriptions[e] = new Set),
        this._serverEventSubscriptions[e].add(t),
        () => {
            this.socket.off(e, t);
            let n = this._serverEventSubscriptions[e];
            n && (n.delete(t),
            n.size === 0 && delete this._serverEventSubscriptions[e])
        }
    }
    emitToServer(e, t) {
        this.socket.emit(e, t)
    }
    addListener(e, t, n) {
        let r = typeof n == `function` ? {
            reconnectCallback: n
        } : n || {};
        this.hasListeners(e) || (r.roomMetadata && (this._roomMetadata[e] = r.roomMetadata),
        this.joinRoom(e, r.roomMetadata),
        this._roomToListeners[e] = {});
        let i = RT();
        this._roomToListeners[e][i] = {
            callback: t,
            reconnectCallback: r.reconnectCallback,
            onGitHubChanges: r.onGitHubChanges,
            onTaskUpdate: r.onTaskUpdate,
            onTestingAgentExecutionUpdate: r.onTestingAgentExecutionUpdate,
            onImageReady: r.onImageReady,
            onMobileBuildUpdate: r.onMobileBuildUpdate,
            onAgentDone: r.onAgentDone,
            onUserTyping: r.onUserTyping,
            onMigrationProgress: r.onMigrationProgress,
            onMigrationJobUpdate: r.onMigrationJobUpdate,
            onMigrationEntityCompleted: r.onMigrationEntityCompleted
        };
        let a = this;
        return () => {
            a.removeListener(i)
        }
    }
    getListeners(e) {
        return this._roomToListeners[e]
    }
    removeListener(e) {
        Object.keys(this._roomToListeners).forEach(t => {
            this._roomToListeners[t][e] && (delete this._roomToListeners[t][e],
            Object.keys(this._roomToListeners[t]).length === 0 && (this.leaveRoom(t),
            delete this._roomToListeners[t],
            delete this._roomMetadata[t]))
        }
        )
    }
    hasNotificationListeners(e) {
        return Object.keys(this._notificationListeners[e] || {}).length > 0
    }
    addNotificationListener(e, t, n) {
        this.hasNotificationListeners(e) || (this.joinRoom(e),
        this._notificationListeners[e] = {});
        let r = RT();
        this._notificationListeners[e][r] = {
            callback: t,
            reconnectCallback: n
        };
        let i = this;
        return () => {
            i.removeNotificationListener(r)
        }
    }
    removeNotificationListener(e) {
        Object.keys(this._notificationListeners).forEach(t => {
            this._notificationListeners[t][e] && (delete this._notificationListeners[t][e],
            Object.keys(this._notificationListeners[t]).length === 0 && (this.leaveRoom(t),
            delete this._notificationListeners[t]))
        }
        )
    }
    onUpdateModel(e) {
        let t = e.room
          , n = JSON.parse(e.data);
        this._roomToListeners[t] && Object.values(this._roomToListeners[t]).forEach( ({callback: e}) => {
            e(n)
        }
        )
    }
    onAgentDone(e) {
        let t = e.room;
        this._roomToListeners[t] && Object.values(this._roomToListeners[t]).forEach( ({onAgentDone: t}) => {
            t && t(e)
        }
        )
    }
    onConversationTyping(e) {
        let t = e?.room
          , n = e?.data;
        !t || !n?.email || this._roomToListeners[t] && Object.values(this._roomToListeners[t]).forEach( ({onUserTyping: e}) => {
            e && e(n)
        }
        )
    }
    sendConversationTyping(e) {
        this.socket?.emit(`conversation:typing`, e)
    }
    onTaskUpdate(e) {
        try {
            let t = e.room
              , n = JSON.parse(e.data);
            this._roomToListeners[t] && Object.values(this._roomToListeners[t]).forEach( ({onTaskUpdate: e}) => {
                if (e)
                    try {
                        e(n)
                    } catch {}
            }
            )
        } catch {}
    }
    onTestingAgentExecutionUpdate(e) {
        try {
            let t = e.room
              , n = typeof e.data == `string` ? JSON.parse(e.data) : e.data;
            this._roomToListeners[t] && Object.values(this._roomToListeners[t]).forEach( ({onTestingAgentExecutionUpdate: e}) => {
                if (e)
                    try {
                        e(n)
                    } catch {}
            }
            )
        } catch {}
    }
    onMigrationEvent(e, t) {
        if (!t || typeof t.room != `string` || typeof t.data != `string`)
            return;
        let n;
        try {
            n = JSON.parse(t.data)
        } catch {
            return
        }
        let r = this._roomToListeners[t.room];
        r && Object.values(r).forEach(t => {
            let r = t[e];
            if (r)
                try {
                    r(n)
                } catch {}
        }
        )
    }
    onImageReady(e) {
        try {
            let t = e.room
              , n = JSON.parse(e.data);
            this._roomToListeners[t] && Object.values(this._roomToListeners[t]).forEach( ({onImageReady: e}) => {
                if (e)
                    try {
                        e(n)
                    } catch {}
            }
            )
        } catch {}
    }
    onNewNotification(e) {
        let t = e.room
          , n = JSON.parse(e.data);
        this._notificationListeners[t] && Object.values(this._notificationListeners[t]).forEach( ({callback: e}) => {
            e(n)
        }
        )
    }
    onGitHubChanges(e) {
        let t = e.room
          , n = e.data;
        this._roomToListeners[t] && Object.values(this._roomToListeners[t]).forEach( ({onGitHubChanges: e}) => {
            e && e(n)
        }
        )
    }
    onMobileBuildUpdate(e) {
        let t = e.room
          , n = e.data;
        this._roomToListeners[t] && Object.values(this._roomToListeners[t]).forEach( ({onMobileBuildUpdate: e}) => {
            e && e(n)
        }
        )
    }
    onDirective(e) {
        let {room: t, type: n} = e
          , r = this._directiveCallbacks[t]?.[n];
        r && r()
    }
    setDirectiveCallback(e, t, n) {
        this._directiveCallbacks[e] || (this._directiveCallbacks[e] = {}),
        this._directiveCallbacks[e][t] = n
    }
    removeDirectiveCallback(e, t) {
        this._directiveCallbacks[e] && (delete this._directiveCallbacks[e][t],
        Object.keys(this._directiveCallbacks[e]).length === 0 && delete this._directiveCallbacks[e])
    }
    removeAllDirectiveCallbacks(e) {
        delete this._directiveCallbacks[e]
    }
    onStatusBannerUpdate(e) {
        Object.values(this._statusBannerListeners).forEach(t => {
            try {
                t(e)
            } catch {}
        }
        )
    }
    addStatusBannerListener(e) {
        let t = RT();
        return this._statusBannerListeners[t] = e,
        () => {
            delete this._statusBannerListeners[t]
        }
    }
    addCollaboratorListener(e, t) {
        this._collaboratorCallbacks[e] || (this._collaboratorCallbacks[e] = {});
        let n = RT();
        return this._collaboratorCallbacks[e][n] = t,
        () => {
            this._collaboratorCallbacks[e] && (delete this._collaboratorCallbacks[e][n],
            Object.keys(this._collaboratorCallbacks[e]).length === 0 && delete this._collaboratorCallbacks[e])
        }
    }
    requestCollaboratorsList(e) {
        this.socket.emit(`collaborators:request_list`, e)
    }
    sendCollaboratorHeartbeat(e) {
        this.socket.emit(`collaborators:heartbeat`, e)
    }
    sendCollaboratorAway(e) {
        this.socket.emit(`collaborators:away`, e)
    }
    sendCollaboratorBack(e) {
        this.socket.emit(`collaborators:back`, e)
    }
    get canvas() {
        return this._canvasSocketMethods
    }
    get preview_lens() {
        return this._previewLensSocketMethods
    }
    onOAuthConnectionResult(e) {
        let t = e?.data || e;
        Object.values(this._oauthResultCallbacks).forEach(e => {
            try {
                let n = e(t);
                n && typeof n.catch == `function` && n.catch(e => {}
                )
            } catch {}
        }
        )
    }
    addOAuthResultListener(e, t) {
        let n = RT();
        return this._oauthResultCallbacks[n] = e,
        () => {
            delete this._oauthResultCallbacks[n]
        }
    }
    cleanup() {
        this.tokenUnsubscribe &&= (this.tokenUnsubscribe(),
        null),
        this.socket && this.socket.disconnect()
    }
}
  , BT = new class extends zT {
    getMountPath() {
        return `/ws/socket.io/`
    }
}
  , VT = () => null;
function HT(e) {
    VT = e
}
var UT = null;
function WT(e) {
    UT = e
}
var GT = [`sso_required_for_workspace`, `auth_required_for_workspace`]
  , KT = []
  , qT = 0;
function JT(e, t, n=null) {
    let r = [];
    for (let i of KT) {
        if (n != null) {
            if (i.requestId !== n) {
                r.push(i);
                continue
            }
        } else if (e && i.workspaceId && i.workspaceId !== e) {
            r.push(i);
            continue
        }
        i[t]()
    }
    KT = r
}
function YT(e) {
    JT(e, `retry`)
}
function XT(e) {
    JT(e, `cancel`)
}
function ZT(e) {
    JT(null, `cancel`, e)
}
function QT(e) {
    let t = e.response?.data?.detail;
    if (e.response?.status !== 409 || !t || !t.code || !GT.includes(t.code) || !t.workspace_id || typeof UT != `function`)
        return !1;
    let n = ++qT;
    return UT({
        workspaceId: t.workspace_id,
        workspaceName: t.workspace_name ?? null,
        requiresSso: !!t.sso_required,
        ssoProviderName: t.sso_provider ?? null,
        userEmail: VT(),
        challengeRequestId: n
    }) === !1 ? !1 : n
}
function $T(e, t) {
    let n = QT(e);
    if (!n)
        return null;
    e.workspaceLockedHandled = !0;
    let r = e.response?.data?.detail?.workspace_id;
    return new Promise( (i, a) => {
        KT.push({
            workspaceId: r,
            requestId: n,
            retry: () => {
                let n = e.config || {};
                n._retry = !0,
                n.headers && delete n.headers.Authorization,
                t(n).then(i, a)
            }
            ,
            cancel: () => a(e)
        })
    }
    )
}
var eE = (e, t) => {
    try {
        let n = new URL(t ?? ``,window.location.origin);
        return new URL(e,n).origin === n.origin
    } catch {
        return !1
    }
}
  , tE = [];
function nE(e) {
    tE.push(e)
}
var rE = () => null;
function iE(e) {
    rE = e
}
var aE = () => null;
function oE(e) {
    aE = e
}
var sE = [`/workspace-challenge`];
function cE(e) {
    let t = e?.url || ``;
    return sE.some(e => t === e || t.endsWith(e))
}
function lE(e) {
    let t = e?.response?.data?.detail;
    return typeof t == `string` && t.startsWith(`Unauthorized`)
}
function uE(e, t={}, n=!1, r=!0, o=!0) {
    let s = p.create(), c;
    return c = e.startsWith(`/`) ? d() + e : e,
    s.defaults.baseURL = c,
    r && (s.defaults.headers.common[`Content-Type`] = `application/json`,
    s.defaults.headers.common.Accept = `application/json`),
    Object.keys(t).forEach(e => {
        s.defaults.headers.common[e] = t[e]
    }
    ),
    s.interceptors.request.use(t => {
        t.headers = ne.default.merge(ne.default.cloneDeep(a()), t.headers),
        eE(t.url, t.baseURL) || (i(`cross_origin_request_detected`, {
            url: t.url,
            baseURL: t.baseURL
        }),
        delete t.headers.Authorization,
        delete t.headers.SSO_AUTHORIZATION,
        delete t.headers.common?.Authorization,
        delete t.headers.common?.SSO_AUTHORIZATION),
        t.headers[`X-Socket-Id`] = BT.getSocketId(),
        t.headers[`X-Origin-URL`] = window.location.href;
        let r = window.location.pathname.match(/^\/workspace\/([^/]+)/)?.[1] || rE();
        r && !t.headers[`X-Active-Workspace-Id`] && (t.headers[`X-Active-Workspace-Id`] = r);
        let o = aE();
        o && (t.headers[`X-Active-App-Id`] = o);
        let s = t.headers[`X-Request-ID`] || m();
        if (t.requestId = s,
        t.headers[`X-Request-ID`] = s,
        n)
            try {
                window.parent.postMessage({
                    type: `api-request-start`,
                    requestId: s,
                    data: {
                        url: e + t.url,
                        method: t.method,
                        body: t.data instanceof FormData ? `[FormData object]` : t.data
                    }
                }, `*`)
            } catch {}
        return t
    }
    , e => Promise.reject(e)),
    s.interceptors.response.use(e => {
        if (n)
            try {
                window.parent.postMessage({
                    type: `api-request-end`,
                    requestId: e.config.requestId,
                    data: {
                        statusCode: e.status,
                        response: e.data
                    }
                }, `*`)
            } catch {}
        return r ? e.data : e
    }
    , async e => {
        e.requestId = e.response?.data?.request_id || e.config?.requestId,
        e.config?.requestId && window.parent.postMessage({
            type: `api-request-end`,
            requestId: e.config.requestId,
            data: {
                statusCode: e.response?.status || 0,
                response: e.response?.data || {
                    error: e.message
                }
            }
        }, `*`);
        let t = e.response?.status === 401 && cE(e.config) && !lE(e);
        if (e.response?.status === 401 && !e.config?._retry && !t) {
            e.config._retry = !0;
            try {
                return await DT.refreshAccessToken(),
                e.config.headers && delete e.config.headers.Authorization,
                s(e.config)
            } catch {}
        }
        let n = $T(e, e => s(e));
        if (n)
            return n;
        if (t)
            return Promise.reject(e);
        if (o)
            for (let t of tE)
                t(e);
        return e.response?.data?.traceback,
        Promise.reject(e)
    }
    ),
    s
}
export {nT as A, Aw as B, mT as C, uT as D, TT as E, Vw as F, g as G, MC as H, Rw as I, h as K, Fw as L, aT as M, qw as N, Zw as O, Jw as P, Bw as R, _T as S, pT as T, Wt as U, ww as V, te as W, fT as _, ZT as a, yT as b, HT as c, zT as d, PT as f, DT as g, kT as h, iE as i, sT as j, oT as k, WT as l, AT as m, uE as n, XT as o, OT as p, _ as q, oE as r, YT as s, nE as t, BT as u, CT as v, hT as w, gT as x, xT as y, Nw as z};
