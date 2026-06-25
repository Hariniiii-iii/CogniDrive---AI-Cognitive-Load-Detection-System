import {o as e, r as t, t as n} from "./rolldown-runtime-CMxvf4Kt.js";
var r = n((e => {
    var t = Symbol.for(`react.element`)
      , n = Symbol.for(`react.portal`)
      , r = Symbol.for(`react.fragment`)
      , i = Symbol.for(`react.strict_mode`)
      , a = Symbol.for(`react.profiler`)
      , o = Symbol.for(`react.provider`)
      , s = Symbol.for(`react.context`)
      , c = Symbol.for(`react.forward_ref`)
      , l = Symbol.for(`react.suspense`)
      , u = Symbol.for(`react.memo`)
      , d = Symbol.for(`react.lazy`)
      , f = Symbol.iterator;
    function p(e) {
        return typeof e != `object` || !e ? null : (e = f && e[f] || e[`@@iterator`],
        typeof e == `function` ? e : null)
    }
    var m = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    }
      , h = Object.assign
      , g = {};
    function _(e, t, n) {
        this.props = e,
        this.context = t,
        this.refs = g,
        this.updater = n || m
    }
    _.prototype.isReactComponent = {},
    _.prototype.setState = function(e, t) {
        if (typeof e != `object` && typeof e != `function` && e != null)
            throw Error(`setState(...): takes an object of state variables to update or a function which returns an object of state variables.`);
        this.updater.enqueueSetState(this, e, t, `setState`)
    }
    ,
    _.prototype.forceUpdate = function(e) {
        this.updater.enqueueForceUpdate(this, e, `forceUpdate`)
    }
    ;
    function v() {}
    v.prototype = _.prototype;
    function y(e, t, n) {
        this.props = e,
        this.context = t,
        this.refs = g,
        this.updater = n || m
    }
    var b = y.prototype = new v;
    b.constructor = y,
    h(b, _.prototype),
    b.isPureReactComponent = !0;
    var x = Array.isArray
      , S = Object.prototype.hasOwnProperty
      , C = {
        current: null
    }
      , w = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };
    function T(e, n, r) {
        var i, a = {}, o = null, s = null;
        if (n != null)
            for (i in n.ref !== void 0 && (s = n.ref),
            n.key !== void 0 && (o = `` + n.key),
            n)
                S.call(n, i) && !w.hasOwnProperty(i) && (a[i] = n[i]);
        var c = arguments.length - 2;
        if (c === 1)
            a.children = r;
        else if (1 < c) {
            for (var l = Array(c), u = 0; u < c; u++)
                l[u] = arguments[u + 2];
            a.children = l
        }
        if (e && e.defaultProps)
            for (i in c = e.defaultProps,
            c)
                a[i] === void 0 && (a[i] = c[i]);
        return {
            $$typeof: t,
            type: e,
            key: o,
            ref: s,
            props: a,
            _owner: C.current
        }
    }
    function E(e, n) {
        return {
            $$typeof: t,
            type: e.type,
            key: n,
            ref: e.ref,
            props: e.props,
            _owner: e._owner
        }
    }
    function D(e) {
        return typeof e == `object` && !!e && e.$$typeof === t
    }
    function O(e) {
        var t = {
            "=": `=0`,
            ":": `=2`
        };
        return `$` + e.replace(/[=:]/g, function(e) {
            return t[e]
        })
    }
    var k = /\/+/g;
    function A(e, t) {
        return typeof e == `object` && e && e.key != null ? O(`` + e.key) : t.toString(36)
    }
    function j(e, r, i, a, o) {
        var s = typeof e;
        (s === `undefined` || s === `boolean`) && (e = null);
        var c = !1;
        if (e === null)
            c = !0;
        else
            switch (s) {
            case `string`:
            case `number`:
                c = !0;
                break;
            case `object`:
                switch (e.$$typeof) {
                case t:
                case n:
                    c = !0
                }
            }
        if (c)
            return c = e,
            o = o(c),
            e = a === `` ? `.` + A(c, 0) : a,
            x(o) ? (i = ``,
            e != null && (i = e.replace(k, `$&/`) + `/`),
            j(o, r, i, ``, function(e) {
                return e
            })) : o != null && (D(o) && (o = E(o, i + (!o.key || c && c.key === o.key ? `` : (`` + o.key).replace(k, `$&/`) + `/`) + e)),
            r.push(o)),
            1;
        if (c = 0,
        a = a === `` ? `.` : a + `:`,
        x(e))
            for (var l = 0; l < e.length; l++) {
                s = e[l];
                var u = a + A(s, l);
                c += j(s, r, i, u, o)
            }
        else if (u = p(e),
        typeof u == `function`)
            for (e = u.call(e),
            l = 0; !(s = e.next()).done; )
                s = s.value,
                u = a + A(s, l++),
                c += j(s, r, i, u, o);
        else if (s === `object`)
            throw r = String(e),
            Error(`Objects are not valid as a React child (found: ` + (r === `[object Object]` ? `object with keys {` + Object.keys(e).join(`, `) + `}` : r) + `). If you meant to render a collection of children, use an array instead.`);
        return c
    }
    function M(e, t, n) {
        if (e == null)
            return e;
        var r = []
          , i = 0;
        return j(e, r, ``, ``, function(e) {
            return t.call(n, e, i++)
        }),
        r
    }
    function ee(e) {
        if (e._status === -1) {
            var t = e._result;
            t = t(),
            t.then(function(t) {
                (e._status === 0 || e._status === -1) && (e._status = 1,
                e._result = t)
            }, function(t) {
                (e._status === 0 || e._status === -1) && (e._status = 2,
                e._result = t)
            }),
            e._status === -1 && (e._status = 0,
            e._result = t)
        }
        if (e._status === 1)
            return e._result.default;
        throw e._result
    }
    var N = {
        current: null
    }
      , P = {
        transition: null
    }
      , F = {
        ReactCurrentDispatcher: N,
        ReactCurrentBatchConfig: P,
        ReactCurrentOwner: C
    };
    function te() {
        throw Error(`act(...) is not supported in production builds of React.`)
    }
    e.Children = {
        map: M,
        forEach: function(e, t, n) {
            M(e, function() {
                t.apply(this, arguments)
            }, n)
        },
        count: function(e) {
            var t = 0;
            return M(e, function() {
                t++
            }),
            t
        },
        toArray: function(e) {
            return M(e, function(e) {
                return e
            }) || []
        },
        only: function(e) {
            if (!D(e))
                throw Error(`React.Children.only expected to receive a single React element child.`);
            return e
        }
    },
    e.Component = _,
    e.Fragment = r,
    e.Profiler = a,
    e.PureComponent = y,
    e.StrictMode = i,
    e.Suspense = l,
    e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = F,
    e.act = te,
    e.cloneElement = function(e, n, r) {
        if (e == null)
            throw Error(`React.cloneElement(...): The argument must be a React element, but you passed ` + e + `.`);
        var i = h({}, e.props)
          , a = e.key
          , o = e.ref
          , s = e._owner;
        if (n != null) {
            if (n.ref !== void 0 && (o = n.ref,
            s = C.current),
            n.key !== void 0 && (a = `` + n.key),
            e.type && e.type.defaultProps)
                var c = e.type.defaultProps;
            for (l in n)
                S.call(n, l) && !w.hasOwnProperty(l) && (i[l] = n[l] === void 0 && c !== void 0 ? c[l] : n[l])
        }
        var l = arguments.length - 2;
        if (l === 1)
            i.children = r;
        else if (1 < l) {
            c = Array(l);
            for (var u = 0; u < l; u++)
                c[u] = arguments[u + 2];
            i.children = c
        }
        return {
            $$typeof: t,
            type: e.type,
            key: a,
            ref: o,
            props: i,
            _owner: s
        }
    }
    ,
    e.createContext = function(e) {
        return e = {
            $$typeof: s,
            _currentValue: e,
            _currentValue2: e,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
            _defaultValue: null,
            _globalName: null
        },
        e.Provider = {
            $$typeof: o,
            _context: e
        },
        e.Consumer = e
    }
    ,
    e.createElement = T,
    e.createFactory = function(e) {
        var t = T.bind(null, e);
        return t.type = e,
        t
    }
    ,
    e.createRef = function() {
        return {
            current: null
        }
    }
    ,
    e.forwardRef = function(e) {
        return {
            $$typeof: c,
            render: e
        }
    }
    ,
    e.isValidElement = D,
    e.lazy = function(e) {
        return {
            $$typeof: d,
            _payload: {
                _status: -1,
                _result: e
            },
            _init: ee
        }
    }
    ,
    e.memo = function(e, t) {
        return {
            $$typeof: u,
            type: e,
            compare: t === void 0 ? null : t
        }
    }
    ,
    e.startTransition = function(e) {
        var t = P.transition;
        P.transition = {};
        try {
            e()
        } finally {
            P.transition = t
        }
    }
    ,
    e.unstable_act = te,
    e.useCallback = function(e, t) {
        return N.current.useCallback(e, t)
    }
    ,
    e.useContext = function(e) {
        return N.current.useContext(e)
    }
    ,
    e.useDebugValue = function() {}
    ,
    e.useDeferredValue = function(e) {
        return N.current.useDeferredValue(e)
    }
    ,
    e.useEffect = function(e, t) {
        return N.current.useEffect(e, t)
    }
    ,
    e.useId = function() {
        return N.current.useId()
    }
    ,
    e.useImperativeHandle = function(e, t, n) {
        return N.current.useImperativeHandle(e, t, n)
    }
    ,
    e.useInsertionEffect = function(e, t) {
        return N.current.useInsertionEffect(e, t)
    }
    ,
    e.useLayoutEffect = function(e, t) {
        return N.current.useLayoutEffect(e, t)
    }
    ,
    e.useMemo = function(e, t) {
        return N.current.useMemo(e, t)
    }
    ,
    e.useReducer = function(e, t, n) {
        return N.current.useReducer(e, t, n)
    }
    ,
    e.useRef = function(e) {
        return N.current.useRef(e)
    }
    ,
    e.useState = function(e) {
        return N.current.useState(e)
    }
    ,
    e.useSyncExternalStore = function(e, t, n) {
        return N.current.useSyncExternalStore(e, t, n)
    }
    ,
    e.useTransition = function() {
        return N.current.useTransition()
    }
    ,
    e.version = `18.3.1`
}
))
  , i = n(( (e, t) => {
    t.exports = r()
}
))
  , a = n((e => {
    function t(e, t) {
        var n = e.length;
        e.push(t);
        a: for (; 0 < n; ) {
            var r = n - 1 >>> 1
              , a = e[r];
            if (0 < i(a, t))
                e[r] = t,
                e[n] = a,
                n = r;
            else
                break a
        }
    }
    function n(e) {
        return e.length === 0 ? null : e[0]
    }
    function r(e) {
        if (e.length === 0)
            return null;
        var t = e[0]
          , n = e.pop();
        if (n !== t) {
            e[0] = n;
            a: for (var r = 0, a = e.length, o = a >>> 1; r < o; ) {
                var s = 2 * (r + 1) - 1
                  , c = e[s]
                  , l = s + 1
                  , u = e[l];
                if (0 > i(c, n))
                    l < a && 0 > i(u, c) ? (e[r] = u,
                    e[l] = n,
                    r = l) : (e[r] = c,
                    e[s] = n,
                    r = s);
                else if (l < a && 0 > i(u, n))
                    e[r] = u,
                    e[l] = n,
                    r = l;
                else
                    break a
            }
        }
        return t
    }
    function i(e, t) {
        var n = e.sortIndex - t.sortIndex;
        return n === 0 ? e.id - t.id : n
    }
    if (typeof performance == `object` && typeof performance.now == `function`) {
        var a = performance;
        e.unstable_now = function() {
            return a.now()
        }
    } else {
        var o = Date
          , s = o.now();
        e.unstable_now = function() {
            return o.now() - s
        }
    }
    var c = []
      , l = []
      , u = 1
      , d = null
      , f = 3
      , p = !1
      , m = !1
      , h = !1
      , g = typeof setTimeout == `function` ? setTimeout : null
      , _ = typeof clearTimeout == `function` ? clearTimeout : null
      , v = typeof setImmediate < `u` ? setImmediate : null;
    typeof navigator < `u` && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function y(e) {
        for (var i = n(l); i !== null; ) {
            if (i.callback === null)
                r(l);
            else if (i.startTime <= e)
                r(l),
                i.sortIndex = i.expirationTime,
                t(c, i);
            else
                break;
            i = n(l)
        }
    }
    function b(e) {
        if (h = !1,
        y(e),
        !m)
            if (n(c) !== null)
                m = !0,
                M(x);
            else {
                var t = n(l);
                t !== null && ee(b, t.startTime - e)
            }
    }
    function x(t, i) {
        m = !1,
        h && (h = !1,
        _(w),
        w = -1),
        p = !0;
        var a = f;
        try {
            for (y(i),
            d = n(c); d !== null && (!(d.expirationTime > i) || t && !D()); ) {
                var o = d.callback;
                if (typeof o == `function`) {
                    d.callback = null,
                    f = d.priorityLevel;
                    var s = o(d.expirationTime <= i);
                    i = e.unstable_now(),
                    typeof s == `function` ? d.callback = s : d === n(c) && r(c),
                    y(i)
                } else
                    r(c);
                d = n(c)
            }
            if (d !== null)
                var u = !0;
            else {
                var g = n(l);
                g !== null && ee(b, g.startTime - i),
                u = !1
            }
            return u
        } finally {
            d = null,
            f = a,
            p = !1
        }
    }
    var S = !1
      , C = null
      , w = -1
      , T = 5
      , E = -1;
    function D() {
        return !(e.unstable_now() - E < T)
    }
    function O() {
        if (C !== null) {
            var t = e.unstable_now();
            E = t;
            var n = !0;
            try {
                n = C(!0, t)
            } finally {
                n ? k() : (S = !1,
                C = null)
            }
        } else
            S = !1
    }
    var k;
    if (typeof v == `function`)
        k = function() {
            v(O)
        }
        ;
    else if (typeof MessageChannel < `u`) {
        var A = new MessageChannel
          , j = A.port2;
        A.port1.onmessage = O,
        k = function() {
            j.postMessage(null)
        }
    } else
        k = function() {
            g(O, 0)
        }
        ;
    function M(e) {
        C = e,
        S || (S = !0,
        k())
    }
    function ee(t, n) {
        w = g(function() {
            t(e.unstable_now())
        }, n)
    }
    e.unstable_IdlePriority = 5,
    e.unstable_ImmediatePriority = 1,
    e.unstable_LowPriority = 4,
    e.unstable_NormalPriority = 3,
    e.unstable_Profiling = null,
    e.unstable_UserBlockingPriority = 2,
    e.unstable_cancelCallback = function(e) {
        e.callback = null
    }
    ,
    e.unstable_continueExecution = function() {
        m || p || (m = !0,
        M(x))
    }
    ,
    e.unstable_forceFrameRate = function(e) {
        0 > e || 125 < e || (T = 0 < e ? Math.floor(1e3 / e) : 5)
    }
    ,
    e.unstable_getCurrentPriorityLevel = function() {
        return f
    }
    ,
    e.unstable_getFirstCallbackNode = function() {
        return n(c)
    }
    ,
    e.unstable_next = function(e) {
        switch (f) {
        case 1:
        case 2:
        case 3:
            var t = 3;
            break;
        default:
            t = f
        }
        var n = f;
        f = t;
        try {
            return e()
        } finally {
            f = n
        }
    }
    ,
    e.unstable_pauseExecution = function() {}
    ,
    e.unstable_requestPaint = function() {}
    ,
    e.unstable_runWithPriority = function(e, t) {
        switch (e) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            break;
        default:
            e = 3
        }
        var n = f;
        f = e;
        try {
            return t()
        } finally {
            f = n
        }
    }
    ,
    e.unstable_scheduleCallback = function(r, i, a) {
        var o = e.unstable_now();
        switch (typeof a == `object` && a ? (a = a.delay,
        a = typeof a == `number` && 0 < a ? o + a : o) : a = o,
        r) {
        case 1:
            var s = -1;
            break;
        case 2:
            s = 250;
            break;
        case 5:
            s = 1073741823;
            break;
        case 4:
            s = 1e4;
            break;
        default:
            s = 5e3
        }
        return s = a + s,
        r = {
            id: u++,
            callback: i,
            priorityLevel: r,
            startTime: a,
            expirationTime: s,
            sortIndex: -1
        },
        a > o ? (r.sortIndex = a,
        t(l, r),
        n(c) === null && r === n(l) && (h ? (_(w),
        w = -1) : h = !0,
        ee(b, a - o))) : (r.sortIndex = s,
        t(c, r),
        m || p || (m = !0,
        M(x))),
        r
    }
    ,
    e.unstable_shouldYield = D,
    e.unstable_wrapCallback = function(e) {
        var t = f;
        return function() {
            var n = f;
            f = t;
            try {
                return e.apply(this, arguments)
            } finally {
                f = n
            }
        }
    }
}
))
  , o = n(( (e, t) => {
    t.exports = a()
}
))
  , s = n((e => {
    var t = i()
      , n = o();
    function r(e) {
        for (var t = `https://reactjs.org/docs/error-decoder.html?invariant=` + e, n = 1; n < arguments.length; n++)
            t += `&args[]=` + encodeURIComponent(arguments[n]);
        return `Minified React error #` + e + `; visit ` + t + ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
    }
    var a = new Set
      , s = {};
    function c(e, t) {
        l(e, t),
        l(e + `Capture`, t)
    }
    function l(e, t) {
        for (s[e] = t,
        e = 0; e < t.length; e++)
            a.add(t[e])
    }
    var u = !(typeof window > `u` || window.document === void 0 || window.document.createElement === void 0)
      , d = Object.prototype.hasOwnProperty
      , f = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/
      , p = {}
      , m = {};
    function h(e) {
        return d.call(m, e) ? !0 : d.call(p, e) ? !1 : f.test(e) ? m[e] = !0 : (p[e] = !0,
        !1)
    }
    function g(e, t, n, r) {
        if (n !== null && n.type === 0)
            return !1;
        switch (typeof t) {
        case `function`:
        case `symbol`:
            return !0;
        case `boolean`:
            return r ? !1 : n === null ? (e = e.toLowerCase().slice(0, 5),
            e !== `data-` && e !== `aria-`) : !n.acceptsBooleans;
        default:
            return !1
        }
    }
    function _(e, t, n, r) {
        if (t == null || g(e, t, n, r))
            return !0;
        if (r)
            return !1;
        if (n !== null)
            switch (n.type) {
            case 3:
                return !t;
            case 4:
                return !1 === t;
            case 5:
                return isNaN(t);
            case 6:
                return isNaN(t) || 1 > t
            }
        return !1
    }
    function v(e, t, n, r, i, a, o) {
        this.acceptsBooleans = t === 2 || t === 3 || t === 4,
        this.attributeName = r,
        this.attributeNamespace = i,
        this.mustUseProperty = n,
        this.propertyName = e,
        this.type = t,
        this.sanitizeURL = a,
        this.removeEmptyString = o
    }
    var y = {};
    `children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style`.split(` `).forEach(function(e) {
        y[e] = new v(e,0,!1,e,null,!1,!1)
    }),
    [[`acceptCharset`, `accept-charset`], [`className`, `class`], [`htmlFor`, `for`], [`httpEquiv`, `http-equiv`]].forEach(function(e) {
        var t = e[0];
        y[t] = new v(t,1,!1,e[1],null,!1,!1)
    }),
    [`contentEditable`, `draggable`, `spellCheck`, `value`].forEach(function(e) {
        y[e] = new v(e,2,!1,e.toLowerCase(),null,!1,!1)
    }),
    [`autoReverse`, `externalResourcesRequired`, `focusable`, `preserveAlpha`].forEach(function(e) {
        y[e] = new v(e,2,!1,e,null,!1,!1)
    }),
    `allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope`.split(` `).forEach(function(e) {
        y[e] = new v(e,3,!1,e.toLowerCase(),null,!1,!1)
    }),
    [`checked`, `multiple`, `muted`, `selected`].forEach(function(e) {
        y[e] = new v(e,3,!0,e,null,!1,!1)
    }),
    [`capture`, `download`].forEach(function(e) {
        y[e] = new v(e,4,!1,e,null,!1,!1)
    }),
    [`cols`, `rows`, `size`, `span`].forEach(function(e) {
        y[e] = new v(e,6,!1,e,null,!1,!1)
    }),
    [`rowSpan`, `start`].forEach(function(e) {
        y[e] = new v(e,5,!1,e.toLowerCase(),null,!1,!1)
    });
    var b = /[\-:]([a-z])/g;
    function x(e) {
        return e[1].toUpperCase()
    }
    `accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height`.split(` `).forEach(function(e) {
        var t = e.replace(b, x);
        y[t] = new v(t,1,!1,e,null,!1,!1)
    }),
    `xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type`.split(` `).forEach(function(e) {
        var t = e.replace(b, x);
        y[t] = new v(t,1,!1,e,`http://www.w3.org/1999/xlink`,!1,!1)
    }),
    [`xml:base`, `xml:lang`, `xml:space`].forEach(function(e) {
        var t = e.replace(b, x);
        y[t] = new v(t,1,!1,e,`http://www.w3.org/XML/1998/namespace`,!1,!1)
    }),
    [`tabIndex`, `crossOrigin`].forEach(function(e) {
        y[e] = new v(e,1,!1,e.toLowerCase(),null,!1,!1)
    }),
    y.xlinkHref = new v(`xlinkHref`,1,!1,`xlink:href`,`http://www.w3.org/1999/xlink`,!0,!1),
    [`src`, `href`, `action`, `formAction`].forEach(function(e) {
        y[e] = new v(e,1,!1,e.toLowerCase(),null,!0,!0)
    });
    function S(e, t, n, r) {
        var i = y.hasOwnProperty(t) ? y[t] : null;
        (i === null ? r || !(2 < t.length) || t[0] !== `o` && t[0] !== `O` || t[1] !== `n` && t[1] !== `N` : i.type !== 0) && (_(t, n, i, r) && (n = null),
        r || i === null ? h(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, `` + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : `` : n : (t = i.attributeName,
        r = i.attributeNamespace,
        n === null ? e.removeAttribute(t) : (i = i.type,
        n = i === 3 || i === 4 && !0 === n ? `` : `` + n,
        r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
    }
    var C = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
      , w = Symbol.for(`react.element`)
      , T = Symbol.for(`react.portal`)
      , E = Symbol.for(`react.fragment`)
      , D = Symbol.for(`react.strict_mode`)
      , O = Symbol.for(`react.profiler`)
      , k = Symbol.for(`react.provider`)
      , A = Symbol.for(`react.context`)
      , j = Symbol.for(`react.forward_ref`)
      , M = Symbol.for(`react.suspense`)
      , ee = Symbol.for(`react.suspense_list`)
      , N = Symbol.for(`react.memo`)
      , P = Symbol.for(`react.lazy`)
      , F = Symbol.for(`react.offscreen`)
      , te = Symbol.iterator;
    function ne(e) {
        return typeof e != `object` || !e ? null : (e = te && e[te] || e[`@@iterator`],
        typeof e == `function` ? e : null)
    }
    var I = Object.assign, re;
    function ie(e) {
        if (re === void 0)
            try {
                throw Error()
            } catch (e) {
                var t = e.stack.trim().match(/\n( *(at )?)/);
                re = t && t[1] || ``
            }
        return `
` + re + e
    }
    var ae = !1;
    function oe(e, t) {
        if (!e || ae)
            return ``;
        ae = !0;
        var n = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            if (t)
                if (t = function() {
                    throw Error()
                }
                ,
                Object.defineProperty(t.prototype, "props", {
                    set: function() {
                        throw Error()
                    }
                }),
                typeof Reflect == `object` && Reflect.construct) {
                    try {
                        Reflect.construct(t, [])
                    } catch (e) {
                        var r = e
                    }
                    Reflect.construct(e, [], t)
                } else {
                    try {
                        t.call()
                    } catch (e) {
                        r = e
                    }
                    e.call(t.prototype)
                }
            else {
                try {
                    throw Error()
                } catch (e) {
                    r = e
                }
                e()
            }
        } catch (t) {
            if (t && r && typeof t.stack == `string`) {
                for (var i = t.stack.split(`
`), a = r.stack.split(`
`), o = i.length - 1, s = a.length - 1; 1 <= o && 0 <= s && i[o] !== a[s]; )
                    s--;
                for (; 1 <= o && 0 <= s; o--,
                s--)
                    if (i[o] !== a[s]) {
                        if (o !== 1 || s !== 1)
                            do
                                if (o--,
                                s--,
                                0 > s || i[o] !== a[s]) {
                                    var c = `
` + i[o].replace(` at new `, ` at `);
                                    return e.displayName && c.includes(`<anonymous>`) && (c = c.replace(`<anonymous>`, e.displayName)),
                                    c
                                }
                            while (1 <= o && 0 <= s);
                        break
                    }
            }
        } finally {
            ae = !1,
            Error.prepareStackTrace = n
        }
        return (e = e ? e.displayName || e.name : ``) ? ie(e) : ``
    }
    function L(e) {
        switch (e.tag) {
        case 5:
            return ie(e.type);
        case 16:
            return ie(`Lazy`);
        case 13:
            return ie(`Suspense`);
        case 19:
            return ie(`SuspenseList`);
        case 0:
        case 2:
        case 15:
            return e = oe(e.type, !1),
            e;
        case 11:
            return e = oe(e.type.render, !1),
            e;
        case 1:
            return e = oe(e.type, !0),
            e;
        default:
            return ``
        }
    }
    function se(e) {
        if (e == null)
            return null;
        if (typeof e == `function`)
            return e.displayName || e.name || null;
        if (typeof e == `string`)
            return e;
        switch (e) {
        case E:
            return `Fragment`;
        case T:
            return `Portal`;
        case O:
            return `Profiler`;
        case D:
            return `StrictMode`;
        case M:
            return `Suspense`;
        case ee:
            return `SuspenseList`
        }
        if (typeof e == `object`)
            switch (e.$$typeof) {
            case A:
                return (e.displayName || `Context`) + `.Consumer`;
            case k:
                return (e._context.displayName || `Context`) + `.Provider`;
            case j:
                var t = e.render;
                return e = e.displayName,
                e ||= (e = t.displayName || t.name || ``,
                e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`),
                e;
            case N:
                return t = e.displayName || null,
                t === null ? se(e.type) || `Memo` : t;
            case P:
                t = e._payload,
                e = e._init;
                try {
                    return se(e(t))
                } catch {}
            }
        return null
    }
    function ce(e) {
        var t = e.type;
        switch (e.tag) {
        case 24:
            return `Cache`;
        case 9:
            return (t.displayName || `Context`) + `.Consumer`;
        case 10:
            return (t._context.displayName || `Context`) + `.Provider`;
        case 18:
            return `DehydratedFragment`;
        case 11:
            return e = t.render,
            e = e.displayName || e.name || ``,
            t.displayName || (e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`);
        case 7:
            return `Fragment`;
        case 5:
            return t;
        case 4:
            return `Portal`;
        case 3:
            return `Root`;
        case 6:
            return `Text`;
        case 16:
            return se(t);
        case 8:
            return t === D ? `StrictMode` : `Mode`;
        case 22:
            return `Offscreen`;
        case 12:
            return `Profiler`;
        case 21:
            return `Scope`;
        case 13:
            return `Suspense`;
        case 19:
            return `SuspenseList`;
        case 25:
            return `TracingMarker`;
        case 1:
        case 0:
        case 17:
        case 2:
        case 14:
        case 15:
            if (typeof t == `function`)
                return t.displayName || t.name || null;
            if (typeof t == `string`)
                return t
        }
        return null
    }
    function le(e) {
        switch (typeof e) {
        case `boolean`:
        case `number`:
        case `string`:
        case `undefined`:
            return e;
        case `object`:
            return e;
        default:
            return ``
        }
    }
    function ue(e) {
        var t = e.type;
        return (e = e.nodeName) && e.toLowerCase() === `input` && (t === `checkbox` || t === `radio`)
    }
    function de(e) {
        var t = ue(e) ? `checked` : `value`
          , n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t)
          , r = `` + e[t];
        if (!e.hasOwnProperty(t) && n !== void 0 && typeof n.get == `function` && typeof n.set == `function`) {
            var i = n.get
              , a = n.set;
            return Object.defineProperty(e, t, {
                configurable: !0,
                get: function() {
                    return i.call(this)
                },
                set: function(e) {
                    r = `` + e,
                    a.call(this, e)
                }
            }),
            Object.defineProperty(e, t, {
                enumerable: n.enumerable
            }),
            {
                getValue: function() {
                    return r
                },
                setValue: function(e) {
                    r = `` + e
                },
                stopTracking: function() {
                    e._valueTracker = null,
                    delete e[t]
                }
            }
        }
    }
    function fe(e) {
        e._valueTracker ||= de(e)
    }
    function pe(e) {
        if (!e)
            return !1;
        var t = e._valueTracker;
        if (!t)
            return !0;
        var n = t.getValue()
          , r = ``;
        return e && (r = ue(e) ? e.checked ? `true` : `false` : e.value),
        e = r,
        e === n ? !1 : (t.setValue(e),
        !0)
    }
    function me(e) {
        if (e ||= typeof document < `u` ? document : void 0,
        e === void 0)
            return null;
        try {
            return e.activeElement || e.body
        } catch {
            return e.body
        }
    }
    function he(e, t) {
        var n = t.checked;
        return I({}, t, {
            defaultChecked: void 0,
            defaultValue: void 0,
            value: void 0,
            checked: n ?? e._wrapperState.initialChecked
        })
    }
    function ge(e, t) {
        var n = t.defaultValue == null ? `` : t.defaultValue
          , r = t.checked == null ? t.defaultChecked : t.checked;
        n = le(t.value == null ? n : t.value),
        e._wrapperState = {
            initialChecked: r,
            initialValue: n,
            controlled: t.type === `checkbox` || t.type === `radio` ? t.checked != null : t.value != null
        }
    }
    function _e(e, t) {
        t = t.checked,
        t != null && S(e, `checked`, t, !1)
    }
    function ve(e, t) {
        _e(e, t);
        var n = le(t.value)
          , r = t.type;
        if (n != null)
            r === `number` ? (n === 0 && e.value === `` || e.value != n) && (e.value = `` + n) : e.value !== `` + n && (e.value = `` + n);
        else if (r === `submit` || r === `reset`) {
            e.removeAttribute(`value`);
            return
        }
        t.hasOwnProperty(`value`) ? be(e, t.type, n) : t.hasOwnProperty(`defaultValue`) && be(e, t.type, le(t.defaultValue)),
        t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
    }
    function ye(e, t, n) {
        if (t.hasOwnProperty(`value`) || t.hasOwnProperty(`defaultValue`)) {
            var r = t.type;
            if (!(r !== `submit` && r !== `reset` || t.value !== void 0 && t.value !== null))
                return;
            t = `` + e._wrapperState.initialValue,
            n || t === e.value || (e.value = t),
            e.defaultValue = t
        }
        n = e.name,
        n !== `` && (e.name = ``),
        e.defaultChecked = !!e._wrapperState.initialChecked,
        n !== `` && (e.name = n)
    }
    function be(e, t, n) {
        (t !== `number` || me(e.ownerDocument) !== e) && (n == null ? e.defaultValue = `` + e._wrapperState.initialValue : e.defaultValue !== `` + n && (e.defaultValue = `` + n))
    }
    var R = Array.isArray;
    function xe(e, t, n, r) {
        if (e = e.options,
        t) {
            t = {};
            for (var i = 0; i < n.length; i++)
                t[`$` + n[i]] = !0;
            for (n = 0; n < e.length; n++)
                i = t.hasOwnProperty(`$` + e[n].value),
                e[n].selected !== i && (e[n].selected = i),
                i && r && (e[n].defaultSelected = !0)
        } else {
            for (n = `` + le(n),
            t = null,
            i = 0; i < e.length; i++) {
                if (e[i].value === n) {
                    e[i].selected = !0,
                    r && (e[i].defaultSelected = !0);
                    return
                }
                t !== null || e[i].disabled || (t = e[i])
            }
            t !== null && (t.selected = !0)
        }
    }
    function Se(e, t) {
        if (t.dangerouslySetInnerHTML != null)
            throw Error(r(91));
        return I({}, t, {
            value: void 0,
            defaultValue: void 0,
            children: `` + e._wrapperState.initialValue
        })
    }
    function Ce(e, t) {
        var n = t.value;
        if (n == null) {
            if (n = t.children,
            t = t.defaultValue,
            n != null) {
                if (t != null)
                    throw Error(r(92));
                if (R(n)) {
                    if (1 < n.length)
                        throw Error(r(93));
                    n = n[0]
                }
                t = n
            }
            t ??= ``,
            n = t
        }
        e._wrapperState = {
            initialValue: le(n)
        }
    }
    function we(e, t) {
        var n = le(t.value)
          , r = le(t.defaultValue);
        n != null && (n = `` + n,
        n !== e.value && (e.value = n),
        t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
        r != null && (e.defaultValue = `` + r)
    }
    function Te(e) {
        var t = e.textContent;
        t === e._wrapperState.initialValue && t !== `` && t !== null && (e.value = t)
    }
    function Ee(e) {
        switch (e) {
        case `svg`:
            return `http://www.w3.org/2000/svg`;
        case `math`:
            return `http://www.w3.org/1998/Math/MathML`;
        default:
            return `http://www.w3.org/1999/xhtml`
        }
    }
    function De(e, t) {
        return e == null || e === `http://www.w3.org/1999/xhtml` ? Ee(t) : e === `http://www.w3.org/2000/svg` && t === `foreignObject` ? `http://www.w3.org/1999/xhtml` : e
    }
    var Oe, ke = (function(e) {
        return typeof MSApp < `u` && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
            MSApp.execUnsafeLocalFunction(function() {
                return e(t, n, r, i)
            })
        }
        : e
    }
    )(function(e, t) {
        if (e.namespaceURI !== `http://www.w3.org/2000/svg` || `innerHTML`in e)
            e.innerHTML = t;
        else {
            for (Oe ||= document.createElement(`div`),
            Oe.innerHTML = `<svg>` + t.valueOf().toString() + `</svg>`,
            t = Oe.firstChild; e.firstChild; )
                e.removeChild(e.firstChild);
            for (; t.firstChild; )
                e.appendChild(t.firstChild)
        }
    });
    function Ae(e, t) {
        if (t) {
            var n = e.firstChild;
            if (n && n === e.lastChild && n.nodeType === 3) {
                n.nodeValue = t;
                return
            }
        }
        e.textContent = t
    }
    var je = {
        animationIterationCount: !0,
        aspectRatio: !0,
        borderImageOutset: !0,
        borderImageSlice: !0,
        borderImageWidth: !0,
        boxFlex: !0,
        boxFlexGroup: !0,
        boxOrdinalGroup: !0,
        columnCount: !0,
        columns: !0,
        flex: !0,
        flexGrow: !0,
        flexPositive: !0,
        flexShrink: !0,
        flexNegative: !0,
        flexOrder: !0,
        gridArea: !0,
        gridRow: !0,
        gridRowEnd: !0,
        gridRowSpan: !0,
        gridRowStart: !0,
        gridColumn: !0,
        gridColumnEnd: !0,
        gridColumnSpan: !0,
        gridColumnStart: !0,
        fontWeight: !0,
        lineClamp: !0,
        lineHeight: !0,
        opacity: !0,
        order: !0,
        orphans: !0,
        tabSize: !0,
        widows: !0,
        zIndex: !0,
        zoom: !0,
        fillOpacity: !0,
        floodOpacity: !0,
        stopOpacity: !0,
        strokeDasharray: !0,
        strokeDashoffset: !0,
        strokeMiterlimit: !0,
        strokeOpacity: !0,
        strokeWidth: !0
    }
      , Me = [`Webkit`, `ms`, `Moz`, `O`];
    Object.keys(je).forEach(function(e) {
        Me.forEach(function(t) {
            t = t + e.charAt(0).toUpperCase() + e.substring(1),
            je[t] = je[e]
        })
    });
    function Ne(e, t, n) {
        return t == null || typeof t == `boolean` || t === `` ? `` : n || typeof t != `number` || t === 0 || je.hasOwnProperty(e) && je[e] ? (`` + t).trim() : t + `px`
    }
    function Pe(e, t) {
        for (var n in e = e.style,
        t)
            if (t.hasOwnProperty(n)) {
                var r = n.indexOf(`--`) === 0
                  , i = Ne(n, t[n], r);
                n === `float` && (n = `cssFloat`),
                r ? e.setProperty(n, i) : e[n] = i
            }
    }
    var Fe = I({
        menuitem: !0
    }, {
        area: !0,
        base: !0,
        br: !0,
        col: !0,
        embed: !0,
        hr: !0,
        img: !0,
        input: !0,
        keygen: !0,
        link: !0,
        meta: !0,
        param: !0,
        source: !0,
        track: !0,
        wbr: !0
    });
    function Ie(e, t) {
        if (t) {
            if (Fe[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
                throw Error(r(137, e));
            if (t.dangerouslySetInnerHTML != null) {
                if (t.children != null)
                    throw Error(r(60));
                if (typeof t.dangerouslySetInnerHTML != `object` || !(`__html`in t.dangerouslySetInnerHTML))
                    throw Error(r(61))
            }
            if (t.style != null && typeof t.style != `object`)
                throw Error(r(62))
        }
    }
    function Le(e, t) {
        if (e.indexOf(`-`) === -1)
            return typeof t.is == `string`;
        switch (e) {
        case `annotation-xml`:
        case `color-profile`:
        case `font-face`:
        case `font-face-src`:
        case `font-face-uri`:
        case `font-face-format`:
        case `font-face-name`:
        case `missing-glyph`:
            return !1;
        default:
            return !0
        }
    }
    var Re = null;
    function ze(e) {
        return e = e.target || e.srcElement || window,
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
    }
    var Be = null
      , Ve = null
      , He = null;
    function Ue(e) {
        if (e = zi(e)) {
            if (typeof Be != `function`)
                throw Error(r(280));
            var t = e.stateNode;
            t && (t = Vi(t),
            Be(e.stateNode, e.type, t))
        }
    }
    function We(e) {
        Ve ? He ? He.push(e) : He = [e] : Ve = e
    }
    function Ge() {
        if (Ve) {
            var e = Ve
              , t = He;
            if (He = Ve = null,
            Ue(e),
            t)
                for (e = 0; e < t.length; e++)
                    Ue(t[e])
        }
    }
    function Ke(e, t) {
        return e(t)
    }
    function qe() {}
    var Je = !1;
    function Ye(e, t, n) {
        if (Je)
            return e(t, n);
        Je = !0;
        try {
            return Ke(e, t, n)
        } finally {
            Je = !1,
            (Ve !== null || He !== null) && (qe(),
            Ge())
        }
    }
    function Xe(e, t) {
        var n = e.stateNode;
        if (n === null)
            return null;
        var i = Vi(n);
        if (i === null)
            return null;
        n = i[t];
        a: switch (t) {
        case `onClick`:
        case `onClickCapture`:
        case `onDoubleClick`:
        case `onDoubleClickCapture`:
        case `onMouseDown`:
        case `onMouseDownCapture`:
        case `onMouseMove`:
        case `onMouseMoveCapture`:
        case `onMouseUp`:
        case `onMouseUpCapture`:
        case `onMouseEnter`:
            (i = !i.disabled) || (e = e.type,
            i = !(e === `button` || e === `input` || e === `select` || e === `textarea`)),
            e = !i;
            break a;
        default:
            e = !1
        }
        if (e)
            return null;
        if (n && typeof n != `function`)
            throw Error(r(231, t, typeof n));
        return n
    }
    var Ze = !1;
    if (u)
        try {
            var Qe = {};
            Object.defineProperty(Qe, "passive", {
                get: function() {
                    Ze = !0
                }
            }),
            window.addEventListener(`test`, Qe, Qe),
            window.removeEventListener(`test`, Qe, Qe)
        } catch {
            Ze = !1
        }
    function $e(e, t, n, r, i, a, o, s, c) {
        var l = Array.prototype.slice.call(arguments, 3);
        try {
            t.apply(n, l)
        } catch (e) {
            this.onError(e)
        }
    }
    var et = !1
      , tt = null
      , nt = !1
      , rt = null
      , it = {
        onError: function(e) {
            et = !0,
            tt = e
        }
    };
    function at(e, t, n, r, i, a, o, s, c) {
        et = !1,
        tt = null,
        $e.apply(it, arguments)
    }
    function ot(e, t, n, i, a, o, s, c, l) {
        if (at.apply(this, arguments),
        et) {
            if (et) {
                var u = tt;
                et = !1,
                tt = null
            } else
                throw Error(r(198));
            nt || (nt = !0,
            rt = u)
        }
    }
    function st(e) {
        var t = e
          , n = e;
        if (e.alternate)
            for (; t.return; )
                t = t.return;
        else {
            e = t;
            do
                t = e,
                t.flags & 4098 && (n = t.return),
                e = t.return;
            while (e)
        }
        return t.tag === 3 ? n : null
    }
    function ct(e) {
        if (e.tag === 13) {
            var t = e.memoizedState;
            if (t === null && (e = e.alternate,
            e !== null && (t = e.memoizedState)),
            t !== null)
                return t.dehydrated
        }
        return null
    }
    function lt(e) {
        if (st(e) !== e)
            throw Error(r(188))
    }
    function ut(e) {
        var t = e.alternate;
        if (!t) {
            if (t = st(e),
            t === null)
                throw Error(r(188));
            return t === e ? e : null
        }
        for (var n = e, i = t; ; ) {
            var a = n.return;
            if (a === null)
                break;
            var o = a.alternate;
            if (o === null) {
                if (i = a.return,
                i !== null) {
                    n = i;
                    continue
                }
                break
            }
            if (a.child === o.child) {
                for (o = a.child; o; ) {
                    if (o === n)
                        return lt(a),
                        e;
                    if (o === i)
                        return lt(a),
                        t;
                    o = o.sibling
                }
                throw Error(r(188))
            }
            if (n.return !== i.return)
                n = a,
                i = o;
            else {
                for (var s = !1, c = a.child; c; ) {
                    if (c === n) {
                        s = !0,
                        n = a,
                        i = o;
                        break
                    }
                    if (c === i) {
                        s = !0,
                        i = a,
                        n = o;
                        break
                    }
                    c = c.sibling
                }
                if (!s) {
                    for (c = o.child; c; ) {
                        if (c === n) {
                            s = !0,
                            n = o,
                            i = a;
                            break
                        }
                        if (c === i) {
                            s = !0,
                            i = o,
                            n = a;
                            break
                        }
                        c = c.sibling
                    }
                    if (!s)
                        throw Error(r(189))
                }
            }
            if (n.alternate !== i)
                throw Error(r(190))
        }
        if (n.tag !== 3)
            throw Error(r(188));
        return n.stateNode.current === n ? e : t
    }
    function dt(e) {
        return e = ut(e),
        e === null ? null : ft(e)
    }
    function ft(e) {
        if (e.tag === 5 || e.tag === 6)
            return e;
        for (e = e.child; e !== null; ) {
            var t = ft(e);
            if (t !== null)
                return t;
            e = e.sibling
        }
        return null
    }
    var pt = n.unstable_scheduleCallback
      , mt = n.unstable_cancelCallback
      , ht = n.unstable_shouldYield
      , gt = n.unstable_requestPaint
      , z = n.unstable_now
      , _t = n.unstable_getCurrentPriorityLevel
      , vt = n.unstable_ImmediatePriority
      , yt = n.unstable_UserBlockingPriority
      , bt = n.unstable_NormalPriority
      , xt = n.unstable_LowPriority
      , St = n.unstable_IdlePriority
      , Ct = null
      , wt = null;
    function Tt(e) {
        if (wt && typeof wt.onCommitFiberRoot == `function`)
            try {
                wt.onCommitFiberRoot(Ct, e, void 0, (e.current.flags & 128) == 128)
            } catch {}
    }
    var Et = Math.clz32 ? Math.clz32 : kt
      , Dt = Math.log
      , Ot = Math.LN2;
    function kt(e) {
        return e >>>= 0,
        e === 0 ? 32 : 31 - (Dt(e) / Ot | 0) | 0
    }
    var At = 64
      , jt = 4194304;
    function Mt(e) {
        switch (e & -e) {
        case 1:
            return 1;
        case 2:
            return 2;
        case 4:
            return 4;
        case 8:
            return 8;
        case 16:
            return 16;
        case 32:
            return 32;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return e & 4194240;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
            return e & 130023424;
        case 134217728:
            return 134217728;
        case 268435456:
            return 268435456;
        case 536870912:
            return 536870912;
        case 1073741824:
            return 1073741824;
        default:
            return e
        }
    }
    function Nt(e, t) {
        var n = e.pendingLanes;
        if (n === 0)
            return 0;
        var r = 0
          , i = e.suspendedLanes
          , a = e.pingedLanes
          , o = n & 268435455;
        if (o !== 0) {
            var s = o & ~i;
            s === 0 ? (a &= o,
            a !== 0 && (r = Mt(a))) : r = Mt(s)
        } else
            o = n & ~i,
            o === 0 ? a !== 0 && (r = Mt(a)) : r = Mt(o);
        if (r === 0)
            return 0;
        if (t !== 0 && t !== r && (t & i) === 0 && (i = r & -r,
        a = t & -t,
        i >= a || i === 16 && a & 4194240))
            return t;
        if (r & 4 && (r |= n & 16),
        t = e.entangledLanes,
        t !== 0)
            for (e = e.entanglements,
            t &= r; 0 < t; )
                n = 31 - Et(t),
                i = 1 << n,
                r |= e[n],
                t &= ~i;
        return r
    }
    function Pt(e, t) {
        switch (e) {
        case 1:
        case 2:
        case 4:
            return t + 250;
        case 8:
        case 16:
        case 32:
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
            return -1;
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
            return -1;
        default:
            return -1
        }
    }
    function Ft(e, t) {
        for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes; 0 < a; ) {
            var o = 31 - Et(a)
              , s = 1 << o
              , c = i[o];
            c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = Pt(s, t)) : c <= t && (e.expiredLanes |= s),
            a &= ~s
        }
    }
    function It(e) {
        return e = e.pendingLanes & -1073741825,
        e === 0 ? e & 1073741824 ? 1073741824 : 0 : e
    }
    function Lt() {
        var e = At;
        return At <<= 1,
        !(At & 4194240) && (At = 64),
        e
    }
    function Rt(e) {
        for (var t = [], n = 0; 31 > n; n++)
            t.push(e);
        return t
    }
    function zt(e, t, n) {
        e.pendingLanes |= t,
        t !== 536870912 && (e.suspendedLanes = 0,
        e.pingedLanes = 0),
        e = e.eventTimes,
        t = 31 - Et(t),
        e[t] = n
    }
    function Bt(e, t) {
        var n = e.pendingLanes & ~t;
        e.pendingLanes = t,
        e.suspendedLanes = 0,
        e.pingedLanes = 0,
        e.expiredLanes &= t,
        e.mutableReadLanes &= t,
        e.entangledLanes &= t,
        t = e.entanglements;
        var r = e.eventTimes;
        for (e = e.expirationTimes; 0 < n; ) {
            var i = 31 - Et(n)
              , a = 1 << i;
            t[i] = 0,
            r[i] = -1,
            e[i] = -1,
            n &= ~a
        }
    }
    function Vt(e, t) {
        var n = e.entangledLanes |= t;
        for (e = e.entanglements; n; ) {
            var r = 31 - Et(n)
              , i = 1 << r;
            i & t | e[r] & t && (e[r] |= t),
            n &= ~i
        }
    }
    var B = 0;
    function Ht(e) {
        return e &= -e,
        1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
    }
    var Ut, Wt, Gt, Kt, qt, Jt = !1, Yt = [], Xt = null, V = null, Zt = null, Qt = new Map, $t = new Map, en = [], tn = `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit`.split(` `);
    function nn(e, t) {
        switch (e) {
        case `focusin`:
        case `focusout`:
            Xt = null;
            break;
        case `dragenter`:
        case `dragleave`:
            V = null;
            break;
        case `mouseover`:
        case `mouseout`:
            Zt = null;
            break;
        case `pointerover`:
        case `pointerout`:
            Qt.delete(t.pointerId);
            break;
        case `gotpointercapture`:
        case `lostpointercapture`:
            $t.delete(t.pointerId)
        }
    }
    function rn(e, t, n, r, i, a) {
        return e === null || e.nativeEvent !== a ? (e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: r,
            nativeEvent: a,
            targetContainers: [i]
        },
        t !== null && (t = zi(t),
        t !== null && Wt(t)),
        e) : (e.eventSystemFlags |= r,
        t = e.targetContainers,
        i !== null && t.indexOf(i) === -1 && t.push(i),
        e)
    }
    function an(e, t, n, r, i) {
        switch (t) {
        case `focusin`:
            return Xt = rn(Xt, e, t, n, r, i),
            !0;
        case `dragenter`:
            return V = rn(V, e, t, n, r, i),
            !0;
        case `mouseover`:
            return Zt = rn(Zt, e, t, n, r, i),
            !0;
        case `pointerover`:
            var a = i.pointerId;
            return Qt.set(a, rn(Qt.get(a) || null, e, t, n, r, i)),
            !0;
        case `gotpointercapture`:
            return a = i.pointerId,
            $t.set(a, rn($t.get(a) || null, e, t, n, r, i)),
            !0
        }
        return !1
    }
    function on(e) {
        var t = Ri(e.target);
        if (t !== null) {
            var n = st(t);
            if (n !== null) {
                if (t = n.tag,
                t === 13) {
                    if (t = ct(n),
                    t !== null) {
                        e.blockedOn = t,
                        qt(e.priority, function() {
                            Gt(n)
                        });
                        return
                    }
                } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                    e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                    return
                }
            }
        }
        e.blockedOn = null
    }
    function sn(e) {
        if (e.blockedOn !== null)
            return !1;
        for (var t = e.targetContainers; 0 < t.length; ) {
            var n = vn(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
            if (n === null) {
                n = e.nativeEvent;
                var r = new n.constructor(n.type,n);
                Re = r,
                n.target.dispatchEvent(r),
                Re = null
            } else
                return t = zi(n),
                t !== null && Wt(t),
                e.blockedOn = n,
                !1;
            t.shift()
        }
        return !0
    }
    function cn(e, t, n) {
        sn(e) && n.delete(t)
    }
    function ln() {
        Jt = !1,
        Xt !== null && sn(Xt) && (Xt = null),
        V !== null && sn(V) && (V = null),
        Zt !== null && sn(Zt) && (Zt = null),
        Qt.forEach(cn),
        $t.forEach(cn)
    }
    function un(e, t) {
        e.blockedOn === t && (e.blockedOn = null,
        Jt || (Jt = !0,
        n.unstable_scheduleCallback(n.unstable_NormalPriority, ln)))
    }
    function dn(e) {
        function t(t) {
            return un(t, e)
        }
        if (0 < Yt.length) {
            un(Yt[0], e);
            for (var n = 1; n < Yt.length; n++) {
                var r = Yt[n];
                r.blockedOn === e && (r.blockedOn = null)
            }
        }
        for (Xt !== null && un(Xt, e),
        V !== null && un(V, e),
        Zt !== null && un(Zt, e),
        Qt.forEach(t),
        $t.forEach(t),
        n = 0; n < en.length; n++)
            r = en[n],
            r.blockedOn === e && (r.blockedOn = null);
        for (; 0 < en.length && (n = en[0],
        n.blockedOn === null); )
            on(n),
            n.blockedOn === null && en.shift()
    }
    var fn = C.ReactCurrentBatchConfig
      , pn = !0;
    function mn(e, t, n, r) {
        var i = B
          , a = fn.transition;
        fn.transition = null;
        try {
            B = 1,
            gn(e, t, n, r)
        } finally {
            B = i,
            fn.transition = a
        }
    }
    function hn(e, t, n, r) {
        var i = B
          , a = fn.transition;
        fn.transition = null;
        try {
            B = 4,
            gn(e, t, n, r)
        } finally {
            B = i,
            fn.transition = a
        }
    }
    function gn(e, t, n, r) {
        if (pn) {
            var i = vn(e, t, n, r);
            if (i === null)
                ui(e, t, r, _n, n),
                nn(e, r);
            else if (an(i, e, t, n, r))
                r.stopPropagation();
            else if (nn(e, r),
            t & 4 && -1 < tn.indexOf(e)) {
                for (; i !== null; ) {
                    var a = zi(i);
                    if (a !== null && Ut(a),
                    a = vn(e, t, n, r),
                    a === null && ui(e, t, r, _n, n),
                    a === i)
                        break;
                    i = a
                }
                i !== null && r.stopPropagation()
            } else
                ui(e, t, r, null, n)
        }
    }
    var _n = null;
    function vn(e, t, n, r) {
        if (_n = null,
        e = ze(r),
        e = Ri(e),
        e !== null)
            if (t = st(e),
            t === null)
                e = null;
            else if (n = t.tag,
            n === 13) {
                if (e = ct(t),
                e !== null)
                    return e;
                e = null
            } else if (n === 3) {
                if (t.stateNode.current.memoizedState.isDehydrated)
                    return t.tag === 3 ? t.stateNode.containerInfo : null;
                e = null
            } else
                t !== e && (e = null);
        return _n = e,
        null
    }
    function yn(e) {
        switch (e) {
        case `cancel`:
        case `click`:
        case `close`:
        case `contextmenu`:
        case `copy`:
        case `cut`:
        case `auxclick`:
        case `dblclick`:
        case `dragend`:
        case `dragstart`:
        case `drop`:
        case `focusin`:
        case `focusout`:
        case `input`:
        case `invalid`:
        case `keydown`:
        case `keypress`:
        case `keyup`:
        case `mousedown`:
        case `mouseup`:
        case `paste`:
        case `pause`:
        case `play`:
        case `pointercancel`:
        case `pointerdown`:
        case `pointerup`:
        case `ratechange`:
        case `reset`:
        case `resize`:
        case `seeked`:
        case `submit`:
        case `touchcancel`:
        case `touchend`:
        case `touchstart`:
        case `volumechange`:
        case `change`:
        case `selectionchange`:
        case `textInput`:
        case `compositionstart`:
        case `compositionend`:
        case `compositionupdate`:
        case `beforeblur`:
        case `afterblur`:
        case `beforeinput`:
        case `blur`:
        case `fullscreenchange`:
        case `focus`:
        case `hashchange`:
        case `popstate`:
        case `select`:
        case `selectstart`:
            return 1;
        case `drag`:
        case `dragenter`:
        case `dragexit`:
        case `dragleave`:
        case `dragover`:
        case `mousemove`:
        case `mouseout`:
        case `mouseover`:
        case `pointermove`:
        case `pointerout`:
        case `pointerover`:
        case `scroll`:
        case `toggle`:
        case `touchmove`:
        case `wheel`:
        case `mouseenter`:
        case `mouseleave`:
        case `pointerenter`:
        case `pointerleave`:
            return 4;
        case `message`:
            switch (_t()) {
            case vt:
                return 1;
            case yt:
                return 4;
            case bt:
            case xt:
                return 16;
            case St:
                return 536870912;
            default:
                return 16
            }
        default:
            return 16
        }
    }
    var bn = null
      , xn = null
      , Sn = null;
    function Cn() {
        if (Sn)
            return Sn;
        var e, t = xn, n = t.length, r, i = `value`in bn ? bn.value : bn.textContent, a = i.length;
        for (e = 0; e < n && t[e] === i[e]; e++)
            ;
        var o = n - e;
        for (r = 1; r <= o && t[n - r] === i[a - r]; r++)
            ;
        return Sn = i.slice(e, 1 < r ? 1 - r : void 0)
    }
    function wn(e) {
        var t = e.keyCode;
        return `charCode`in e ? (e = e.charCode,
        e === 0 && t === 13 && (e = 13)) : e = t,
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
    }
    function Tn() {
        return !0
    }
    function En() {
        return !1
    }
    function Dn(e) {
        function t(t, n, r, i, a) {
            for (var o in this._reactName = t,
            this._targetInst = r,
            this.type = n,
            this.nativeEvent = i,
            this.target = a,
            this.currentTarget = null,
            e)
                e.hasOwnProperty(o) && (t = e[o],
                this[o] = t ? t(i) : i[o]);
            return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Tn : En,
            this.isPropagationStopped = En,
            this
        }
        return I(t.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var e = this.nativeEvent;
                e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != `unknown` && (e.returnValue = !1),
                this.isDefaultPrevented = Tn)
            },
            stopPropagation: function() {
                var e = this.nativeEvent;
                e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != `unknown` && (e.cancelBubble = !0),
                this.isPropagationStopped = Tn)
            },
            persist: function() {},
            isPersistent: Tn
        }),
        t
    }
    var On = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(e) {
            return e.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    }, kn = Dn(On), An = I({}, On, {
        view: 0,
        detail: 0
    }), jn = Dn(An), Mn, Nn, Pn, Fn = I({}, An, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: Kn,
        button: 0,
        buttons: 0,
        relatedTarget: function(e) {
            return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
        },
        movementX: function(e) {
            return `movementX`in e ? e.movementX : (e !== Pn && (Pn && e.type === `mousemove` ? (Mn = e.screenX - Pn.screenX,
            Nn = e.screenY - Pn.screenY) : Nn = Mn = 0,
            Pn = e),
            Mn)
        },
        movementY: function(e) {
            return `movementY`in e ? e.movementY : Nn
        }
    }), In = Dn(Fn), Ln = Dn(I({}, Fn, {
        dataTransfer: 0
    })), Rn = Dn(I({}, An, {
        relatedTarget: 0
    })), zn = Dn(I({}, On, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    })), Bn = Dn(I({}, On, {
        clipboardData: function(e) {
            return `clipboardData`in e ? e.clipboardData : window.clipboardData
        }
    })), Vn = Dn(I({}, On, {
        data: 0
    })), Hn = {
        Esc: `Escape`,
        Spacebar: ` `,
        Left: `ArrowLeft`,
        Up: `ArrowUp`,
        Right: `ArrowRight`,
        Down: `ArrowDown`,
        Del: `Delete`,
        Win: `OS`,
        Menu: `ContextMenu`,
        Apps: `ContextMenu`,
        Scroll: `ScrollLock`,
        MozPrintableKey: `Unidentified`
    }, Un = {
        8: `Backspace`,
        9: `Tab`,
        12: `Clear`,
        13: `Enter`,
        16: `Shift`,
        17: `Control`,
        18: `Alt`,
        19: `Pause`,
        20: `CapsLock`,
        27: `Escape`,
        32: ` `,
        33: `PageUp`,
        34: `PageDown`,
        35: `End`,
        36: `Home`,
        37: `ArrowLeft`,
        38: `ArrowUp`,
        39: `ArrowRight`,
        40: `ArrowDown`,
        45: `Insert`,
        46: `Delete`,
        112: `F1`,
        113: `F2`,
        114: `F3`,
        115: `F4`,
        116: `F5`,
        117: `F6`,
        118: `F7`,
        119: `F8`,
        120: `F9`,
        121: `F10`,
        122: `F11`,
        123: `F12`,
        144: `NumLock`,
        145: `ScrollLock`,
        224: `Meta`
    }, Wn = {
        Alt: `altKey`,
        Control: `ctrlKey`,
        Meta: `metaKey`,
        Shift: `shiftKey`
    };
    function Gn(e) {
        var t = this.nativeEvent;
        return t.getModifierState ? t.getModifierState(e) : (e = Wn[e]) ? !!t[e] : !1
    }
    function Kn() {
        return Gn
    }
    var qn = Dn(I({}, An, {
        key: function(e) {
            if (e.key) {
                var t = Hn[e.key] || e.key;
                if (t !== `Unidentified`)
                    return t
            }
            return e.type === `keypress` ? (e = wn(e),
            e === 13 ? `Enter` : String.fromCharCode(e)) : e.type === `keydown` || e.type === `keyup` ? Un[e.keyCode] || `Unidentified` : ``
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: Kn,
        charCode: function(e) {
            return e.type === `keypress` ? wn(e) : 0
        },
        keyCode: function(e) {
            return e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0
        },
        which: function(e) {
            return e.type === `keypress` ? wn(e) : e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0
        }
    }))
      , Jn = Dn(I({}, Fn, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
    }))
      , Yn = Dn(I({}, An, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: Kn
    }))
      , Xn = Dn(I({}, On, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }))
      , Zn = Dn(I({}, Fn, {
        deltaX: function(e) {
            return `deltaX`in e ? e.deltaX : `wheelDeltaX`in e ? -e.wheelDeltaX : 0
        },
        deltaY: function(e) {
            return `deltaY`in e ? e.deltaY : `wheelDeltaY`in e ? -e.wheelDeltaY : `wheelDelta`in e ? -e.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    }))
      , Qn = [9, 13, 27, 32]
      , $n = u && `CompositionEvent`in window
      , er = null;
    u && `documentMode`in document && (er = document.documentMode);
    var tr = u && `TextEvent`in window && !er
      , nr = u && (!$n || er && 8 < er && 11 >= er)
      , rr = ` `
      , ir = !1;
    function ar(e, t) {
        switch (e) {
        case `keyup`:
            return Qn.indexOf(t.keyCode) !== -1;
        case `keydown`:
            return t.keyCode !== 229;
        case `keypress`:
        case `mousedown`:
        case `focusout`:
            return !0;
        default:
            return !1
        }
    }
    function or(e) {
        return e = e.detail,
        typeof e == `object` && `data`in e ? e.data : null
    }
    var H = !1;
    function sr(e, t) {
        switch (e) {
        case `compositionend`:
            return or(t);
        case `keypress`:
            return t.which === 32 ? (ir = !0,
            rr) : null;
        case `textInput`:
            return e = t.data,
            e === rr && ir ? null : e;
        default:
            return null
        }
    }
    function cr(e, t) {
        if (H)
            return e === `compositionend` || !$n && ar(e, t) ? (e = Cn(),
            Sn = xn = bn = null,
            H = !1,
            e) : null;
        switch (e) {
        case `paste`:
            return null;
        case `keypress`:
            if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                if (t.char && 1 < t.char.length)
                    return t.char;
                if (t.which)
                    return String.fromCharCode(t.which)
            }
            return null;
        case `compositionend`:
            return nr && t.locale !== `ko` ? null : t.data;
        default:
            return null
        }
    }
    var lr = {
        color: !0,
        date: !0,
        datetime: !0,
        "datetime-local": !0,
        email: !0,
        month: !0,
        number: !0,
        password: !0,
        range: !0,
        search: !0,
        tel: !0,
        text: !0,
        time: !0,
        url: !0,
        week: !0
    };
    function ur(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t === `input` ? !!lr[e.type] : t === `textarea`
    }
    function dr(e, t, n, r) {
        We(r),
        t = fi(t, `onChange`),
        0 < t.length && (n = new kn(`onChange`,`change`,null,n,r),
        e.push({
            event: n,
            listeners: t
        }))
    }
    var fr = null
      , pr = null;
    function mr(e) {
        ai(e, 0)
    }
    function hr(e) {
        if (pe(Bi(e)))
            return e
    }
    function gr(e, t) {
        if (e === `change`)
            return t
    }
    var _r = !1;
    if (u) {
        var vr;
        if (u) {
            var yr = `oninput`in document;
            if (!yr) {
                var br = document.createElement(`div`);
                br.setAttribute(`oninput`, `return;`),
                yr = typeof br.oninput == `function`
            }
            vr = yr
        } else
            vr = !1;
        _r = vr && (!document.documentMode || 9 < document.documentMode)
    }
    function xr() {
        fr && (fr.detachEvent(`onpropertychange`, Sr),
        pr = fr = null)
    }
    function Sr(e) {
        if (e.propertyName === `value` && hr(pr)) {
            var t = [];
            dr(t, pr, e, ze(e)),
            Ye(mr, t)
        }
    }
    function Cr(e, t, n) {
        e === `focusin` ? (xr(),
        fr = t,
        pr = n,
        fr.attachEvent(`onpropertychange`, Sr)) : e === `focusout` && xr()
    }
    function wr(e) {
        if (e === `selectionchange` || e === `keyup` || e === `keydown`)
            return hr(pr)
    }
    function Tr(e, t) {
        if (e === `click`)
            return hr(t)
    }
    function Er(e, t) {
        if (e === `input` || e === `change`)
            return hr(t)
    }
    function Dr(e, t) {
        return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t
    }
    var Or = typeof Object.is == `function` ? Object.is : Dr;
    function kr(e, t) {
        if (Or(e, t))
            return !0;
        if (typeof e != `object` || !e || typeof t != `object` || !t)
            return !1;
        var n = Object.keys(e)
          , r = Object.keys(t);
        if (n.length !== r.length)
            return !1;
        for (r = 0; r < n.length; r++) {
            var i = n[r];
            if (!d.call(t, i) || !Or(e[i], t[i]))
                return !1
        }
        return !0
    }
    function Ar(e) {
        for (; e && e.firstChild; )
            e = e.firstChild;
        return e
    }
    function jr(e, t) {
        var n = Ar(e);
        e = 0;
        for (var r; n; ) {
            if (n.nodeType === 3) {
                if (r = e + n.textContent.length,
                e <= t && r >= t)
                    return {
                        node: n,
                        offset: t - e
                    };
                e = r
            }
            a: {
                for (; n; ) {
                    if (n.nextSibling) {
                        n = n.nextSibling;
                        break a
                    }
                    n = n.parentNode
                }
                n = void 0
            }
            n = Ar(n)
        }
    }
    function Mr(e, t) {
        return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Mr(e, t.parentNode) : `contains`in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
    }
    function Nr() {
        for (var e = window, t = me(); t instanceof e.HTMLIFrameElement; ) {
            try {
                var n = typeof t.contentWindow.location.href == `string`
            } catch {
                n = !1
            }
            if (n)
                e = t.contentWindow;
            else
                break;
            t = me(e.document)
        }
        return t
    }
    function Pr(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t && (t === `input` && (e.type === `text` || e.type === `search` || e.type === `tel` || e.type === `url` || e.type === `password`) || t === `textarea` || e.contentEditable === `true`)
    }
    function Fr(e) {
        var t = Nr()
          , n = e.focusedElem
          , r = e.selectionRange;
        if (t !== n && n && n.ownerDocument && Mr(n.ownerDocument.documentElement, n)) {
            if (r !== null && Pr(n)) {
                if (t = r.start,
                e = r.end,
                e === void 0 && (e = t),
                `selectionStart`in n)
                    n.selectionStart = t,
                    n.selectionEnd = Math.min(e, n.value.length);
                else if (e = (t = n.ownerDocument || document) && t.defaultView || window,
                e.getSelection) {
                    e = e.getSelection();
                    var i = n.textContent.length
                      , a = Math.min(r.start, i);
                    r = r.end === void 0 ? a : Math.min(r.end, i),
                    !e.extend && a > r && (i = r,
                    r = a,
                    a = i),
                    i = jr(n, a);
                    var o = jr(n, r);
                    i && o && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== o.node || e.focusOffset !== o.offset) && (t = t.createRange(),
                    t.setStart(i.node, i.offset),
                    e.removeAllRanges(),
                    a > r ? (e.addRange(t),
                    e.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset),
                    e.addRange(t)))
                }
            }
            for (t = [],
            e = n; e = e.parentNode; )
                e.nodeType === 1 && t.push({
                    element: e,
                    left: e.scrollLeft,
                    top: e.scrollTop
                });
            for (typeof n.focus == `function` && n.focus(),
            n = 0; n < t.length; n++)
                e = t[n],
                e.element.scrollLeft = e.left,
                e.element.scrollTop = e.top
        }
    }
    var Ir = u && `documentMode`in document && 11 >= document.documentMode
      , Lr = null
      , Rr = null
      , zr = null
      , Br = !1;
    function Vr(e, t, n) {
        var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
        Br || Lr == null || Lr !== me(r) || (r = Lr,
        `selectionStart`in r && Pr(r) ? r = {
            start: r.selectionStart,
            end: r.selectionEnd
        } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(),
        r = {
            anchorNode: r.anchorNode,
            anchorOffset: r.anchorOffset,
            focusNode: r.focusNode,
            focusOffset: r.focusOffset
        }),
        zr && kr(zr, r) || (zr = r,
        r = fi(Rr, `onSelect`),
        0 < r.length && (t = new kn(`onSelect`,`select`,null,t,n),
        e.push({
            event: t,
            listeners: r
        }),
        t.target = Lr)))
    }
    function Hr(e, t) {
        var n = {};
        return n[e.toLowerCase()] = t.toLowerCase(),
        n[`Webkit` + e] = `webkit` + t,
        n[`Moz` + e] = `moz` + t,
        n
    }
    var Ur = {
        animationend: Hr(`Animation`, `AnimationEnd`),
        animationiteration: Hr(`Animation`, `AnimationIteration`),
        animationstart: Hr(`Animation`, `AnimationStart`),
        transitionend: Hr(`Transition`, `TransitionEnd`)
    }
      , Wr = {}
      , Gr = {};
    u && (Gr = document.createElement(`div`).style,
    `AnimationEvent`in window || (delete Ur.animationend.animation,
    delete Ur.animationiteration.animation,
    delete Ur.animationstart.animation),
    `TransitionEvent`in window || delete Ur.transitionend.transition);
    function Kr(e) {
        if (Wr[e])
            return Wr[e];
        if (!Ur[e])
            return e;
        var t = Ur[e], n;
        for (n in t)
            if (t.hasOwnProperty(n) && n in Gr)
                return Wr[e] = t[n];
        return e
    }
    var qr = Kr(`animationend`)
      , Jr = Kr(`animationiteration`)
      , Yr = Kr(`animationstart`)
      , Xr = Kr(`transitionend`)
      , Zr = new Map
      , Qr = `abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);
    function $r(e, t) {
        Zr.set(e, t),
        c(t, [e])
    }
    for (var ei = 0; ei < Qr.length; ei++) {
        var ti = Qr[ei];
        $r(ti.toLowerCase(), `on` + (ti[0].toUpperCase() + ti.slice(1)))
    }
    $r(qr, `onAnimationEnd`),
    $r(Jr, `onAnimationIteration`),
    $r(Yr, `onAnimationStart`),
    $r(`dblclick`, `onDoubleClick`),
    $r(`focusin`, `onFocus`),
    $r(`focusout`, `onBlur`),
    $r(Xr, `onTransitionEnd`),
    l(`onMouseEnter`, [`mouseout`, `mouseover`]),
    l(`onMouseLeave`, [`mouseout`, `mouseover`]),
    l(`onPointerEnter`, [`pointerout`, `pointerover`]),
    l(`onPointerLeave`, [`pointerout`, `pointerover`]),
    c(`onChange`, `change click focusin focusout input keydown keyup selectionchange`.split(` `)),
    c(`onSelect`, `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),
    c(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]),
    c(`onCompositionEnd`, `compositionend focusout keydown keypress keyup mousedown`.split(` `)),
    c(`onCompositionStart`, `compositionstart focusout keydown keypress keyup mousedown`.split(` `)),
    c(`onCompositionUpdate`, `compositionupdate focusout keydown keypress keyup mousedown`.split(` `));
    var ni = `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `)
      , ri = new Set(`cancel close invalid load scroll toggle`.split(` `).concat(ni));
    function ii(e, t, n) {
        var r = e.type || `unknown-event`;
        e.currentTarget = n,
        ot(r, t, void 0, e),
        e.currentTarget = null
    }
    function ai(e, t) {
        t = (t & 4) != 0;
        for (var n = 0; n < e.length; n++) {
            var r = e[n]
              , i = r.event;
            r = r.listeners;
            a: {
                var a = void 0;
                if (t)
                    for (var o = r.length - 1; 0 <= o; o--) {
                        var s = r[o]
                          , c = s.instance
                          , l = s.currentTarget;
                        if (s = s.listener,
                        c !== a && i.isPropagationStopped())
                            break a;
                        ii(i, s, l),
                        a = c
                    }
                else
                    for (o = 0; o < r.length; o++) {
                        if (s = r[o],
                        c = s.instance,
                        l = s.currentTarget,
                        s = s.listener,
                        c !== a && i.isPropagationStopped())
                            break a;
                        ii(i, s, l),
                        a = c
                    }
            }
        }
        if (nt)
            throw e = rt,
            nt = !1,
            rt = null,
            e
    }
    function U(e, t) {
        var n = t[Fi];
        n === void 0 && (n = t[Fi] = new Set);
        var r = e + `__bubble`;
        n.has(r) || (li(t, e, 2, !1),
        n.add(r))
    }
    function oi(e, t, n) {
        var r = 0;
        t && (r |= 4),
        li(n, e, r, t)
    }
    var si = `_reactListening` + Math.random().toString(36).slice(2);
    function ci(e) {
        if (!e[si]) {
            e[si] = !0,
            a.forEach(function(t) {
                t !== `selectionchange` && (ri.has(t) || oi(t, !1, e),
                oi(t, !0, e))
            });
            var t = e.nodeType === 9 ? e : e.ownerDocument;
            t === null || t[si] || (t[si] = !0,
            oi(`selectionchange`, !1, t))
        }
    }
    function li(e, t, n, r) {
        switch (yn(t)) {
        case 1:
            var i = mn;
            break;
        case 4:
            i = hn;
            break;
        default:
            i = gn
        }
        n = i.bind(null, t, n, e),
        i = void 0,
        !Ze || t !== `touchstart` && t !== `touchmove` && t !== `wheel` || (i = !0),
        r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
            capture: !0,
            passive: i
        }) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, {
            passive: i
        })
    }
    function ui(e, t, n, r, i) {
        var a = r;
        if (!(t & 1) && !(t & 2) && r !== null)
            a: for (; ; ) {
                if (r === null)
                    return;
                var o = r.tag;
                if (o === 3 || o === 4) {
                    var s = r.stateNode.containerInfo;
                    if (s === i || s.nodeType === 8 && s.parentNode === i)
                        break;
                    if (o === 4)
                        for (o = r.return; o !== null; ) {
                            var c = o.tag;
                            if ((c === 3 || c === 4) && (c = o.stateNode.containerInfo,
                            c === i || c.nodeType === 8 && c.parentNode === i))
                                return;
                            o = o.return
                        }
                    for (; s !== null; ) {
                        if (o = Ri(s),
                        o === null)
                            return;
                        if (c = o.tag,
                        c === 5 || c === 6) {
                            r = a = o;
                            continue a
                        }
                        s = s.parentNode
                    }
                }
                r = r.return
            }
        Ye(function() {
            var r = a
              , i = ze(n)
              , o = [];
            a: {
                var s = Zr.get(e);
                if (s !== void 0) {
                    var c = kn
                      , l = e;
                    switch (e) {
                    case `keypress`:
                        if (wn(n) === 0)
                            break a;
                    case `keydown`:
                    case `keyup`:
                        c = qn;
                        break;
                    case `focusin`:
                        l = `focus`,
                        c = Rn;
                        break;
                    case `focusout`:
                        l = `blur`,
                        c = Rn;
                        break;
                    case `beforeblur`:
                    case `afterblur`:
                        c = Rn;
                        break;
                    case `click`:
                        if (n.button === 2)
                            break a;
                    case `auxclick`:
                    case `dblclick`:
                    case `mousedown`:
                    case `mousemove`:
                    case `mouseup`:
                    case `mouseout`:
                    case `mouseover`:
                    case `contextmenu`:
                        c = In;
                        break;
                    case `drag`:
                    case `dragend`:
                    case `dragenter`:
                    case `dragexit`:
                    case `dragleave`:
                    case `dragover`:
                    case `dragstart`:
                    case `drop`:
                        c = Ln;
                        break;
                    case `touchcancel`:
                    case `touchend`:
                    case `touchmove`:
                    case `touchstart`:
                        c = Yn;
                        break;
                    case qr:
                    case Jr:
                    case Yr:
                        c = zn;
                        break;
                    case Xr:
                        c = Xn;
                        break;
                    case `scroll`:
                        c = jn;
                        break;
                    case `wheel`:
                        c = Zn;
                        break;
                    case `copy`:
                    case `cut`:
                    case `paste`:
                        c = Bn;
                        break;
                    case `gotpointercapture`:
                    case `lostpointercapture`:
                    case `pointercancel`:
                    case `pointerdown`:
                    case `pointermove`:
                    case `pointerout`:
                    case `pointerover`:
                    case `pointerup`:
                        c = Jn
                    }
                    var u = (t & 4) != 0
                      , d = !u && e === `scroll`
                      , f = u ? s === null ? null : s + `Capture` : s;
                    u = [];
                    for (var p = r, m; p !== null; ) {
                        m = p;
                        var h = m.stateNode;
                        if (m.tag === 5 && h !== null && (m = h,
                        f !== null && (h = Xe(p, f),
                        h != null && u.push(di(p, h, m)))),
                        d)
                            break;
                        p = p.return
                    }
                    0 < u.length && (s = new c(s,l,null,n,i),
                    o.push({
                        event: s,
                        listeners: u
                    }))
                }
            }
            if (!(t & 7)) {
                a: {
                    if (s = e === `mouseover` || e === `pointerover`,
                    c = e === `mouseout` || e === `pointerout`,
                    s && n !== Re && (l = n.relatedTarget || n.fromElement) && (Ri(l) || l[Pi]))
                        break a;
                    if ((c || s) && (s = i.window === i ? i : (s = i.ownerDocument) ? s.defaultView || s.parentWindow : window,
                    c ? (l = n.relatedTarget || n.toElement,
                    c = r,
                    l = l ? Ri(l) : null,
                    l !== null && (d = st(l),
                    l !== d || l.tag !== 5 && l.tag !== 6) && (l = null)) : (c = null,
                    l = r),
                    c !== l)) {
                        if (u = In,
                        h = `onMouseLeave`,
                        f = `onMouseEnter`,
                        p = `mouse`,
                        (e === `pointerout` || e === `pointerover`) && (u = Jn,
                        h = `onPointerLeave`,
                        f = `onPointerEnter`,
                        p = `pointer`),
                        d = c == null ? s : Bi(c),
                        m = l == null ? s : Bi(l),
                        s = new u(h,p + `leave`,c,n,i),
                        s.target = d,
                        s.relatedTarget = m,
                        h = null,
                        Ri(i) === r && (u = new u(f,p + `enter`,l,n,i),
                        u.target = m,
                        u.relatedTarget = d,
                        h = u),
                        d = h,
                        c && l)
                            b: {
                                for (u = c,
                                f = l,
                                p = 0,
                                m = u; m; m = pi(m))
                                    p++;
                                for (m = 0,
                                h = f; h; h = pi(h))
                                    m++;
                                for (; 0 < p - m; )
                                    u = pi(u),
                                    p--;
                                for (; 0 < m - p; )
                                    f = pi(f),
                                    m--;
                                for (; p--; ) {
                                    if (u === f || f !== null && u === f.alternate)
                                        break b;
                                    u = pi(u),
                                    f = pi(f)
                                }
                                u = null
                            }
                        else
                            u = null;
                        c !== null && mi(o, s, c, u, !1),
                        l !== null && d !== null && mi(o, d, l, u, !0)
                    }
                }
                a: {
                    if (s = r ? Bi(r) : window,
                    c = s.nodeName && s.nodeName.toLowerCase(),
                    c === `select` || c === `input` && s.type === `file`)
                        var g = gr;
                    else if (ur(s))
                        if (_r)
                            g = Er;
                        else {
                            g = wr;
                            var _ = Cr
                        }
                    else
                        (c = s.nodeName) && c.toLowerCase() === `input` && (s.type === `checkbox` || s.type === `radio`) && (g = Tr);
                    if (g &&= g(e, r)) {
                        dr(o, g, n, i);
                        break a
                    }
                    _ && _(e, s, r),
                    e === `focusout` && (_ = s._wrapperState) && _.controlled && s.type === `number` && be(s, `number`, s.value)
                }
                switch (_ = r ? Bi(r) : window,
                e) {
                case `focusin`:
                    (ur(_) || _.contentEditable === `true`) && (Lr = _,
                    Rr = r,
                    zr = null);
                    break;
                case `focusout`:
                    zr = Rr = Lr = null;
                    break;
                case `mousedown`:
                    Br = !0;
                    break;
                case `contextmenu`:
                case `mouseup`:
                case `dragend`:
                    Br = !1,
                    Vr(o, n, i);
                    break;
                case `selectionchange`:
                    if (Ir)
                        break;
                case `keydown`:
                case `keyup`:
                    Vr(o, n, i)
                }
                var v;
                if ($n)
                    b: {
                        switch (e) {
                        case `compositionstart`:
                            var y = `onCompositionStart`;
                            break b;
                        case `compositionend`:
                            y = `onCompositionEnd`;
                            break b;
                        case `compositionupdate`:
                            y = `onCompositionUpdate`;
                            break b
                        }
                        y = void 0
                    }
                else
                    H ? ar(e, n) && (y = `onCompositionEnd`) : e === `keydown` && n.keyCode === 229 && (y = `onCompositionStart`);
                y && (nr && n.locale !== `ko` && (H || y !== `onCompositionStart` ? y === `onCompositionEnd` && H && (v = Cn()) : (bn = i,
                xn = `value`in bn ? bn.value : bn.textContent,
                H = !0)),
                _ = fi(r, y),
                0 < _.length && (y = new Vn(y,e,null,n,i),
                o.push({
                    event: y,
                    listeners: _
                }),
                v ? y.data = v : (v = or(n),
                v !== null && (y.data = v)))),
                (v = tr ? sr(e, n) : cr(e, n)) && (r = fi(r, `onBeforeInput`),
                0 < r.length && (i = new Vn(`onBeforeInput`,`beforeinput`,null,n,i),
                o.push({
                    event: i,
                    listeners: r
                }),
                i.data = v))
            }
            ai(o, t)
        })
    }
    function di(e, t, n) {
        return {
            instance: e,
            listener: t,
            currentTarget: n
        }
    }
    function fi(e, t) {
        for (var n = t + `Capture`, r = []; e !== null; ) {
            var i = e
              , a = i.stateNode;
            i.tag === 5 && a !== null && (i = a,
            a = Xe(e, n),
            a != null && r.unshift(di(e, a, i)),
            a = Xe(e, t),
            a != null && r.push(di(e, a, i))),
            e = e.return
        }
        return r
    }
    function pi(e) {
        if (e === null)
            return null;
        do
            e = e.return;
        while (e && e.tag !== 5);
        return e || null
    }
    function mi(e, t, n, r, i) {
        for (var a = t._reactName, o = []; n !== null && n !== r; ) {
            var s = n
              , c = s.alternate
              , l = s.stateNode;
            if (c !== null && c === r)
                break;
            s.tag === 5 && l !== null && (s = l,
            i ? (c = Xe(n, a),
            c != null && o.unshift(di(n, c, s))) : i || (c = Xe(n, a),
            c != null && o.push(di(n, c, s)))),
            n = n.return
        }
        o.length !== 0 && e.push({
            event: t,
            listeners: o
        })
    }
    var hi = /\r\n?/g
      , gi = /\u0000|\uFFFD/g;
    function _i(e) {
        return (typeof e == `string` ? e : `` + e).replace(hi, `
`).replace(gi, ``)
    }
    function vi(e, t, n) {
        if (t = _i(t),
        _i(e) !== t && n)
            throw Error(r(425))
    }
    function yi() {}
    var bi = null
      , xi = null;
    function Si(e, t) {
        return e === `textarea` || e === `noscript` || typeof t.children == `string` || typeof t.children == `number` || typeof t.dangerouslySetInnerHTML == `object` && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
    }
    var Ci = typeof setTimeout == `function` ? setTimeout : void 0
      , wi = typeof clearTimeout == `function` ? clearTimeout : void 0
      , Ti = typeof Promise == `function` ? Promise : void 0
      , Ei = typeof queueMicrotask == `function` ? queueMicrotask : Ti === void 0 ? Ci : function(e) {
        return Ti.resolve(null).then(e).catch(Di)
    }
    ;
    function Di(e) {
        setTimeout(function() {
            throw e
        })
    }
    function Oi(e, t) {
        var n = t
          , r = 0;
        do {
            var i = n.nextSibling;
            if (e.removeChild(n),
            i && i.nodeType === 8)
                if (n = i.data,
                n === `/$`) {
                    if (r === 0) {
                        e.removeChild(i),
                        dn(t);
                        return
                    }
                    r--
                } else
                    n !== `$` && n !== `$?` && n !== `$!` || r++;
            n = i
        } while (n);
        dn(t)
    }
    function ki(e) {
        for (; e != null; e = e.nextSibling) {
            var t = e.nodeType;
            if (t === 1 || t === 3)
                break;
            if (t === 8) {
                if (t = e.data,
                t === `$` || t === `$!` || t === `$?`)
                    break;
                if (t === `/$`)
                    return null
            }
        }
        return e
    }
    function Ai(e) {
        e = e.previousSibling;
        for (var t = 0; e; ) {
            if (e.nodeType === 8) {
                var n = e.data;
                if (n === `$` || n === `$!` || n === `$?`) {
                    if (t === 0)
                        return e;
                    t--
                } else
                    n === `/$` && t++
            }
            e = e.previousSibling
        }
        return null
    }
    var ji = Math.random().toString(36).slice(2)
      , Mi = `__reactFiber$` + ji
      , Ni = `__reactProps$` + ji
      , Pi = `__reactContainer$` + ji
      , Fi = `__reactEvents$` + ji
      , Ii = `__reactListeners$` + ji
      , Li = `__reactHandles$` + ji;
    function Ri(e) {
        var t = e[Mi];
        if (t)
            return t;
        for (var n = e.parentNode; n; ) {
            if (t = n[Pi] || n[Mi]) {
                if (n = t.alternate,
                t.child !== null || n !== null && n.child !== null)
                    for (e = Ai(e); e !== null; ) {
                        if (n = e[Mi])
                            return n;
                        e = Ai(e)
                    }
                return t
            }
            e = n,
            n = e.parentNode
        }
        return null
    }
    function zi(e) {
        return e = e[Mi] || e[Pi],
        !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
    }
    function Bi(e) {
        if (e.tag === 5 || e.tag === 6)
            return e.stateNode;
        throw Error(r(33))
    }
    function Vi(e) {
        return e[Ni] || null
    }
    var Hi = []
      , Ui = -1;
    function Wi(e) {
        return {
            current: e
        }
    }
    function W(e) {
        0 > Ui || (e.current = Hi[Ui],
        Hi[Ui] = null,
        Ui--)
    }
    function G(e, t) {
        Ui++,
        Hi[Ui] = e.current,
        e.current = t
    }
    var Gi = {}
      , Ki = Wi(Gi)
      , qi = Wi(!1)
      , Ji = Gi;
    function Yi(e, t) {
        var n = e.type.contextTypes;
        if (!n)
            return Gi;
        var r = e.stateNode;
        if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
            return r.__reactInternalMemoizedMaskedChildContext;
        var i = {}, a;
        for (a in n)
            i[a] = t[a];
        return r && (e = e.stateNode,
        e.__reactInternalMemoizedUnmaskedChildContext = t,
        e.__reactInternalMemoizedMaskedChildContext = i),
        i
    }
    function Xi(e) {
        return e = e.childContextTypes,
        e != null
    }
    function Zi() {
        W(qi),
        W(Ki)
    }
    function Qi(e, t, n) {
        if (Ki.current !== Gi)
            throw Error(r(168));
        G(Ki, t),
        G(qi, n)
    }
    function $i(e, t, n) {
        var i = e.stateNode;
        if (t = t.childContextTypes,
        typeof i.getChildContext != `function`)
            return n;
        for (var a in i = i.getChildContext(),
        i)
            if (!(a in t))
                throw Error(r(108, ce(e) || `Unknown`, a));
        return I({}, n, i)
    }
    function ea(e) {
        return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Gi,
        Ji = Ki.current,
        G(Ki, e),
        G(qi, qi.current),
        !0
    }
    function ta(e, t, n) {
        var i = e.stateNode;
        if (!i)
            throw Error(r(169));
        n ? (e = $i(e, t, Ji),
        i.__reactInternalMemoizedMergedChildContext = e,
        W(qi),
        W(Ki),
        G(Ki, e)) : W(qi),
        G(qi, n)
    }
    var na = null
      , ra = !1
      , ia = !1;
    function aa(e) {
        na === null ? na = [e] : na.push(e)
    }
    function oa(e) {
        ra = !0,
        aa(e)
    }
    function sa() {
        if (!ia && na !== null) {
            ia = !0;
            var e = 0
              , t = B;
            try {
                var n = na;
                for (B = 1; e < n.length; e++) {
                    var r = n[e];
                    do
                        r = r(!0);
                    while (r !== null)
                }
                na = null,
                ra = !1
            } catch (t) {
                throw na !== null && (na = na.slice(e + 1)),
                pt(vt, sa),
                t
            } finally {
                B = t,
                ia = !1
            }
        }
        return null
    }
    var ca = []
      , la = 0
      , ua = null
      , da = 0
      , fa = []
      , pa = 0
      , ma = null
      , ha = 1
      , ga = ``;
    function _a(e, t) {
        ca[la++] = da,
        ca[la++] = ua,
        ua = e,
        da = t
    }
    function va(e, t, n) {
        fa[pa++] = ha,
        fa[pa++] = ga,
        fa[pa++] = ma,
        ma = e;
        var r = ha;
        e = ga;
        var i = 32 - Et(r) - 1;
        r &= ~(1 << i),
        n += 1;
        var a = 32 - Et(t) + i;
        if (30 < a) {
            var o = i - i % 5;
            a = (r & (1 << o) - 1).toString(32),
            r >>= o,
            i -= o,
            ha = 1 << 32 - Et(t) + i | n << i | r,
            ga = a + e
        } else
            ha = 1 << a | n << i | r,
            ga = e
    }
    function ya(e) {
        e.return !== null && (_a(e, 1),
        va(e, 1, 0))
    }
    function ba(e) {
        for (; e === ua; )
            ua = ca[--la],
            ca[la] = null,
            da = ca[--la],
            ca[la] = null;
        for (; e === ma; )
            ma = fa[--pa],
            fa[pa] = null,
            ga = fa[--pa],
            fa[pa] = null,
            ha = fa[--pa],
            fa[pa] = null
    }
    var xa = null
      , Sa = null
      , K = !1
      , Ca = null;
    function wa(e, t) {
        var n = Gl(5, null, null, 0);
        n.elementType = `DELETED`,
        n.stateNode = t,
        n.return = e,
        t = e.deletions,
        t === null ? (e.deletions = [n],
        e.flags |= 16) : t.push(n)
    }
    function Ta(e, t) {
        switch (e.tag) {
        case 5:
            var n = e.type;
            return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t,
            t === null ? !1 : (e.stateNode = t,
            xa = e,
            Sa = ki(t.firstChild),
            !0);
        case 6:
            return t = e.pendingProps === `` || t.nodeType !== 3 ? null : t,
            t === null ? !1 : (e.stateNode = t,
            xa = e,
            Sa = null,
            !0);
        case 13:
            return t = t.nodeType === 8 ? t : null,
            t === null ? !1 : (n = ma === null ? null : {
                id: ha,
                overflow: ga
            },
            e.memoizedState = {
                dehydrated: t,
                treeContext: n,
                retryLane: 1073741824
            },
            n = Gl(18, null, null, 0),
            n.stateNode = t,
            n.return = e,
            e.child = n,
            xa = e,
            Sa = null,
            !0);
        default:
            return !1
        }
    }
    function Ea(e) {
        return (e.mode & 1) != 0 && (e.flags & 128) == 0
    }
    function Da(e) {
        if (K) {
            var t = Sa;
            if (t) {
                var n = t;
                if (!Ta(e, t)) {
                    if (Ea(e))
                        throw Error(r(418));
                    t = ki(n.nextSibling);
                    var i = xa;
                    t && Ta(e, t) ? wa(i, n) : (e.flags = e.flags & -4097 | 2,
                    K = !1,
                    xa = e)
                }
            } else {
                if (Ea(e))
                    throw Error(r(418));
                e.flags = e.flags & -4097 | 2,
                K = !1,
                xa = e
            }
        }
    }
    function Oa(e) {
        for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
            e = e.return;
        xa = e
    }
    function ka(e) {
        if (e !== xa)
            return !1;
        if (!K)
            return Oa(e),
            K = !0,
            !1;
        var t;
        if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type,
        t = t !== `head` && t !== `body` && !Si(e.type, e.memoizedProps)),
        t &&= Sa) {
            if (Ea(e))
                throw Aa(),
                Error(r(418));
            for (; t; )
                wa(e, t),
                t = ki(t.nextSibling)
        }
        if (Oa(e),
        e.tag === 13) {
            if (e = e.memoizedState,
            e = e === null ? null : e.dehydrated,
            !e)
                throw Error(r(317));
            a: {
                for (e = e.nextSibling,
                t = 0; e; ) {
                    if (e.nodeType === 8) {
                        var n = e.data;
                        if (n === `/$`) {
                            if (t === 0) {
                                Sa = ki(e.nextSibling);
                                break a
                            }
                            t--
                        } else
                            n !== `$` && n !== `$!` && n !== `$?` || t++
                    }
                    e = e.nextSibling
                }
                Sa = null
            }
        } else
            Sa = xa ? ki(e.stateNode.nextSibling) : null;
        return !0
    }
    function Aa() {
        for (var e = Sa; e; )
            e = ki(e.nextSibling)
    }
    function ja() {
        Sa = xa = null,
        K = !1
    }
    function Ma(e) {
        Ca === null ? Ca = [e] : Ca.push(e)
    }
    var Na = C.ReactCurrentBatchConfig;
    function Pa(e, t, n) {
        if (e = n.ref,
        e !== null && typeof e != `function` && typeof e != `object`) {
            if (n._owner) {
                if (n = n._owner,
                n) {
                    if (n.tag !== 1)
                        throw Error(r(309));
                    var i = n.stateNode
                }
                if (!i)
                    throw Error(r(147, e));
                var a = i
                  , o = `` + e;
                return t !== null && t.ref !== null && typeof t.ref == `function` && t.ref._stringRef === o ? t.ref : (t = function(e) {
                    var t = a.refs;
                    e === null ? delete t[o] : t[o] = e
                }
                ,
                t._stringRef = o,
                t)
            }
            if (typeof e != `string`)
                throw Error(r(284));
            if (!n._owner)
                throw Error(r(290, e))
        }
        return e
    }
    function Fa(e, t) {
        throw e = Object.prototype.toString.call(t),
        Error(r(31, e === `[object Object]` ? `object with keys {` + Object.keys(t).join(`, `) + `}` : e))
    }
    function Ia(e) {
        var t = e._init;
        return t(e._payload)
    }
    function La(e) {
        function t(t, n) {
            if (e) {
                var r = t.deletions;
                r === null ? (t.deletions = [n],
                t.flags |= 16) : r.push(n)
            }
        }
        function n(n, r) {
            if (!e)
                return null;
            for (; r !== null; )
                t(n, r),
                r = r.sibling;
            return null
        }
        function i(e, t) {
            for (e = new Map; t !== null; )
                t.key === null ? e.set(t.index, t) : e.set(t.key, t),
                t = t.sibling;
            return e
        }
        function a(e, t) {
            return e = Jl(e, t),
            e.index = 0,
            e.sibling = null,
            e
        }
        function o(t, n, r) {
            return t.index = r,
            e ? (r = t.alternate,
            r === null ? (t.flags |= 2,
            n) : (r = r.index,
            r < n ? (t.flags |= 2,
            n) : r)) : (t.flags |= 1048576,
            n)
        }
        function s(t) {
            return e && t.alternate === null && (t.flags |= 2),
            t
        }
        function c(e, t, n, r) {
            return t === null || t.tag !== 6 ? (t = Ql(n, e.mode, r),
            t.return = e,
            t) : (t = a(t, n),
            t.return = e,
            t)
        }
        function l(e, t, n, r) {
            var i = n.type;
            return i === E ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === i || typeof i == `object` && i && i.$$typeof === P && Ia(i) === t.type) ? (r = a(t, n.props),
            r.ref = Pa(e, t, n),
            r.return = e,
            r) : (r = Yl(n.type, n.key, n.props, null, e.mode, r),
            r.ref = Pa(e, t, n),
            r.return = e,
            r)
        }
        function u(e, t, n, r) {
            return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = $l(n, e.mode, r),
            t.return = e,
            t) : (t = a(t, n.children || []),
            t.return = e,
            t)
        }
        function d(e, t, n, r, i) {
            return t === null || t.tag !== 7 ? (t = Xl(n, e.mode, r, i),
            t.return = e,
            t) : (t = a(t, n),
            t.return = e,
            t)
        }
        function f(e, t, n) {
            if (typeof t == `string` && t !== `` || typeof t == `number`)
                return t = Ql(`` + t, e.mode, n),
                t.return = e,
                t;
            if (typeof t == `object` && t) {
                switch (t.$$typeof) {
                case w:
                    return n = Yl(t.type, t.key, t.props, null, e.mode, n),
                    n.ref = Pa(e, null, t),
                    n.return = e,
                    n;
                case T:
                    return t = $l(t, e.mode, n),
                    t.return = e,
                    t;
                case P:
                    var r = t._init;
                    return f(e, r(t._payload), n)
                }
                if (R(t) || ne(t))
                    return t = Xl(t, e.mode, n, null),
                    t.return = e,
                    t;
                Fa(e, t)
            }
            return null
        }
        function p(e, t, n, r) {
            var i = t === null ? null : t.key;
            if (typeof n == `string` && n !== `` || typeof n == `number`)
                return i === null ? c(e, t, `` + n, r) : null;
            if (typeof n == `object` && n) {
                switch (n.$$typeof) {
                case w:
                    return n.key === i ? l(e, t, n, r) : null;
                case T:
                    return n.key === i ? u(e, t, n, r) : null;
                case P:
                    return i = n._init,
                    p(e, t, i(n._payload), r)
                }
                if (R(n) || ne(n))
                    return i === null ? d(e, t, n, r, null) : null;
                Fa(e, n)
            }
            return null
        }
        function m(e, t, n, r, i) {
            if (typeof r == `string` && r !== `` || typeof r == `number`)
                return e = e.get(n) || null,
                c(t, e, `` + r, i);
            if (typeof r == `object` && r) {
                switch (r.$$typeof) {
                case w:
                    return e = e.get(r.key === null ? n : r.key) || null,
                    l(t, e, r, i);
                case T:
                    return e = e.get(r.key === null ? n : r.key) || null,
                    u(t, e, r, i);
                case P:
                    var a = r._init;
                    return m(e, t, n, a(r._payload), i)
                }
                if (R(r) || ne(r))
                    return e = e.get(n) || null,
                    d(t, e, r, i, null);
                Fa(t, r)
            }
            return null
        }
        function h(r, a, s, c) {
            for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
                d.index > h ? (g = d,
                d = null) : g = d.sibling;
                var _ = p(r, d, s[h], c);
                if (_ === null) {
                    d === null && (d = g);
                    break
                }
                e && d && _.alternate === null && t(r, d),
                a = o(_, a, h),
                u === null ? l = _ : u.sibling = _,
                u = _,
                d = g
            }
            if (h === s.length)
                return n(r, d),
                K && _a(r, h),
                l;
            if (d === null) {
                for (; h < s.length; h++)
                    d = f(r, s[h], c),
                    d !== null && (a = o(d, a, h),
                    u === null ? l = d : u.sibling = d,
                    u = d);
                return K && _a(r, h),
                l
            }
            for (d = i(r, d); h < s.length; h++)
                g = m(d, r, h, s[h], c),
                g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key),
                a = o(g, a, h),
                u === null ? l = g : u.sibling = g,
                u = g);
            return e && d.forEach(function(e) {
                return t(r, e)
            }),
            K && _a(r, h),
            l
        }
        function g(a, s, c, l) {
            var u = ne(c);
            if (typeof u != `function`)
                throw Error(r(150));
            if (c = u.call(c),
            c == null)
                throw Error(r(151));
            for (var d = u = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++,
            v = c.next()) {
                h.index > g ? (_ = h,
                h = null) : _ = h.sibling;
                var y = p(a, h, v.value, l);
                if (y === null) {
                    h === null && (h = _);
                    break
                }
                e && h && y.alternate === null && t(a, h),
                s = o(y, s, g),
                d === null ? u = y : d.sibling = y,
                d = y,
                h = _
            }
            if (v.done)
                return n(a, h),
                K && _a(a, g),
                u;
            if (h === null) {
                for (; !v.done; g++,
                v = c.next())
                    v = f(a, v.value, l),
                    v !== null && (s = o(v, s, g),
                    d === null ? u = v : d.sibling = v,
                    d = v);
                return K && _a(a, g),
                u
            }
            for (h = i(a, h); !v.done; g++,
            v = c.next())
                v = m(h, a, g, v.value, l),
                v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key),
                s = o(v, s, g),
                d === null ? u = v : d.sibling = v,
                d = v);
            return e && h.forEach(function(e) {
                return t(a, e)
            }),
            K && _a(a, g),
            u
        }
        function _(e, r, i, o) {
            if (typeof i == `object` && i && i.type === E && i.key === null && (i = i.props.children),
            typeof i == `object` && i) {
                switch (i.$$typeof) {
                case w:
                    a: {
                        for (var c = i.key, l = r; l !== null; ) {
                            if (l.key === c) {
                                if (c = i.type,
                                c === E) {
                                    if (l.tag === 7) {
                                        n(e, l.sibling),
                                        r = a(l, i.props.children),
                                        r.return = e,
                                        e = r;
                                        break a
                                    }
                                } else if (l.elementType === c || typeof c == `object` && c && c.$$typeof === P && Ia(c) === l.type) {
                                    n(e, l.sibling),
                                    r = a(l, i.props),
                                    r.ref = Pa(e, l, i),
                                    r.return = e,
                                    e = r;
                                    break a
                                }
                                n(e, l);
                                break
                            } else
                                t(e, l);
                            l = l.sibling
                        }
                        i.type === E ? (r = Xl(i.props.children, e.mode, o, i.key),
                        r.return = e,
                        e = r) : (o = Yl(i.type, i.key, i.props, null, e.mode, o),
                        o.ref = Pa(e, r, i),
                        o.return = e,
                        e = o)
                    }
                    return s(e);
                case T:
                    a: {
                        for (l = i.key; r !== null; ) {
                            if (r.key === l)
                                if (r.tag === 4 && r.stateNode.containerInfo === i.containerInfo && r.stateNode.implementation === i.implementation) {
                                    n(e, r.sibling),
                                    r = a(r, i.children || []),
                                    r.return = e,
                                    e = r;
                                    break a
                                } else {
                                    n(e, r);
                                    break
                                }
                            else
                                t(e, r);
                            r = r.sibling
                        }
                        r = $l(i, e.mode, o),
                        r.return = e,
                        e = r
                    }
                    return s(e);
                case P:
                    return l = i._init,
                    _(e, r, l(i._payload), o)
                }
                if (R(i))
                    return h(e, r, i, o);
                if (ne(i))
                    return g(e, r, i, o);
                Fa(e, i)
            }
            return typeof i == `string` && i !== `` || typeof i == `number` ? (i = `` + i,
            r !== null && r.tag === 6 ? (n(e, r.sibling),
            r = a(r, i),
            r.return = e,
            e = r) : (n(e, r),
            r = Ql(i, e.mode, o),
            r.return = e,
            e = r),
            s(e)) : n(e, r)
        }
        return _
    }
    var Ra = La(!0)
      , za = La(!1)
      , Ba = Wi(null)
      , Va = null
      , Ha = null
      , Ua = null;
    function Wa() {
        Ua = Ha = Va = null
    }
    function Ga(e) {
        var t = Ba.current;
        W(Ba),
        e._currentValue = t
    }
    function Ka(e, t, n) {
        for (; e !== null; ) {
            var r = e.alternate;
            if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t,
            r !== null && (r.childLanes |= t)),
            e === n)
                break;
            e = e.return
        }
    }
    function qa(e, t) {
        Va = e,
        Ua = Ha = null,
        e = e.dependencies,
        e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Ns = !0),
        e.firstContext = null)
    }
    function Ja(e) {
        var t = e._currentValue;
        if (Ua !== e)
            if (e = {
                context: e,
                memoizedValue: t,
                next: null
            },
            Ha === null) {
                if (Va === null)
                    throw Error(r(308));
                Ha = e,
                Va.dependencies = {
                    lanes: 0,
                    firstContext: e
                }
            } else
                Ha = Ha.next = e;
        return t
    }
    var Ya = null;
    function Xa(e) {
        Ya === null ? Ya = [e] : Ya.push(e)
    }
    function Za(e, t, n, r) {
        var i = t.interleaved;
        return i === null ? (n.next = n,
        Xa(t)) : (n.next = i.next,
        i.next = n),
        t.interleaved = n,
        Qa(e, r)
    }
    function Qa(e, t) {
        e.lanes |= t;
        var n = e.alternate;
        for (n !== null && (n.lanes |= t),
        n = e,
        e = e.return; e !== null; )
            e.childLanes |= t,
            n = e.alternate,
            n !== null && (n.childLanes |= t),
            n = e,
            e = e.return;
        return n.tag === 3 ? n.stateNode : null
    }
    var $a = !1;
    function eo(e) {
        e.updateQueue = {
            baseState: e.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {
                pending: null,
                interleaved: null,
                lanes: 0
            },
            effects: null
        }
    }
    function to(e, t) {
        e = e.updateQueue,
        t.updateQueue === e && (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            effects: e.effects
        })
    }
    function no(e, t) {
        return {
            eventTime: e,
            lane: t,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }
    function ro(e, t, n) {
        var r = e.updateQueue;
        if (r === null)
            return null;
        if (r = r.shared,
        Z & 2) {
            var i = r.pending;
            return i === null ? t.next = t : (t.next = i.next,
            i.next = t),
            r.pending = t,
            Qa(e, n)
        }
        return i = r.interleaved,
        i === null ? (t.next = t,
        Xa(r)) : (t.next = i.next,
        i.next = t),
        r.interleaved = t,
        Qa(e, n)
    }
    function io(e, t, n) {
        if (t = t.updateQueue,
        t !== null && (t = t.shared,
        n & 4194240)) {
            var r = t.lanes;
            r &= e.pendingLanes,
            n |= r,
            t.lanes = n,
            Vt(e, n)
        }
    }
    function ao(e, t) {
        var n = e.updateQueue
          , r = e.alternate;
        if (r !== null && (r = r.updateQueue,
        n === r)) {
            var i = null
              , a = null;
            if (n = n.firstBaseUpdate,
            n !== null) {
                do {
                    var o = {
                        eventTime: n.eventTime,
                        lane: n.lane,
                        tag: n.tag,
                        payload: n.payload,
                        callback: n.callback,
                        next: null
                    };
                    a === null ? i = a = o : a = a.next = o,
                    n = n.next
                } while (n !== null);
                a === null ? i = a = t : a = a.next = t
            } else
                i = a = t;
            n = {
                baseState: r.baseState,
                firstBaseUpdate: i,
                lastBaseUpdate: a,
                shared: r.shared,
                effects: r.effects
            },
            e.updateQueue = n;
            return
        }
        e = n.lastBaseUpdate,
        e === null ? n.firstBaseUpdate = t : e.next = t,
        n.lastBaseUpdate = t
    }
    function oo(e, t, n, r) {
        var i = e.updateQueue;
        $a = !1;
        var a = i.firstBaseUpdate
          , o = i.lastBaseUpdate
          , s = i.shared.pending;
        if (s !== null) {
            i.shared.pending = null;
            var c = s
              , l = c.next;
            c.next = null,
            o === null ? a = l : o.next = l,
            o = c;
            var u = e.alternate;
            u !== null && (u = u.updateQueue,
            s = u.lastBaseUpdate,
            s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l,
            u.lastBaseUpdate = c))
        }
        if (a !== null) {
            var d = i.baseState;
            o = 0,
            u = l = c = null,
            s = a;
            do {
                var f = s.lane
                  , p = s.eventTime;
                if ((r & f) === f) {
                    u !== null && (u = u.next = {
                        eventTime: p,
                        lane: 0,
                        tag: s.tag,
                        payload: s.payload,
                        callback: s.callback,
                        next: null
                    });
                    a: {
                        var m = e
                          , h = s;
                        switch (f = t,
                        p = n,
                        h.tag) {
                        case 1:
                            if (m = h.payload,
                            typeof m == `function`) {
                                d = m.call(p, d, f);
                                break a
                            }
                            d = m;
                            break a;
                        case 3:
                            m.flags = m.flags & -65537 | 128;
                        case 0:
                            if (m = h.payload,
                            f = typeof m == `function` ? m.call(p, d, f) : m,
                            f == null)
                                break a;
                            d = I({}, d, f);
                            break a;
                        case 2:
                            $a = !0
                        }
                    }
                    s.callback !== null && s.lane !== 0 && (e.flags |= 64,
                    f = i.effects,
                    f === null ? i.effects = [s] : f.push(s))
                } else
                    p = {
                        eventTime: p,
                        lane: f,
                        tag: s.tag,
                        payload: s.payload,
                        callback: s.callback,
                        next: null
                    },
                    u === null ? (l = u = p,
                    c = d) : u = u.next = p,
                    o |= f;
                if (s = s.next,
                s === null) {
                    if (s = i.shared.pending,
                    s === null)
                        break;
                    f = s,
                    s = f.next,
                    f.next = null,
                    i.lastBaseUpdate = f,
                    i.shared.pending = null
                }
            } while (1);
            if (u === null && (c = d),
            i.baseState = c,
            i.firstBaseUpdate = l,
            i.lastBaseUpdate = u,
            t = i.shared.interleaved,
            t !== null) {
                i = t;
                do
                    o |= i.lane,
                    i = i.next;
                while (i !== t)
            } else
                a === null && (i.shared.lanes = 0);
            Jc |= o,
            e.lanes = o,
            e.memoizedState = d
        }
    }
    function so(e, t, n) {
        if (e = t.effects,
        t.effects = null,
        e !== null)
            for (t = 0; t < e.length; t++) {
                var i = e[t]
                  , a = i.callback;
                if (a !== null) {
                    if (i.callback = null,
                    i = n,
                    typeof a != `function`)
                        throw Error(r(191, a));
                    a.call(i)
                }
            }
    }
    var co = {}
      , lo = Wi(co)
      , uo = Wi(co)
      , fo = Wi(co);
    function po(e) {
        if (e === co)
            throw Error(r(174));
        return e
    }
    function mo(e, t) {
        switch (G(fo, t),
        G(uo, e),
        G(lo, co),
        e = t.nodeType,
        e) {
        case 9:
        case 11:
            t = (t = t.documentElement) ? t.namespaceURI : De(null, ``);
            break;
        default:
            e = e === 8 ? t.parentNode : t,
            t = e.namespaceURI || null,
            e = e.tagName,
            t = De(t, e)
        }
        W(lo),
        G(lo, t)
    }
    function ho() {
        W(lo),
        W(uo),
        W(fo)
    }
    function go(e) {
        po(fo.current);
        var t = po(lo.current)
          , n = De(t, e.type);
        t !== n && (G(uo, e),
        G(lo, n))
    }
    function _o(e) {
        uo.current === e && (W(lo),
        W(uo))
    }
    var q = Wi(0);
    function vo(e) {
        for (var t = e; t !== null; ) {
            if (t.tag === 13) {
                var n = t.memoizedState;
                if (n !== null && (n = n.dehydrated,
                n === null || n.data === `$?` || n.data === `$!`))
                    return t
            } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
                if (t.flags & 128)
                    return t
            } else if (t.child !== null) {
                t.child.return = t,
                t = t.child;
                continue
            }
            if (t === e)
                break;
            for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                    return null;
                t = t.return
            }
            t.sibling.return = t.return,
            t = t.sibling
        }
        return null
    }
    var yo = [];
    function bo() {
        for (var e = 0; e < yo.length; e++)
            yo[e]._workInProgressVersionPrimary = null;
        yo.length = 0
    }
    var xo = C.ReactCurrentDispatcher
      , So = C.ReactCurrentBatchConfig
      , Co = 0
      , J = null
      , Y = null
      , wo = null
      , To = !1
      , Eo = !1
      , Do = 0
      , Oo = 0;
    function ko() {
        throw Error(r(321))
    }
    function Ao(e, t) {
        if (t === null)
            return !1;
        for (var n = 0; n < t.length && n < e.length; n++)
            if (!Or(e[n], t[n]))
                return !1;
        return !0
    }
    function jo(e, t, n, i, a, o) {
        if (Co = o,
        J = t,
        t.memoizedState = null,
        t.updateQueue = null,
        t.lanes = 0,
        xo.current = e === null || e.memoizedState === null ? ms : hs,
        e = n(i, a),
        Eo) {
            o = 0;
            do {
                if (Eo = !1,
                Do = 0,
                25 <= o)
                    throw Error(r(301));
                o += 1,
                wo = Y = null,
                t.updateQueue = null,
                xo.current = gs,
                e = n(i, a)
            } while (Eo)
        }
        if (xo.current = ps,
        t = Y !== null && Y.next !== null,
        Co = 0,
        wo = Y = J = null,
        To = !1,
        t)
            throw Error(r(300));
        return e
    }
    function Mo() {
        var e = Do !== 0;
        return Do = 0,
        e
    }
    function No() {
        var e = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return wo === null ? J.memoizedState = wo = e : wo = wo.next = e,
        wo
    }
    function Po() {
        if (Y === null) {
            var e = J.alternate;
            e = e === null ? null : e.memoizedState
        } else
            e = Y.next;
        var t = wo === null ? J.memoizedState : wo.next;
        if (t !== null)
            wo = t,
            Y = e;
        else {
            if (e === null)
                throw Error(r(310));
            Y = e,
            e = {
                memoizedState: Y.memoizedState,
                baseState: Y.baseState,
                baseQueue: Y.baseQueue,
                queue: Y.queue,
                next: null
            },
            wo === null ? J.memoizedState = wo = e : wo = wo.next = e
        }
        return wo
    }
    function Fo(e, t) {
        return typeof t == `function` ? t(e) : t
    }
    function Io(e) {
        var t = Po()
          , n = t.queue;
        if (n === null)
            throw Error(r(311));
        n.lastRenderedReducer = e;
        var i = Y
          , a = i.baseQueue
          , o = n.pending;
        if (o !== null) {
            if (a !== null) {
                var s = a.next;
                a.next = o.next,
                o.next = s
            }
            i.baseQueue = a = o,
            n.pending = null
        }
        if (a !== null) {
            o = a.next,
            i = i.baseState;
            var c = s = null
              , l = null
              , u = o;
            do {
                var d = u.lane;
                if ((Co & d) === d)
                    l !== null && (l = l.next = {
                        lane: 0,
                        action: u.action,
                        hasEagerState: u.hasEagerState,
                        eagerState: u.eagerState,
                        next: null
                    }),
                    i = u.hasEagerState ? u.eagerState : e(i, u.action);
                else {
                    var f = {
                        lane: d,
                        action: u.action,
                        hasEagerState: u.hasEagerState,
                        eagerState: u.eagerState,
                        next: null
                    };
                    l === null ? (c = l = f,
                    s = i) : l = l.next = f,
                    J.lanes |= d,
                    Jc |= d
                }
                u = u.next
            } while (u !== null && u !== o);
            l === null ? s = i : l.next = c,
            Or(i, t.memoizedState) || (Ns = !0),
            t.memoizedState = i,
            t.baseState = s,
            t.baseQueue = l,
            n.lastRenderedState = i
        }
        if (e = n.interleaved,
        e !== null) {
            a = e;
            do
                o = a.lane,
                J.lanes |= o,
                Jc |= o,
                a = a.next;
            while (a !== e)
        } else
            a === null && (n.lanes = 0);
        return [t.memoizedState, n.dispatch]
    }
    function Lo(e) {
        var t = Po()
          , n = t.queue;
        if (n === null)
            throw Error(r(311));
        n.lastRenderedReducer = e;
        var i = n.dispatch
          , a = n.pending
          , o = t.memoizedState;
        if (a !== null) {
            n.pending = null;
            var s = a = a.next;
            do
                o = e(o, s.action),
                s = s.next;
            while (s !== a);
            Or(o, t.memoizedState) || (Ns = !0),
            t.memoizedState = o,
            t.baseQueue === null && (t.baseState = o),
            n.lastRenderedState = o
        }
        return [o, i]
    }
    function Ro() {}
    function zo(e, t) {
        var n = J
          , i = Po()
          , a = t()
          , o = !Or(i.memoizedState, a);
        if (o && (i.memoizedState = a,
        Ns = !0),
        i = i.queue,
        Zo(Ho.bind(null, n, i, e), [e]),
        i.getSnapshot !== t || o || wo !== null && wo.memoizedState.tag & 1) {
            if (n.flags |= 2048,
            Ko(9, Vo.bind(null, n, i, a, t), void 0, null),
            Hc === null)
                throw Error(r(349));
            Co & 30 || Bo(n, t, a)
        }
        return a
    }
    function Bo(e, t, n) {
        e.flags |= 16384,
        e = {
            getSnapshot: t,
            value: n
        },
        t = J.updateQueue,
        t === null ? (t = {
            lastEffect: null,
            stores: null
        },
        J.updateQueue = t,
        t.stores = [e]) : (n = t.stores,
        n === null ? t.stores = [e] : n.push(e))
    }
    function Vo(e, t, n, r) {
        t.value = n,
        t.getSnapshot = r,
        Uo(t) && Wo(e)
    }
    function Ho(e, t, n) {
        return n(function() {
            Uo(t) && Wo(e)
        })
    }
    function Uo(e) {
        var t = e.getSnapshot;
        e = e.value;
        try {
            var n = t();
            return !Or(e, n)
        } catch {
            return !0
        }
    }
    function Wo(e) {
        var t = Qa(e, 1);
        t !== null && ml(t, e, 1, -1)
    }
    function Go(e) {
        var t = No();
        return typeof e == `function` && (e = e()),
        t.memoizedState = t.baseState = e,
        e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Fo,
            lastRenderedState: e
        },
        t.queue = e,
        e = e.dispatch = ls.bind(null, J, e),
        [t.memoizedState, e]
    }
    function Ko(e, t, n, r) {
        return e = {
            tag: e,
            create: t,
            destroy: n,
            deps: r,
            next: null
        },
        t = J.updateQueue,
        t === null ? (t = {
            lastEffect: null,
            stores: null
        },
        J.updateQueue = t,
        t.lastEffect = e.next = e) : (n = t.lastEffect,
        n === null ? t.lastEffect = e.next = e : (r = n.next,
        n.next = e,
        e.next = r,
        t.lastEffect = e)),
        e
    }
    function qo() {
        return Po().memoizedState
    }
    function Jo(e, t, n, r) {
        var i = No();
        J.flags |= e,
        i.memoizedState = Ko(1 | t, n, void 0, r === void 0 ? null : r)
    }
    function Yo(e, t, n, r) {
        var i = Po();
        r = r === void 0 ? null : r;
        var a = void 0;
        if (Y !== null) {
            var o = Y.memoizedState;
            if (a = o.destroy,
            r !== null && Ao(r, o.deps)) {
                i.memoizedState = Ko(t, n, a, r);
                return
            }
        }
        J.flags |= e,
        i.memoizedState = Ko(1 | t, n, a, r)
    }
    function Xo(e, t) {
        return Jo(8390656, 8, e, t)
    }
    function Zo(e, t) {
        return Yo(2048, 8, e, t)
    }
    function Qo(e, t) {
        return Yo(4, 2, e, t)
    }
    function $o(e, t) {
        return Yo(4, 4, e, t)
    }
    function es(e, t) {
        if (typeof t == `function`)
            return e = e(),
            t(e),
            function() {
                t(null)
            }
            ;
        if (t != null)
            return e = e(),
            t.current = e,
            function() {
                t.current = null
            }
    }
    function ts(e, t, n) {
        return n = n == null ? null : n.concat([e]),
        Yo(4, 4, es.bind(null, t, e), n)
    }
    function ns() {}
    function rs(e, t) {
        var n = Po();
        t = t === void 0 ? null : t;
        var r = n.memoizedState;
        return r !== null && t !== null && Ao(t, r[1]) ? r[0] : (n.memoizedState = [e, t],
        e)
    }
    function is(e, t) {
        var n = Po();
        t = t === void 0 ? null : t;
        var r = n.memoizedState;
        return r !== null && t !== null && Ao(t, r[1]) ? r[0] : (e = e(),
        n.memoizedState = [e, t],
        e)
    }
    function as(e, t, n) {
        return Co & 21 ? (Or(n, t) || (n = Lt(),
        J.lanes |= n,
        Jc |= n,
        e.baseState = !0),
        t) : (e.baseState && (e.baseState = !1,
        Ns = !0),
        e.memoizedState = n)
    }
    function os(e, t) {
        var n = B;
        B = n !== 0 && 4 > n ? n : 4,
        e(!0);
        var r = So.transition;
        So.transition = {};
        try {
            e(!1),
            t()
        } finally {
            B = n,
            So.transition = r
        }
    }
    function ss() {
        return Po().memoizedState
    }
    function cs(e, t, n) {
        var r = pl(e);
        if (n = {
            lane: r,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        us(e))
            ds(t, n);
        else if (n = Za(e, t, n, r),
        n !== null) {
            var i = fl();
            ml(n, e, r, i),
            fs(n, t, r)
        }
    }
    function ls(e, t, n) {
        var r = pl(e)
          , i = {
            lane: r,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (us(e))
            ds(t, i);
        else {
            var a = e.alternate;
            if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer,
            a !== null))
                try {
                    var o = t.lastRenderedState
                      , s = a(o, n);
                    if (i.hasEagerState = !0,
                    i.eagerState = s,
                    Or(s, o)) {
                        var c = t.interleaved;
                        c === null ? (i.next = i,
                        Xa(t)) : (i.next = c.next,
                        c.next = i),
                        t.interleaved = i;
                        return
                    }
                } catch {}
            n = Za(e, t, i, r),
            n !== null && (i = fl(),
            ml(n, e, r, i),
            fs(n, t, r))
        }
    }
    function us(e) {
        var t = e.alternate;
        return e === J || t !== null && t === J
    }
    function ds(e, t) {
        Eo = To = !0;
        var n = e.pending;
        n === null ? t.next = t : (t.next = n.next,
        n.next = t),
        e.pending = t
    }
    function fs(e, t, n) {
        if (n & 4194240) {
            var r = t.lanes;
            r &= e.pendingLanes,
            n |= r,
            t.lanes = n,
            Vt(e, n)
        }
    }
    var ps = {
        readContext: Ja,
        useCallback: ko,
        useContext: ko,
        useEffect: ko,
        useImperativeHandle: ko,
        useInsertionEffect: ko,
        useLayoutEffect: ko,
        useMemo: ko,
        useReducer: ko,
        useRef: ko,
        useState: ko,
        useDebugValue: ko,
        useDeferredValue: ko,
        useTransition: ko,
        useMutableSource: ko,
        useSyncExternalStore: ko,
        useId: ko,
        unstable_isNewReconciler: !1
    }
      , ms = {
        readContext: Ja,
        useCallback: function(e, t) {
            return No().memoizedState = [e, t === void 0 ? null : t],
            e
        },
        useContext: Ja,
        useEffect: Xo,
        useImperativeHandle: function(e, t, n) {
            return n = n == null ? null : n.concat([e]),
            Jo(4194308, 4, es.bind(null, t, e), n)
        },
        useLayoutEffect: function(e, t) {
            return Jo(4194308, 4, e, t)
        },
        useInsertionEffect: function(e, t) {
            return Jo(4, 2, e, t)
        },
        useMemo: function(e, t) {
            var n = No();
            return t = t === void 0 ? null : t,
            e = e(),
            n.memoizedState = [e, t],
            e
        },
        useReducer: function(e, t, n) {
            var r = No();
            return t = n === void 0 ? t : n(t),
            r.memoizedState = r.baseState = t,
            e = {
                pending: null,
                interleaved: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: e,
                lastRenderedState: t
            },
            r.queue = e,
            e = e.dispatch = cs.bind(null, J, e),
            [r.memoizedState, e]
        },
        useRef: function(e) {
            var t = No();
            return e = {
                current: e
            },
            t.memoizedState = e
        },
        useState: Go,
        useDebugValue: ns,
        useDeferredValue: function(e) {
            return No().memoizedState = e
        },
        useTransition: function() {
            var e = Go(!1)
              , t = e[0];
            return e = os.bind(null, e[1]),
            No().memoizedState = e,
            [t, e]
        },
        useMutableSource: function() {},
        useSyncExternalStore: function(e, t, n) {
            var i = J
              , a = No();
            if (K) {
                if (n === void 0)
                    throw Error(r(407));
                n = n()
            } else {
                if (n = t(),
                Hc === null)
                    throw Error(r(349));
                Co & 30 || Bo(i, t, n)
            }
            a.memoizedState = n;
            var o = {
                value: n,
                getSnapshot: t
            };
            return a.queue = o,
            Xo(Ho.bind(null, i, o, e), [e]),
            i.flags |= 2048,
            Ko(9, Vo.bind(null, i, o, n, t), void 0, null),
            n
        },
        useId: function() {
            var e = No()
              , t = Hc.identifierPrefix;
            if (K) {
                var n = ga
                  , r = ha;
                n = (r & ~(1 << 32 - Et(r) - 1)).toString(32) + n,
                t = `:` + t + `R` + n,
                n = Do++,
                0 < n && (t += `H` + n.toString(32)),
                t += `:`
            } else
                n = Oo++,
                t = `:` + t + `r` + n.toString(32) + `:`;
            return e.memoizedState = t
        },
        unstable_isNewReconciler: !1
    }
      , hs = {
        readContext: Ja,
        useCallback: rs,
        useContext: Ja,
        useEffect: Zo,
        useImperativeHandle: ts,
        useInsertionEffect: Qo,
        useLayoutEffect: $o,
        useMemo: is,
        useReducer: Io,
        useRef: qo,
        useState: function() {
            return Io(Fo)
        },
        useDebugValue: ns,
        useDeferredValue: function(e) {
            return as(Po(), Y.memoizedState, e)
        },
        useTransition: function() {
            return [Io(Fo)[0], Po().memoizedState]
        },
        useMutableSource: Ro,
        useSyncExternalStore: zo,
        useId: ss,
        unstable_isNewReconciler: !1
    }
      , gs = {
        readContext: Ja,
        useCallback: rs,
        useContext: Ja,
        useEffect: Zo,
        useImperativeHandle: ts,
        useInsertionEffect: Qo,
        useLayoutEffect: $o,
        useMemo: is,
        useReducer: Lo,
        useRef: qo,
        useState: function() {
            return Lo(Fo)
        },
        useDebugValue: ns,
        useDeferredValue: function(e) {
            var t = Po();
            return Y === null ? t.memoizedState = e : as(t, Y.memoizedState, e)
        },
        useTransition: function() {
            return [Lo(Fo)[0], Po().memoizedState]
        },
        useMutableSource: Ro,
        useSyncExternalStore: zo,
        useId: ss,
        unstable_isNewReconciler: !1
    };
    function _s(e, t) {
        if (e && e.defaultProps) {
            for (var n in t = I({}, t),
            e = e.defaultProps,
            e)
                t[n] === void 0 && (t[n] = e[n]);
            return t
        }
        return t
    }
    function vs(e, t, n, r) {
        t = e.memoizedState,
        n = n(r, t),
        n = n == null ? t : I({}, t, n),
        e.memoizedState = n,
        e.lanes === 0 && (e.updateQueue.baseState = n)
    }
    var ys = {
        isMounted: function(e) {
            return (e = e._reactInternals) ? st(e) === e : !1
        },
        enqueueSetState: function(e, t, n) {
            e = e._reactInternals;
            var r = fl()
              , i = pl(e)
              , a = no(r, i);
            a.payload = t,
            n != null && (a.callback = n),
            t = ro(e, a, i),
            t !== null && (ml(t, e, i, r),
            io(t, e, i))
        },
        enqueueReplaceState: function(e, t, n) {
            e = e._reactInternals;
            var r = fl()
              , i = pl(e)
              , a = no(r, i);
            a.tag = 1,
            a.payload = t,
            n != null && (a.callback = n),
            t = ro(e, a, i),
            t !== null && (ml(t, e, i, r),
            io(t, e, i))
        },
        enqueueForceUpdate: function(e, t) {
            e = e._reactInternals;
            var n = fl()
              , r = pl(e)
              , i = no(n, r);
            i.tag = 2,
            t != null && (i.callback = t),
            t = ro(e, i, r),
            t !== null && (ml(t, e, r, n),
            io(t, e, r))
        }
    };
    function bs(e, t, n, r, i, a, o) {
        return e = e.stateNode,
        typeof e.shouldComponentUpdate == `function` ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !kr(n, r) || !kr(i, a) : !0
    }
    function xs(e, t, n) {
        var r = !1
          , i = Gi
          , a = t.contextType;
        return typeof a == `object` && a ? a = Ja(a) : (i = Xi(t) ? Ji : Ki.current,
        r = t.contextTypes,
        a = (r = r != null) ? Yi(e, i) : Gi),
        t = new t(n,a),
        e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null,
        t.updater = ys,
        e.stateNode = t,
        t._reactInternals = e,
        r && (e = e.stateNode,
        e.__reactInternalMemoizedUnmaskedChildContext = i,
        e.__reactInternalMemoizedMaskedChildContext = a),
        t
    }
    function Ss(e, t, n, r) {
        e = t.state,
        typeof t.componentWillReceiveProps == `function` && t.componentWillReceiveProps(n, r),
        typeof t.UNSAFE_componentWillReceiveProps == `function` && t.UNSAFE_componentWillReceiveProps(n, r),
        t.state !== e && ys.enqueueReplaceState(t, t.state, null)
    }
    function Cs(e, t, n, r) {
        var i = e.stateNode;
        i.props = n,
        i.state = e.memoizedState,
        i.refs = {},
        eo(e);
        var a = t.contextType;
        typeof a == `object` && a ? i.context = Ja(a) : (a = Xi(t) ? Ji : Ki.current,
        i.context = Yi(e, a)),
        i.state = e.memoizedState,
        a = t.getDerivedStateFromProps,
        typeof a == `function` && (vs(e, t, a, n),
        i.state = e.memoizedState),
        typeof t.getDerivedStateFromProps == `function` || typeof i.getSnapshotBeforeUpdate == `function` || typeof i.UNSAFE_componentWillMount != `function` && typeof i.componentWillMount != `function` || (t = i.state,
        typeof i.componentWillMount == `function` && i.componentWillMount(),
        typeof i.UNSAFE_componentWillMount == `function` && i.UNSAFE_componentWillMount(),
        t !== i.state && ys.enqueueReplaceState(i, i.state, null),
        oo(e, n, i, r),
        i.state = e.memoizedState),
        typeof i.componentDidMount == `function` && (e.flags |= 4194308)
    }
    function ws(e, t) {
        try {
            var n = ``
              , r = t;
            do
                n += L(r),
                r = r.return;
            while (r);
            var i = n
        } catch (e) {
            i = `
Error generating stack: ` + e.message + `
` + e.stack
        }
        return {
            value: e,
            source: t,
            stack: i,
            digest: null
        }
    }
    function Ts(e, t, n) {
        return {
            value: e,
            source: null,
            stack: n ?? null,
            digest: t ?? null
        }
    }
    var Es = typeof WeakMap == `function` ? WeakMap : Map;
    function Ds(e, t, n) {
        n = no(-1, n),
        n.tag = 3,
        n.payload = {
            element: null
        };
        var r = t.value;
        return n.callback = function() {
            nl || (nl = !0,
            rl = r)
        }
        ,
        n
    }
    function Os(e, t, n) {
        n = no(-1, n),
        n.tag = 3;
        var r = e.type.getDerivedStateFromError;
        if (typeof r == `function`) {
            var i = t.value;
            n.payload = function() {
                return r(i)
            }
            ,
            n.callback = function() {}
        }
        var a = e.stateNode;
        return a !== null && typeof a.componentDidCatch == `function` && (n.callback = function() {
            typeof r != `function` && (il === null ? il = new Set([this]) : il.add(this));
            var e = t.stack;
            this.componentDidCatch(t.value, {
                componentStack: e === null ? `` : e
            })
        }
        ),
        n
    }
    function ks(e, t, n) {
        var r = e.pingCache;
        if (r === null) {
            r = e.pingCache = new Es;
            var i = new Set;
            r.set(t, i)
        } else
            i = r.get(t),
            i === void 0 && (i = new Set,
            r.set(t, i));
        i.has(n) || (i.add(n),
        e = Rl.bind(null, e, t, n),
        t.then(e, e))
    }
    function As(e) {
        do {
            var t;
            if ((t = e.tag === 13) && (t = e.memoizedState,
            t = t === null ? !0 : t.dehydrated !== null),
            t)
                return e;
            e = e.return
        } while (e !== null);
        return null
    }
    function js(e, t, n, r, i) {
        return e.mode & 1 ? (e.flags |= 65536,
        e.lanes = i,
        e) : (e === t ? e.flags |= 65536 : (e.flags |= 128,
        n.flags |= 131072,
        n.flags &= -52805,
        n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = no(-1, 1),
        t.tag = 2,
        ro(n, t, 1))),
        n.lanes |= 1),
        e)
    }
    var Ms = C.ReactCurrentOwner
      , Ns = !1;
    function Ps(e, t, n, r) {
        t.child = e === null ? za(t, null, n, r) : Ra(t, e.child, n, r)
    }
    function Fs(e, t, n, r, i) {
        n = n.render;
        var a = t.ref;
        return qa(t, i),
        r = jo(e, t, n, r, a, i),
        n = Mo(),
        e !== null && !Ns ? (t.updateQueue = e.updateQueue,
        t.flags &= -2053,
        e.lanes &= ~i,
        tc(e, t, i)) : (K && n && ya(t),
        t.flags |= 1,
        Ps(e, t, r, i),
        t.child)
    }
    function Is(e, t, n, r, i) {
        if (e === null) {
            var a = n.type;
            return typeof a == `function` && !Kl(a) && a.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15,
            t.type = a,
            Ls(e, t, a, r, i)) : (e = Yl(n.type, null, r, t, t.mode, i),
            e.ref = t.ref,
            e.return = t,
            t.child = e)
        }
        if (a = e.child,
        (e.lanes & i) === 0) {
            var o = a.memoizedProps;
            if (n = n.compare,
            n = n === null ? kr : n,
            n(o, r) && e.ref === t.ref)
                return tc(e, t, i)
        }
        return t.flags |= 1,
        e = Jl(a, r),
        e.ref = t.ref,
        e.return = t,
        t.child = e
    }
    function Ls(e, t, n, r, i) {
        if (e !== null) {
            var a = e.memoizedProps;
            if (kr(a, r) && e.ref === t.ref)
                if (Ns = !1,
                t.pendingProps = r = a,
                (e.lanes & i) !== 0)
                    e.flags & 131072 && (Ns = !0);
                else
                    return t.lanes = e.lanes,
                    tc(e, t, i)
        }
        return Bs(e, t, n, r, i)
    }
    function Rs(e, t, n) {
        var r = t.pendingProps
          , i = r.children
          , a = e === null ? null : e.memoizedState;
        if (r.mode === `hidden`)
            if (!(t.mode & 1))
                t.memoizedState = {
                    baseLanes: 0,
                    cachePool: null,
                    transitions: null
                },
                G(Gc, Wc),
                Wc |= n;
            else {
                if (!(n & 1073741824))
                    return e = a === null ? n : a.baseLanes | n,
                    t.lanes = t.childLanes = 1073741824,
                    t.memoizedState = {
                        baseLanes: e,
                        cachePool: null,
                        transitions: null
                    },
                    t.updateQueue = null,
                    G(Gc, Wc),
                    Wc |= e,
                    null;
                t.memoizedState = {
                    baseLanes: 0,
                    cachePool: null,
                    transitions: null
                },
                r = a === null ? n : a.baseLanes,
                G(Gc, Wc),
                Wc |= r
            }
        else
            a === null ? r = n : (r = a.baseLanes | n,
            t.memoizedState = null),
            G(Gc, Wc),
            Wc |= r;
        return Ps(e, t, i, n),
        t.child
    }
    function zs(e, t) {
        var n = t.ref;
        (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512,
        t.flags |= 2097152)
    }
    function Bs(e, t, n, r, i) {
        var a = Xi(n) ? Ji : Ki.current;
        return a = Yi(t, a),
        qa(t, i),
        n = jo(e, t, n, r, a, i),
        r = Mo(),
        e !== null && !Ns ? (t.updateQueue = e.updateQueue,
        t.flags &= -2053,
        e.lanes &= ~i,
        tc(e, t, i)) : (K && r && ya(t),
        t.flags |= 1,
        Ps(e, t, n, i),
        t.child)
    }
    function Vs(e, t, n, r, i) {
        if (Xi(n)) {
            var a = !0;
            ea(t)
        } else
            a = !1;
        if (qa(t, i),
        t.stateNode === null)
            ec(e, t),
            xs(t, n, r),
            Cs(t, n, r, i),
            r = !0;
        else if (e === null) {
            var o = t.stateNode
              , s = t.memoizedProps;
            o.props = s;
            var c = o.context
              , l = n.contextType;
            typeof l == `object` && l ? l = Ja(l) : (l = Xi(n) ? Ji : Ki.current,
            l = Yi(t, l));
            var u = n.getDerivedStateFromProps
              , d = typeof u == `function` || typeof o.getSnapshotBeforeUpdate == `function`;
            d || typeof o.UNSAFE_componentWillReceiveProps != `function` && typeof o.componentWillReceiveProps != `function` || (s !== r || c !== l) && Ss(t, o, r, l),
            $a = !1;
            var f = t.memoizedState;
            o.state = f,
            oo(t, r, o, i),
            c = t.memoizedState,
            s !== r || f !== c || qi.current || $a ? (typeof u == `function` && (vs(t, n, u, r),
            c = t.memoizedState),
            (s = $a || bs(t, n, s, r, f, c, l)) ? (d || typeof o.UNSAFE_componentWillMount != `function` && typeof o.componentWillMount != `function` || (typeof o.componentWillMount == `function` && o.componentWillMount(),
            typeof o.UNSAFE_componentWillMount == `function` && o.UNSAFE_componentWillMount()),
            typeof o.componentDidMount == `function` && (t.flags |= 4194308)) : (typeof o.componentDidMount == `function` && (t.flags |= 4194308),
            t.memoizedProps = r,
            t.memoizedState = c),
            o.props = r,
            o.state = c,
            o.context = l,
            r = s) : (typeof o.componentDidMount == `function` && (t.flags |= 4194308),
            r = !1)
        } else {
            o = t.stateNode,
            to(e, t),
            s = t.memoizedProps,
            l = t.type === t.elementType ? s : _s(t.type, s),
            o.props = l,
            d = t.pendingProps,
            f = o.context,
            c = n.contextType,
            typeof c == `object` && c ? c = Ja(c) : (c = Xi(n) ? Ji : Ki.current,
            c = Yi(t, c));
            var p = n.getDerivedStateFromProps;
            (u = typeof p == `function` || typeof o.getSnapshotBeforeUpdate == `function`) || typeof o.UNSAFE_componentWillReceiveProps != `function` && typeof o.componentWillReceiveProps != `function` || (s !== d || f !== c) && Ss(t, o, r, c),
            $a = !1,
            f = t.memoizedState,
            o.state = f,
            oo(t, r, o, i);
            var m = t.memoizedState;
            s !== d || f !== m || qi.current || $a ? (typeof p == `function` && (vs(t, n, p, r),
            m = t.memoizedState),
            (l = $a || bs(t, n, l, r, f, m, c) || !1) ? (u || typeof o.UNSAFE_componentWillUpdate != `function` && typeof o.componentWillUpdate != `function` || (typeof o.componentWillUpdate == `function` && o.componentWillUpdate(r, m, c),
            typeof o.UNSAFE_componentWillUpdate == `function` && o.UNSAFE_componentWillUpdate(r, m, c)),
            typeof o.componentDidUpdate == `function` && (t.flags |= 4),
            typeof o.getSnapshotBeforeUpdate == `function` && (t.flags |= 1024)) : (typeof o.componentDidUpdate != `function` || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 4),
            typeof o.getSnapshotBeforeUpdate != `function` || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024),
            t.memoizedProps = r,
            t.memoizedState = m),
            o.props = r,
            o.state = m,
            o.context = c,
            r = l) : (typeof o.componentDidUpdate != `function` || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 4),
            typeof o.getSnapshotBeforeUpdate != `function` || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024),
            r = !1)
        }
        return Hs(e, t, n, r, a, i)
    }
    function Hs(e, t, n, r, i, a) {
        zs(e, t);
        var o = (t.flags & 128) != 0;
        if (!r && !o)
            return i && ta(t, n, !1),
            tc(e, t, a);
        r = t.stateNode,
        Ms.current = t;
        var s = o && typeof n.getDerivedStateFromError != `function` ? null : r.render();
        return t.flags |= 1,
        e !== null && o ? (t.child = Ra(t, e.child, null, a),
        t.child = Ra(t, null, s, a)) : Ps(e, t, s, a),
        t.memoizedState = r.state,
        i && ta(t, n, !0),
        t.child
    }
    function Us(e) {
        var t = e.stateNode;
        t.pendingContext ? Qi(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Qi(e, t.context, !1),
        mo(e, t.containerInfo)
    }
    function Ws(e, t, n, r, i) {
        return ja(),
        Ma(i),
        t.flags |= 256,
        Ps(e, t, n, r),
        t.child
    }
    var Gs = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0
    };
    function Ks(e) {
        return {
            baseLanes: e,
            cachePool: null,
            transitions: null
        }
    }
    function qs(e, t, n) {
        var r = t.pendingProps, i = q.current, a = !1, o = (t.flags & 128) != 0, s;
        if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : (i & 2) != 0),
        s ? (a = !0,
        t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1),
        G(q, i & 1),
        e === null)
            return Da(t),
            e = t.memoizedState,
            e !== null && (e = e.dehydrated,
            e !== null) ? (t.mode & 1 ? e.data === `$!` ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1,
            null) : (o = r.children,
            e = r.fallback,
            a ? (r = t.mode,
            a = t.child,
            o = {
                mode: `hidden`,
                children: o
            },
            !(r & 1) && a !== null ? (a.childLanes = 0,
            a.pendingProps = o) : a = Zl(o, r, 0, null),
            e = Xl(e, r, n, null),
            a.return = t,
            e.return = t,
            a.sibling = e,
            t.child = a,
            t.child.memoizedState = Ks(n),
            t.memoizedState = Gs,
            e) : Js(t, o));
        if (i = e.memoizedState,
        i !== null && (s = i.dehydrated,
        s !== null))
            return Xs(e, t, o, r, s, i, n);
        if (a) {
            a = r.fallback,
            o = t.mode,
            i = e.child,
            s = i.sibling;
            var c = {
                mode: `hidden`,
                children: r.children
            };
            return !(o & 1) && t.child !== i ? (r = t.child,
            r.childLanes = 0,
            r.pendingProps = c,
            t.deletions = null) : (r = Jl(i, c),
            r.subtreeFlags = i.subtreeFlags & 14680064),
            s === null ? (a = Xl(a, o, n, null),
            a.flags |= 2) : a = Jl(s, a),
            a.return = t,
            r.return = t,
            r.sibling = a,
            t.child = r,
            r = a,
            a = t.child,
            o = e.child.memoizedState,
            o = o === null ? Ks(n) : {
                baseLanes: o.baseLanes | n,
                cachePool: null,
                transitions: o.transitions
            },
            a.memoizedState = o,
            a.childLanes = e.childLanes & ~n,
            t.memoizedState = Gs,
            r
        }
        return a = e.child,
        e = a.sibling,
        r = Jl(a, {
            mode: `visible`,
            children: r.children
        }),
        !(t.mode & 1) && (r.lanes = n),
        r.return = t,
        r.sibling = null,
        e !== null && (n = t.deletions,
        n === null ? (t.deletions = [e],
        t.flags |= 16) : n.push(e)),
        t.child = r,
        t.memoizedState = null,
        r
    }
    function Js(e, t) {
        return t = Zl({
            mode: `visible`,
            children: t
        }, e.mode, 0, null),
        t.return = e,
        e.child = t
    }
    function Ys(e, t, n, r) {
        return r !== null && Ma(r),
        Ra(t, e.child, null, n),
        e = Js(t, t.pendingProps.children),
        e.flags |= 2,
        t.memoizedState = null,
        e
    }
    function Xs(e, t, n, i, a, o, s) {
        if (n)
            return t.flags & 256 ? (t.flags &= -257,
            i = Ts(Error(r(422))),
            Ys(e, t, s, i)) : t.memoizedState === null ? (o = i.fallback,
            a = t.mode,
            i = Zl({
                mode: `visible`,
                children: i.children
            }, a, 0, null),
            o = Xl(o, a, s, null),
            o.flags |= 2,
            i.return = t,
            o.return = t,
            i.sibling = o,
            t.child = i,
            t.mode & 1 && Ra(t, e.child, null, s),
            t.child.memoizedState = Ks(s),
            t.memoizedState = Gs,
            o) : (t.child = e.child,
            t.flags |= 128,
            null);
        if (!(t.mode & 1))
            return Ys(e, t, s, null);
        if (a.data === `$!`) {
            if (i = a.nextSibling && a.nextSibling.dataset,
            i)
                var c = i.dgst;
            return i = c,
            o = Error(r(419)),
            i = Ts(o, i, void 0),
            Ys(e, t, s, i)
        }
        if (c = (s & e.childLanes) !== 0,
        Ns || c) {
            if (i = Hc,
            i !== null) {
                switch (s & -s) {
                case 4:
                    a = 2;
                    break;
                case 16:
                    a = 8;
                    break;
                case 64:
                case 128:
                case 256:
                case 512:
                case 1024:
                case 2048:
                case 4096:
                case 8192:
                case 16384:
                case 32768:
                case 65536:
                case 131072:
                case 262144:
                case 524288:
                case 1048576:
                case 2097152:
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                case 67108864:
                    a = 32;
                    break;
                case 536870912:
                    a = 268435456;
                    break;
                default:
                    a = 0
                }
                a = (a & (i.suspendedLanes | s)) === 0 ? a : 0,
                a !== 0 && a !== o.retryLane && (o.retryLane = a,
                Qa(e, a),
                ml(i, e, a, -1))
            }
            return Ol(),
            i = Ts(Error(r(421))),
            Ys(e, t, s, i)
        }
        return a.data === `$?` ? (t.flags |= 128,
        t.child = e.child,
        t = Bl.bind(null, e),
        a._reactRetry = t,
        null) : (e = o.treeContext,
        Sa = ki(a.nextSibling),
        xa = t,
        K = !0,
        Ca = null,
        e !== null && (fa[pa++] = ha,
        fa[pa++] = ga,
        fa[pa++] = ma,
        ha = e.id,
        ga = e.overflow,
        ma = t),
        t = Js(t, i.children),
        t.flags |= 4096,
        t)
    }
    function Zs(e, t, n) {
        e.lanes |= t;
        var r = e.alternate;
        r !== null && (r.lanes |= t),
        Ka(e.return, t, n)
    }
    function Qs(e, t, n, r, i) {
        var a = e.memoizedState;
        a === null ? e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: r,
            tail: n,
            tailMode: i
        } : (a.isBackwards = t,
        a.rendering = null,
        a.renderingStartTime = 0,
        a.last = r,
        a.tail = n,
        a.tailMode = i)
    }
    function $s(e, t, n) {
        var r = t.pendingProps
          , i = r.revealOrder
          , a = r.tail;
        if (Ps(e, t, r.children, n),
        r = q.current,
        r & 2)
            r = r & 1 | 2,
            t.flags |= 128;
        else {
            if (e !== null && e.flags & 128)
                a: for (e = t.child; e !== null; ) {
                    if (e.tag === 13)
                        e.memoizedState !== null && Zs(e, n, t);
                    else if (e.tag === 19)
                        Zs(e, n, t);
                    else if (e.child !== null) {
                        e.child.return = e,
                        e = e.child;
                        continue
                    }
                    if (e === t)
                        break a;
                    for (; e.sibling === null; ) {
                        if (e.return === null || e.return === t)
                            break a;
                        e = e.return
                    }
                    e.sibling.return = e.return,
                    e = e.sibling
                }
            r &= 1
        }
        if (G(q, r),
        !(t.mode & 1))
            t.memoizedState = null;
        else
            switch (i) {
            case `forwards`:
                for (n = t.child,
                i = null; n !== null; )
                    e = n.alternate,
                    e !== null && vo(e) === null && (i = n),
                    n = n.sibling;
                n = i,
                n === null ? (i = t.child,
                t.child = null) : (i = n.sibling,
                n.sibling = null),
                Qs(t, !1, i, n, a);
                break;
            case `backwards`:
                for (n = null,
                i = t.child,
                t.child = null; i !== null; ) {
                    if (e = i.alternate,
                    e !== null && vo(e) === null) {
                        t.child = i;
                        break
                    }
                    e = i.sibling,
                    i.sibling = n,
                    n = i,
                    i = e
                }
                Qs(t, !0, n, null, a);
                break;
            case `together`:
                Qs(t, !1, null, null, void 0);
                break;
            default:
                t.memoizedState = null
            }
        return t.child
    }
    function ec(e, t) {
        !(t.mode & 1) && e !== null && (e.alternate = null,
        t.alternate = null,
        t.flags |= 2)
    }
    function tc(e, t, n) {
        if (e !== null && (t.dependencies = e.dependencies),
        Jc |= t.lanes,
        (n & t.childLanes) === 0)
            return null;
        if (e !== null && t.child !== e.child)
            throw Error(r(153));
        if (t.child !== null) {
            for (e = t.child,
            n = Jl(e, e.pendingProps),
            t.child = n,
            n.return = t; e.sibling !== null; )
                e = e.sibling,
                n = n.sibling = Jl(e, e.pendingProps),
                n.return = t;
            n.sibling = null
        }
        return t.child
    }
    function nc(e, t, n) {
        switch (t.tag) {
        case 3:
            Us(t),
            ja();
            break;
        case 5:
            go(t);
            break;
        case 1:
            Xi(t.type) && ea(t);
            break;
        case 4:
            mo(t, t.stateNode.containerInfo);
            break;
        case 10:
            var r = t.type._context
              , i = t.memoizedProps.value;
            G(Ba, r._currentValue),
            r._currentValue = i;
            break;
        case 13:
            if (r = t.memoizedState,
            r !== null)
                return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (G(q, q.current & 1),
                e = tc(e, t, n),
                e === null ? null : e.sibling) : qs(e, t, n) : (G(q, q.current & 1),
                t.flags |= 128,
                null);
            G(q, q.current & 1);
            break;
        case 19:
            if (r = (n & t.childLanes) !== 0,
            e.flags & 128) {
                if (r)
                    return $s(e, t, n);
                t.flags |= 128
            }
            if (i = t.memoizedState,
            i !== null && (i.rendering = null,
            i.tail = null,
            i.lastEffect = null),
            G(q, q.current),
            r)
                break;
            return null;
        case 22:
        case 23:
            return t.lanes = 0,
            Rs(e, t, n)
        }
        return tc(e, t, n)
    }
    var rc = function(e, t) {
        for (var n = t.child; n !== null; ) {
            if (n.tag === 5 || n.tag === 6)
                e.appendChild(n.stateNode);
            else if (n.tag !== 4 && n.child !== null) {
                n.child.return = n,
                n = n.child;
                continue
            }
            if (n === t)
                break;
            for (; n.sibling === null; ) {
                if (n.return === null || n.return === t)
                    return;
                n = n.return
            }
            n.sibling.return = n.return,
            n = n.sibling
        }
    }
      , ic = function(e, t, n, r) {
        var i = e.memoizedProps;
        if (i !== r) {
            e = t.stateNode,
            po(lo.current);
            var a = null;
            switch (n) {
            case `input`:
                i = he(e, i),
                r = he(e, r),
                a = [];
                break;
            case `select`:
                i = I({}, i, {
                    value: void 0
                }),
                r = I({}, r, {
                    value: void 0
                }),
                a = [];
                break;
            case `textarea`:
                i = Se(e, i),
                r = Se(e, r),
                a = [];
                break;
            default:
                typeof i.onClick != `function` && typeof r.onClick == `function` && (e.onclick = yi)
            }
            Ie(n, r);
            var o;
            for (u in n = null,
            i)
                if (!r.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null)
                    if (u === `style`) {
                        var c = i[u];
                        for (o in c)
                            c.hasOwnProperty(o) && (n ||= {},
                            n[o] = ``)
                    } else
                        u !== `dangerouslySetInnerHTML` && u !== `children` && u !== `suppressContentEditableWarning` && u !== `suppressHydrationWarning` && u !== `autoFocus` && (s.hasOwnProperty(u) ? a ||= [] : (a ||= []).push(u, null));
            for (u in r) {
                var l = r[u];
                if (c = i?.[u],
                r.hasOwnProperty(u) && l !== c && (l != null || c != null))
                    if (u === `style`)
                        if (c) {
                            for (o in c)
                                !c.hasOwnProperty(o) || l && l.hasOwnProperty(o) || (n ||= {},
                                n[o] = ``);
                            for (o in l)
                                l.hasOwnProperty(o) && c[o] !== l[o] && (n ||= {},
                                n[o] = l[o])
                        } else
                            n || (a ||= [],
                            a.push(u, n)),
                            n = l;
                    else
                        u === `dangerouslySetInnerHTML` ? (l = l ? l.__html : void 0,
                        c = c ? c.__html : void 0,
                        l != null && c !== l && (a ||= []).push(u, l)) : u === `children` ? typeof l != `string` && typeof l != `number` || (a ||= []).push(u, `` + l) : u !== `suppressContentEditableWarning` && u !== `suppressHydrationWarning` && (s.hasOwnProperty(u) ? (l != null && u === `onScroll` && U(`scroll`, e),
                        a || c === l || (a = [])) : (a ||= []).push(u, l))
            }
            n && (a ||= []).push(`style`, n);
            var u = a;
            (t.updateQueue = u) && (t.flags |= 4)
        }
    }
      , ac = function(e, t, n, r) {
        n !== r && (t.flags |= 4)
    };
    function oc(e, t) {
        if (!K)
            switch (e.tailMode) {
            case `hidden`:
                t = e.tail;
                for (var n = null; t !== null; )
                    t.alternate !== null && (n = t),
                    t = t.sibling;
                n === null ? e.tail = null : n.sibling = null;
                break;
            case `collapsed`:
                n = e.tail;
                for (var r = null; n !== null; )
                    n.alternate !== null && (r = n),
                    n = n.sibling;
                r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
            }
    }
    function sc(e) {
        var t = e.alternate !== null && e.alternate.child === e.child
          , n = 0
          , r = 0;
        if (t)
            for (var i = e.child; i !== null; )
                n |= i.lanes | i.childLanes,
                r |= i.subtreeFlags & 14680064,
                r |= i.flags & 14680064,
                i.return = e,
                i = i.sibling;
        else
            for (i = e.child; i !== null; )
                n |= i.lanes | i.childLanes,
                r |= i.subtreeFlags,
                r |= i.flags,
                i.return = e,
                i = i.sibling;
        return e.subtreeFlags |= r,
        e.childLanes = n,
        t
    }
    function cc(e, t, n) {
        var i = t.pendingProps;
        switch (ba(t),
        t.tag) {
        case 2:
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
            return sc(t),
            null;
        case 1:
            return Xi(t.type) && Zi(),
            sc(t),
            null;
        case 3:
            return i = t.stateNode,
            ho(),
            W(qi),
            W(Ki),
            bo(),
            i.pendingContext && (i.context = i.pendingContext,
            i.pendingContext = null),
            (e === null || e.child === null) && (ka(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024,
            Ca !== null && (vl(Ca),
            Ca = null))),
            sc(t),
            null;
        case 5:
            _o(t);
            var a = po(fo.current);
            if (n = t.type,
            e !== null && t.stateNode != null)
                ic(e, t, n, i, a),
                e.ref !== t.ref && (t.flags |= 512,
                t.flags |= 2097152);
            else {
                if (!i) {
                    if (t.stateNode === null)
                        throw Error(r(166));
                    return sc(t),
                    null
                }
                if (e = po(lo.current),
                ka(t)) {
                    i = t.stateNode,
                    n = t.type;
                    var o = t.memoizedProps;
                    switch (i[Mi] = t,
                    i[Ni] = o,
                    e = (t.mode & 1) != 0,
                    n) {
                    case `dialog`:
                        U(`cancel`, i),
                        U(`close`, i);
                        break;
                    case `iframe`:
                    case `object`:
                    case `embed`:
                        U(`load`, i);
                        break;
                    case `video`:
                    case `audio`:
                        for (a = 0; a < ni.length; a++)
                            U(ni[a], i);
                        break;
                    case `source`:
                        U(`error`, i);
                        break;
                    case `img`:
                    case `image`:
                    case `link`:
                        U(`error`, i),
                        U(`load`, i);
                        break;
                    case `details`:
                        U(`toggle`, i);
                        break;
                    case `input`:
                        ge(i, o),
                        U(`invalid`, i);
                        break;
                    case `select`:
                        i._wrapperState = {
                            wasMultiple: !!o.multiple
                        },
                        U(`invalid`, i);
                        break;
                    case `textarea`:
                        Ce(i, o),
                        U(`invalid`, i)
                    }
                    for (var c in Ie(n, o),
                    a = null,
                    o)
                        if (o.hasOwnProperty(c)) {
                            var l = o[c];
                            c === `children` ? typeof l == `string` ? i.textContent !== l && (!0 !== o.suppressHydrationWarning && vi(i.textContent, l, e),
                            a = [`children`, l]) : typeof l == `number` && i.textContent !== `` + l && (!0 !== o.suppressHydrationWarning && vi(i.textContent, l, e),
                            a = [`children`, `` + l]) : s.hasOwnProperty(c) && l != null && c === `onScroll` && U(`scroll`, i)
                        }
                    switch (n) {
                    case `input`:
                        fe(i),
                        ye(i, o, !0);
                        break;
                    case `textarea`:
                        fe(i),
                        Te(i);
                        break;
                    case `select`:
                    case `option`:
                        break;
                    default:
                        typeof o.onClick == `function` && (i.onclick = yi)
                    }
                    i = a,
                    t.updateQueue = i,
                    i !== null && (t.flags |= 4)
                } else {
                    c = a.nodeType === 9 ? a : a.ownerDocument,
                    e === `http://www.w3.org/1999/xhtml` && (e = Ee(n)),
                    e === `http://www.w3.org/1999/xhtml` ? n === `script` ? (e = c.createElement(`div`),
                    e.innerHTML = `<script><\/script>`,
                    e = e.removeChild(e.firstChild)) : typeof i.is == `string` ? e = c.createElement(n, {
                        is: i.is
                    }) : (e = c.createElement(n),
                    n === `select` && (c = e,
                    i.multiple ? c.multiple = !0 : i.size && (c.size = i.size))) : e = c.createElementNS(e, n),
                    e[Mi] = t,
                    e[Ni] = i,
                    rc(e, t, !1, !1),
                    t.stateNode = e;
                    a: {
                        switch (c = Le(n, i),
                        n) {
                        case `dialog`:
                            U(`cancel`, e),
                            U(`close`, e),
                            a = i;
                            break;
                        case `iframe`:
                        case `object`:
                        case `embed`:
                            U(`load`, e),
                            a = i;
                            break;
                        case `video`:
                        case `audio`:
                            for (a = 0; a < ni.length; a++)
                                U(ni[a], e);
                            a = i;
                            break;
                        case `source`:
                            U(`error`, e),
                            a = i;
                            break;
                        case `img`:
                        case `image`:
                        case `link`:
                            U(`error`, e),
                            U(`load`, e),
                            a = i;
                            break;
                        case `details`:
                            U(`toggle`, e),
                            a = i;
                            break;
                        case `input`:
                            ge(e, i),
                            a = he(e, i),
                            U(`invalid`, e);
                            break;
                        case `option`:
                            a = i;
                            break;
                        case `select`:
                            e._wrapperState = {
                                wasMultiple: !!i.multiple
                            },
                            a = I({}, i, {
                                value: void 0
                            }),
                            U(`invalid`, e);
                            break;
                        case `textarea`:
                            Ce(e, i),
                            a = Se(e, i),
                            U(`invalid`, e);
                            break;
                        default:
                            a = i
                        }
                        for (o in Ie(n, a),
                        l = a,
                        l)
                            if (l.hasOwnProperty(o)) {
                                var u = l[o];
                                o === `style` ? Pe(e, u) : o === `dangerouslySetInnerHTML` ? (u = u ? u.__html : void 0,
                                u != null && ke(e, u)) : o === `children` ? typeof u == `string` ? (n !== `textarea` || u !== ``) && Ae(e, u) : typeof u == `number` && Ae(e, `` + u) : o !== `suppressContentEditableWarning` && o !== `suppressHydrationWarning` && o !== `autoFocus` && (s.hasOwnProperty(o) ? u != null && o === `onScroll` && U(`scroll`, e) : u != null && S(e, o, u, c))
                            }
                        switch (n) {
                        case `input`:
                            fe(e),
                            ye(e, i, !1);
                            break;
                        case `textarea`:
                            fe(e),
                            Te(e);
                            break;
                        case `option`:
                            i.value != null && e.setAttribute(`value`, `` + le(i.value));
                            break;
                        case `select`:
                            e.multiple = !!i.multiple,
                            o = i.value,
                            o == null ? i.defaultValue != null && xe(e, !!i.multiple, i.defaultValue, !0) : xe(e, !!i.multiple, o, !1);
                            break;
                        default:
                            typeof a.onClick == `function` && (e.onclick = yi)
                        }
                        switch (n) {
                        case `button`:
                        case `input`:
                        case `select`:
                        case `textarea`:
                            i = !!i.autoFocus;
                            break a;
                        case `img`:
                            i = !0;
                            break a;
                        default:
                            i = !1
                        }
                    }
                    i && (t.flags |= 4)
                }
                t.ref !== null && (t.flags |= 512,
                t.flags |= 2097152)
            }
            return sc(t),
            null;
        case 6:
            if (e && t.stateNode != null)
                ac(e, t, e.memoizedProps, i);
            else {
                if (typeof i != `string` && t.stateNode === null)
                    throw Error(r(166));
                if (n = po(fo.current),
                po(lo.current),
                ka(t)) {
                    if (i = t.stateNode,
                    n = t.memoizedProps,
                    i[Mi] = t,
                    (o = i.nodeValue !== n) && (e = xa,
                    e !== null))
                        switch (e.tag) {
                        case 3:
                            vi(i.nodeValue, n, (e.mode & 1) != 0);
                            break;
                        case 5:
                            !0 !== e.memoizedProps.suppressHydrationWarning && vi(i.nodeValue, n, (e.mode & 1) != 0)
                        }
                    o && (t.flags |= 4)
                } else
                    i = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(i),
                    i[Mi] = t,
                    t.stateNode = i
            }
            return sc(t),
            null;
        case 13:
            if (W(q),
            i = t.memoizedState,
            e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                if (K && Sa !== null && t.mode & 1 && !(t.flags & 128))
                    Aa(),
                    ja(),
                    t.flags |= 98560,
                    o = !1;
                else if (o = ka(t),
                i !== null && i.dehydrated !== null) {
                    if (e === null) {
                        if (!o)
                            throw Error(r(318));
                        if (o = t.memoizedState,
                        o = o === null ? null : o.dehydrated,
                        !o)
                            throw Error(r(317));
                        o[Mi] = t
                    } else
                        ja(),
                        !(t.flags & 128) && (t.memoizedState = null),
                        t.flags |= 4;
                    sc(t),
                    o = !1
                } else
                    Ca !== null && (vl(Ca),
                    Ca = null),
                    o = !0;
                if (!o)
                    return t.flags & 65536 ? t : null
            }
            return t.flags & 128 ? (t.lanes = n,
            t) : (i = i !== null,
            i !== (e !== null && e.memoizedState !== null) && i && (t.child.flags |= 8192,
            t.mode & 1 && (e === null || q.current & 1 ? Kc === 0 && (Kc = 3) : Ol())),
            t.updateQueue !== null && (t.flags |= 4),
            sc(t),
            null);
        case 4:
            return ho(),
            e === null && ci(t.stateNode.containerInfo),
            sc(t),
            null;
        case 10:
            return Ga(t.type._context),
            sc(t),
            null;
        case 17:
            return Xi(t.type) && Zi(),
            sc(t),
            null;
        case 19:
            if (W(q),
            o = t.memoizedState,
            o === null)
                return sc(t),
                null;
            if (i = (t.flags & 128) != 0,
            c = o.rendering,
            c === null)
                if (i)
                    oc(o, !1);
                else {
                    if (Kc !== 0 || e !== null && e.flags & 128)
                        for (e = t.child; e !== null; ) {
                            if (c = vo(e),
                            c !== null) {
                                for (t.flags |= 128,
                                oc(o, !1),
                                i = c.updateQueue,
                                i !== null && (t.updateQueue = i,
                                t.flags |= 4),
                                t.subtreeFlags = 0,
                                i = n,
                                n = t.child; n !== null; )
                                    o = n,
                                    e = i,
                                    o.flags &= 14680066,
                                    c = o.alternate,
                                    c === null ? (o.childLanes = 0,
                                    o.lanes = e,
                                    o.child = null,
                                    o.subtreeFlags = 0,
                                    o.memoizedProps = null,
                                    o.memoizedState = null,
                                    o.updateQueue = null,
                                    o.dependencies = null,
                                    o.stateNode = null) : (o.childLanes = c.childLanes,
                                    o.lanes = c.lanes,
                                    o.child = c.child,
                                    o.subtreeFlags = 0,
                                    o.deletions = null,
                                    o.memoizedProps = c.memoizedProps,
                                    o.memoizedState = c.memoizedState,
                                    o.updateQueue = c.updateQueue,
                                    o.type = c.type,
                                    e = c.dependencies,
                                    o.dependencies = e === null ? null : {
                                        lanes: e.lanes,
                                        firstContext: e.firstContext
                                    }),
                                    n = n.sibling;
                                return G(q, q.current & 1 | 2),
                                t.child
                            }
                            e = e.sibling
                        }
                    o.tail !== null && z() > el && (t.flags |= 128,
                    i = !0,
                    oc(o, !1),
                    t.lanes = 4194304)
                }
            else {
                if (!i)
                    if (e = vo(c),
                    e !== null) {
                        if (t.flags |= 128,
                        i = !0,
                        n = e.updateQueue,
                        n !== null && (t.updateQueue = n,
                        t.flags |= 4),
                        oc(o, !0),
                        o.tail === null && o.tailMode === `hidden` && !c.alternate && !K)
                            return sc(t),
                            null
                    } else
                        2 * z() - o.renderingStartTime > el && n !== 1073741824 && (t.flags |= 128,
                        i = !0,
                        oc(o, !1),
                        t.lanes = 4194304);
                o.isBackwards ? (c.sibling = t.child,
                t.child = c) : (n = o.last,
                n === null ? t.child = c : n.sibling = c,
                o.last = c)
            }
            return o.tail === null ? (sc(t),
            null) : (t = o.tail,
            o.rendering = t,
            o.tail = t.sibling,
            o.renderingStartTime = z(),
            t.sibling = null,
            n = q.current,
            G(q, i ? n & 1 | 2 : n & 1),
            t);
        case 22:
        case 23:
            return wl(),
            i = t.memoizedState !== null,
            e !== null && e.memoizedState !== null !== i && (t.flags |= 8192),
            i && t.mode & 1 ? Wc & 1073741824 && (sc(t),
            t.subtreeFlags & 6 && (t.flags |= 8192)) : sc(t),
            null;
        case 24:
            return null;
        case 25:
            return null
        }
        throw Error(r(156, t.tag))
    }
    function lc(e, t) {
        switch (ba(t),
        t.tag) {
        case 1:
            return Xi(t.type) && Zi(),
            e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 3:
            return ho(),
            W(qi),
            W(Ki),
            bo(),
            e = t.flags,
            e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128,
            t) : null;
        case 5:
            return _o(t),
            null;
        case 13:
            if (W(q),
            e = t.memoizedState,
            e !== null && e.dehydrated !== null) {
                if (t.alternate === null)
                    throw Error(r(340));
                ja()
            }
            return e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 19:
            return W(q),
            null;
        case 4:
            return ho(),
            null;
        case 10:
            return Ga(t.type._context),
            null;
        case 22:
        case 23:
            return wl(),
            null;
        case 24:
            return null;
        default:
            return null
        }
    }
    var uc = !1
      , dc = !1
      , fc = typeof WeakSet == `function` ? WeakSet : Set
      , X = null;
    function pc(e, t) {
        var n = e.ref;
        if (n !== null)
            if (typeof n == `function`)
                try {
                    n(null)
                } catch (n) {
                    $(e, t, n)
                }
            else
                n.current = null
    }
    function mc(e, t, n) {
        try {
            n()
        } catch (n) {
            $(e, t, n)
        }
    }
    var hc = !1;
    function gc(e, t) {
        if (bi = pn,
        e = Nr(),
        Pr(e)) {
            if (`selectionStart`in e)
                var n = {
                    start: e.selectionStart,
                    end: e.selectionEnd
                };
            else
                a: {
                    n = (n = e.ownerDocument) && n.defaultView || window;
                    var i = n.getSelection && n.getSelection();
                    if (i && i.rangeCount !== 0) {
                        n = i.anchorNode;
                        var a = i.anchorOffset
                          , o = i.focusNode;
                        i = i.focusOffset;
                        try {
                            n.nodeType,
                            o.nodeType
                        } catch {
                            n = null;
                            break a
                        }
                        var s = 0
                          , c = -1
                          , l = -1
                          , u = 0
                          , d = 0
                          , f = e
                          , p = null;
                        b: for (; ; ) {
                            for (var m; f !== n || a !== 0 && f.nodeType !== 3 || (c = s + a),
                            f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i),
                            f.nodeType === 3 && (s += f.nodeValue.length),
                            (m = f.firstChild) !== null; )
                                p = f,
                                f = m;
                            for (; ; ) {
                                if (f === e)
                                    break b;
                                if (p === n && ++u === a && (c = s),
                                p === o && ++d === i && (l = s),
                                (m = f.nextSibling) !== null)
                                    break;
                                f = p,
                                p = f.parentNode
                            }
                            f = m
                        }
                        n = c === -1 || l === -1 ? null : {
                            start: c,
                            end: l
                        }
                    } else
                        n = null
                }
            n ||= {
                start: 0,
                end: 0
            }
        } else
            n = null;
        for (xi = {
            focusedElem: e,
            selectionRange: n
        },
        pn = !1,
        X = t; X !== null; )
            if (t = X,
            e = t.child,
            t.subtreeFlags & 1028 && e !== null)
                e.return = t,
                X = e;
            else
                for (; X !== null; ) {
                    t = X;
                    try {
                        var h = t.alternate;
                        if (t.flags & 1024)
                            switch (t.tag) {
                            case 0:
                            case 11:
                            case 15:
                                break;
                            case 1:
                                if (h !== null) {
                                    var g = h.memoizedProps
                                      , _ = h.memoizedState
                                      , v = t.stateNode;
                                    v.__reactInternalSnapshotBeforeUpdate = v.getSnapshotBeforeUpdate(t.elementType === t.type ? g : _s(t.type, g), _)
                                }
                                break;
                            case 3:
                                var y = t.stateNode.containerInfo;
                                y.nodeType === 1 ? y.textContent = `` : y.nodeType === 9 && y.documentElement && y.removeChild(y.documentElement);
                                break;
                            case 5:
                            case 6:
                            case 4:
                            case 17:
                                break;
                            default:
                                throw Error(r(163))
                            }
                    } catch (e) {
                        $(t, t.return, e)
                    }
                    if (e = t.sibling,
                    e !== null) {
                        e.return = t.return,
                        X = e;
                        break
                    }
                    X = t.return
                }
        return h = hc,
        hc = !1,
        h
    }
    function _c(e, t, n) {
        var r = t.updateQueue;
        if (r = r === null ? null : r.lastEffect,
        r !== null) {
            var i = r = r.next;
            do {
                if ((i.tag & e) === e) {
                    var a = i.destroy;
                    i.destroy = void 0,
                    a !== void 0 && mc(t, n, a)
                }
                i = i.next
            } while (i !== r)
        }
    }
    function vc(e, t) {
        if (t = t.updateQueue,
        t = t === null ? null : t.lastEffect,
        t !== null) {
            var n = t = t.next;
            do {
                if ((n.tag & e) === e) {
                    var r = n.create;
                    n.destroy = r()
                }
                n = n.next
            } while (n !== t)
        }
    }
    function yc(e) {
        var t = e.ref;
        if (t !== null) {
            var n = e.stateNode;
            switch (e.tag) {
            case 5:
                e = n;
                break;
            default:
                e = n
            }
            typeof t == `function` ? t(e) : t.current = e
        }
    }
    function bc(e) {
        var t = e.alternate;
        t !== null && (e.alternate = null,
        bc(t)),
        e.child = null,
        e.deletions = null,
        e.sibling = null,
        e.tag === 5 && (t = e.stateNode,
        t !== null && (delete t[Mi],
        delete t[Ni],
        delete t[Fi],
        delete t[Ii],
        delete t[Li])),
        e.stateNode = null,
        e.return = null,
        e.dependencies = null,
        e.memoizedProps = null,
        e.memoizedState = null,
        e.pendingProps = null,
        e.stateNode = null,
        e.updateQueue = null
    }
    function xc(e) {
        return e.tag === 5 || e.tag === 3 || e.tag === 4
    }
    function Sc(e) {
        a: for (; ; ) {
            for (; e.sibling === null; ) {
                if (e.return === null || xc(e.return))
                    return null;
                e = e.return
            }
            for (e.sibling.return = e.return,
            e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
                if (e.flags & 2 || e.child === null || e.tag === 4)
                    continue a;
                e.child.return = e,
                e = e.child
            }
            if (!(e.flags & 2))
                return e.stateNode
        }
    }
    function Cc(e, t, n) {
        var r = e.tag;
        if (r === 5 || r === 6)
            e = e.stateNode,
            t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode,
            t.insertBefore(e, n)) : (t = n,
            t.appendChild(e)),
            n = n._reactRootContainer,
            n != null || t.onclick !== null || (t.onclick = yi));
        else if (r !== 4 && (e = e.child,
        e !== null))
            for (Cc(e, t, n),
            e = e.sibling; e !== null; )
                Cc(e, t, n),
                e = e.sibling
    }
    function wc(e, t, n) {
        var r = e.tag;
        if (r === 5 || r === 6)
            e = e.stateNode,
            t ? n.insertBefore(e, t) : n.appendChild(e);
        else if (r !== 4 && (e = e.child,
        e !== null))
            for (wc(e, t, n),
            e = e.sibling; e !== null; )
                wc(e, t, n),
                e = e.sibling
    }
    var Tc = null
      , Ec = !1;
    function Dc(e, t, n) {
        for (n = n.child; n !== null; )
            Oc(e, t, n),
            n = n.sibling
    }
    function Oc(e, t, n) {
        if (wt && typeof wt.onCommitFiberUnmount == `function`)
            try {
                wt.onCommitFiberUnmount(Ct, n)
            } catch {}
        switch (n.tag) {
        case 5:
            dc || pc(n, t);
        case 6:
            var r = Tc
              , i = Ec;
            Tc = null,
            Dc(e, t, n),
            Tc = r,
            Ec = i,
            Tc !== null && (Ec ? (e = Tc,
            n = n.stateNode,
            e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Tc.removeChild(n.stateNode));
            break;
        case 18:
            Tc !== null && (Ec ? (e = Tc,
            n = n.stateNode,
            e.nodeType === 8 ? Oi(e.parentNode, n) : e.nodeType === 1 && Oi(e, n),
            dn(e)) : Oi(Tc, n.stateNode));
            break;
        case 4:
            r = Tc,
            i = Ec,
            Tc = n.stateNode.containerInfo,
            Ec = !0,
            Dc(e, t, n),
            Tc = r,
            Ec = i;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            if (!dc && (r = n.updateQueue,
            r !== null && (r = r.lastEffect,
            r !== null))) {
                i = r = r.next;
                do {
                    var a = i
                      , o = a.destroy;
                    a = a.tag,
                    o !== void 0 && (a & 2 || a & 4) && mc(n, t, o),
                    i = i.next
                } while (i !== r)
            }
            Dc(e, t, n);
            break;
        case 1:
            if (!dc && (pc(n, t),
            r = n.stateNode,
            typeof r.componentWillUnmount == `function`))
                try {
                    r.props = n.memoizedProps,
                    r.state = n.memoizedState,
                    r.componentWillUnmount()
                } catch (e) {
                    $(n, t, e)
                }
            Dc(e, t, n);
            break;
        case 21:
            Dc(e, t, n);
            break;
        case 22:
            n.mode & 1 ? (dc = (r = dc) || n.memoizedState !== null,
            Dc(e, t, n),
            dc = r) : Dc(e, t, n);
            break;
        default:
            Dc(e, t, n)
        }
    }
    function kc(e) {
        var t = e.updateQueue;
        if (t !== null) {
            e.updateQueue = null;
            var n = e.stateNode;
            n === null && (n = e.stateNode = new fc),
            t.forEach(function(t) {
                var r = Vl.bind(null, e, t);
                n.has(t) || (n.add(t),
                t.then(r, r))
            })
        }
    }
    function Ac(e, t) {
        var n = t.deletions;
        if (n !== null)
            for (var i = 0; i < n.length; i++) {
                var a = n[i];
                try {
                    var o = e
                      , s = t
                      , c = s;
                    a: for (; c !== null; ) {
                        switch (c.tag) {
                        case 5:
                            Tc = c.stateNode,
                            Ec = !1;
                            break a;
                        case 3:
                            Tc = c.stateNode.containerInfo,
                            Ec = !0;
                            break a;
                        case 4:
                            Tc = c.stateNode.containerInfo,
                            Ec = !0;
                            break a
                        }
                        c = c.return
                    }
                    if (Tc === null)
                        throw Error(r(160));
                    Oc(o, s, a),
                    Tc = null,
                    Ec = !1;
                    var l = a.alternate;
                    l !== null && (l.return = null),
                    a.return = null
                } catch (e) {
                    $(a, t, e)
                }
            }
        if (t.subtreeFlags & 12854)
            for (t = t.child; t !== null; )
                jc(t, e),
                t = t.sibling
    }
    function jc(e, t) {
        var n = e.alternate
          , i = e.flags;
        switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            if (Ac(t, e),
            Mc(e),
            i & 4) {
                try {
                    _c(3, e, e.return),
                    vc(3, e)
                } catch (t) {
                    $(e, e.return, t)
                }
                try {
                    _c(5, e, e.return)
                } catch (t) {
                    $(e, e.return, t)
                }
            }
            break;
        case 1:
            Ac(t, e),
            Mc(e),
            i & 512 && n !== null && pc(n, n.return);
            break;
        case 5:
            if (Ac(t, e),
            Mc(e),
            i & 512 && n !== null && pc(n, n.return),
            e.flags & 32) {
                var a = e.stateNode;
                try {
                    Ae(a, ``)
                } catch (t) {
                    $(e, e.return, t)
                }
            }
            if (i & 4 && (a = e.stateNode,
            a != null)) {
                var o = e.memoizedProps
                  , s = n === null ? o : n.memoizedProps
                  , c = e.type
                  , l = e.updateQueue;
                if (e.updateQueue = null,
                l !== null)
                    try {
                        c === `input` && o.type === `radio` && o.name != null && _e(a, o),
                        Le(c, s);
                        var u = Le(c, o);
                        for (s = 0; s < l.length; s += 2) {
                            var d = l[s]
                              , f = l[s + 1];
                            d === `style` ? Pe(a, f) : d === `dangerouslySetInnerHTML` ? ke(a, f) : d === `children` ? Ae(a, f) : S(a, d, f, u)
                        }
                        switch (c) {
                        case `input`:
                            ve(a, o);
                            break;
                        case `textarea`:
                            we(a, o);
                            break;
                        case `select`:
                            var p = a._wrapperState.wasMultiple;
                            a._wrapperState.wasMultiple = !!o.multiple;
                            var m = o.value;
                            m == null ? p !== !!o.multiple && (o.defaultValue == null ? xe(a, !!o.multiple, o.multiple ? [] : ``, !1) : xe(a, !!o.multiple, o.defaultValue, !0)) : xe(a, !!o.multiple, m, !1)
                        }
                        a[Ni] = o
                    } catch (t) {
                        $(e, e.return, t)
                    }
            }
            break;
        case 6:
            if (Ac(t, e),
            Mc(e),
            i & 4) {
                if (e.stateNode === null)
                    throw Error(r(162));
                a = e.stateNode,
                o = e.memoizedProps;
                try {
                    a.nodeValue = o
                } catch (t) {
                    $(e, e.return, t)
                }
            }
            break;
        case 3:
            if (Ac(t, e),
            Mc(e),
            i & 4 && n !== null && n.memoizedState.isDehydrated)
                try {
                    dn(t.containerInfo)
                } catch (t) {
                    $(e, e.return, t)
                }
            break;
        case 4:
            Ac(t, e),
            Mc(e);
            break;
        case 13:
            Ac(t, e),
            Mc(e),
            a = e.child,
            a.flags & 8192 && (o = a.memoizedState !== null,
            a.stateNode.isHidden = o,
            !o || a.alternate !== null && a.alternate.memoizedState !== null || ($c = z())),
            i & 4 && kc(e);
            break;
        case 22:
            if (d = n !== null && n.memoizedState !== null,
            e.mode & 1 ? (dc = (u = dc) || d,
            Ac(t, e),
            dc = u) : Ac(t, e),
            Mc(e),
            i & 8192) {
                if (u = e.memoizedState !== null,
                (e.stateNode.isHidden = u) && !d && e.mode & 1)
                    for (X = e,
                    d = e.child; d !== null; ) {
                        for (f = X = d; X !== null; ) {
                            switch (p = X,
                            m = p.child,
                            p.tag) {
                            case 0:
                            case 11:
                            case 14:
                            case 15:
                                _c(4, p, p.return);
                                break;
                            case 1:
                                pc(p, p.return);
                                var h = p.stateNode;
                                if (typeof h.componentWillUnmount == `function`) {
                                    i = p,
                                    n = p.return;
                                    try {
                                        t = i,
                                        h.props = t.memoizedProps,
                                        h.state = t.memoizedState,
                                        h.componentWillUnmount()
                                    } catch (e) {
                                        $(i, n, e)
                                    }
                                }
                                break;
                            case 5:
                                pc(p, p.return);
                                break;
                            case 22:
                                if (p.memoizedState !== null) {
                                    Ic(f);
                                    continue
                                }
                            }
                            m === null ? Ic(f) : (m.return = p,
                            X = m)
                        }
                        d = d.sibling
                    }
                a: for (d = null,
                f = e; ; ) {
                    if (f.tag === 5) {
                        if (d === null) {
                            d = f;
                            try {
                                a = f.stateNode,
                                u ? (o = a.style,
                                typeof o.setProperty == `function` ? o.setProperty(`display`, `none`, `important`) : o.display = `none`) : (c = f.stateNode,
                                l = f.memoizedProps.style,
                                s = l != null && l.hasOwnProperty(`display`) ? l.display : null,
                                c.style.display = Ne(`display`, s))
                            } catch (t) {
                                $(e, e.return, t)
                            }
                        }
                    } else if (f.tag === 6) {
                        if (d === null)
                            try {
                                f.stateNode.nodeValue = u ? `` : f.memoizedProps
                            } catch (t) {
                                $(e, e.return, t)
                            }
                    } else if ((f.tag !== 22 && f.tag !== 23 || f.memoizedState === null || f === e) && f.child !== null) {
                        f.child.return = f,
                        f = f.child;
                        continue
                    }
                    if (f === e)
                        break a;
                    for (; f.sibling === null; ) {
                        if (f.return === null || f.return === e)
                            break a;
                        d === f && (d = null),
                        f = f.return
                    }
                    d === f && (d = null),
                    f.sibling.return = f.return,
                    f = f.sibling
                }
            }
            break;
        case 19:
            Ac(t, e),
            Mc(e),
            i & 4 && kc(e);
            break;
        case 21:
            break;
        default:
            Ac(t, e),
            Mc(e)
        }
    }
    function Mc(e) {
        var t = e.flags;
        if (t & 2) {
            try {
                a: {
                    for (var n = e.return; n !== null; ) {
                        if (xc(n)) {
                            var i = n;
                            break a
                        }
                        n = n.return
                    }
                    throw Error(r(160))
                }
                switch (i.tag) {
                case 5:
                    var a = i.stateNode;
                    i.flags & 32 && (Ae(a, ``),
                    i.flags &= -33),
                    wc(e, Sc(e), a);
                    break;
                case 3:
                case 4:
                    var o = i.stateNode.containerInfo;
                    Cc(e, Sc(e), o);
                    break;
                default:
                    throw Error(r(161))
                }
            } catch (t) {
                $(e, e.return, t)
            }
            e.flags &= -3
        }
        t & 4096 && (e.flags &= -4097)
    }
    function Nc(e, t, n) {
        X = e,
        Pc(e, t, n)
    }
    function Pc(e, t, n) {
        for (var r = (e.mode & 1) != 0; X !== null; ) {
            var i = X
              , a = i.child;
            if (i.tag === 22 && r) {
                var o = i.memoizedState !== null || uc;
                if (!o) {
                    var s = i.alternate
                      , c = s !== null && s.memoizedState !== null || dc;
                    s = uc;
                    var l = dc;
                    if (uc = o,
                    (dc = c) && !l)
                        for (X = i; X !== null; )
                            o = X,
                            c = o.child,
                            o.tag === 22 && o.memoizedState !== null || c === null ? Lc(i) : (c.return = o,
                            X = c);
                    for (; a !== null; )
                        X = a,
                        Pc(a, t, n),
                        a = a.sibling;
                    X = i,
                    uc = s,
                    dc = l
                }
                Fc(e, t, n)
            } else
                i.subtreeFlags & 8772 && a !== null ? (a.return = i,
                X = a) : Fc(e, t, n)
        }
    }
    function Fc(e) {
        for (; X !== null; ) {
            var t = X;
            if (t.flags & 8772) {
                var n = t.alternate;
                try {
                    if (t.flags & 8772)
                        switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            dc || vc(5, t);
                            break;
                        case 1:
                            var i = t.stateNode;
                            if (t.flags & 4 && !dc)
                                if (n === null)
                                    i.componentDidMount();
                                else {
                                    var a = t.elementType === t.type ? n.memoizedProps : _s(t.type, n.memoizedProps);
                                    i.componentDidUpdate(a, n.memoizedState, i.__reactInternalSnapshotBeforeUpdate)
                                }
                            var o = t.updateQueue;
                            o !== null && so(t, o, i);
                            break;
                        case 3:
                            var s = t.updateQueue;
                            if (s !== null) {
                                if (n = null,
                                t.child !== null)
                                    switch (t.child.tag) {
                                    case 5:
                                        n = t.child.stateNode;
                                        break;
                                    case 1:
                                        n = t.child.stateNode
                                    }
                                so(t, s, n)
                            }
                            break;
                        case 5:
                            var c = t.stateNode;
                            if (n === null && t.flags & 4) {
                                n = c;
                                var l = t.memoizedProps;
                                switch (t.type) {
                                case `button`:
                                case `input`:
                                case `select`:
                                case `textarea`:
                                    l.autoFocus && n.focus();
                                    break;
                                case `img`:
                                    l.src && (n.src = l.src)
                                }
                            }
                            break;
                        case 6:
                            break;
                        case 4:
                            break;
                        case 12:
                            break;
                        case 13:
                            if (t.memoizedState === null) {
                                var u = t.alternate;
                                if (u !== null) {
                                    var d = u.memoizedState;
                                    if (d !== null) {
                                        var f = d.dehydrated;
                                        f !== null && dn(f)
                                    }
                                }
                            }
                            break;
                        case 19:
                        case 17:
                        case 21:
                        case 22:
                        case 23:
                        case 25:
                            break;
                        default:
                            throw Error(r(163))
                        }
                    dc || t.flags & 512 && yc(t)
                } catch (e) {
                    $(t, t.return, e)
                }
            }
            if (t === e) {
                X = null;
                break
            }
            if (n = t.sibling,
            n !== null) {
                n.return = t.return,
                X = n;
                break
            }
            X = t.return
        }
    }
    function Ic(e) {
        for (; X !== null; ) {
            var t = X;
            if (t === e) {
                X = null;
                break
            }
            var n = t.sibling;
            if (n !== null) {
                n.return = t.return,
                X = n;
                break
            }
            X = t.return
        }
    }
    function Lc(e) {
        for (; X !== null; ) {
            var t = X;
            try {
                switch (t.tag) {
                case 0:
                case 11:
                case 15:
                    var n = t.return;
                    try {
                        vc(4, t)
                    } catch (e) {
                        $(t, n, e)
                    }
                    break;
                case 1:
                    var r = t.stateNode;
                    if (typeof r.componentDidMount == `function`) {
                        var i = t.return;
                        try {
                            r.componentDidMount()
                        } catch (e) {
                            $(t, i, e)
                        }
                    }
                    var a = t.return;
                    try {
                        yc(t)
                    } catch (e) {
                        $(t, a, e)
                    }
                    break;
                case 5:
                    var o = t.return;
                    try {
                        yc(t)
                    } catch (e) {
                        $(t, o, e)
                    }
                }
            } catch (e) {
                $(t, t.return, e)
            }
            if (t === e) {
                X = null;
                break
            }
            var s = t.sibling;
            if (s !== null) {
                s.return = t.return,
                X = s;
                break
            }
            X = t.return
        }
    }
    var Rc = Math.ceil
      , zc = C.ReactCurrentDispatcher
      , Bc = C.ReactCurrentOwner
      , Vc = C.ReactCurrentBatchConfig
      , Z = 0
      , Hc = null
      , Q = null
      , Uc = 0
      , Wc = 0
      , Gc = Wi(0)
      , Kc = 0
      , qc = null
      , Jc = 0
      , Yc = 0
      , Xc = 0
      , Zc = null
      , Qc = null
      , $c = 0
      , el = 1 / 0
      , tl = null
      , nl = !1
      , rl = null
      , il = null
      , al = !1
      , ol = null
      , sl = 0
      , cl = 0
      , ll = null
      , ul = -1
      , dl = 0;
    function fl() {
        return Z & 6 ? z() : ul === -1 ? ul = z() : ul
    }
    function pl(e) {
        return e.mode & 1 ? Z & 2 && Uc !== 0 ? Uc & -Uc : Na.transition === null ? (e = B,
        e === 0 ? (e = window.event,
        e = e === void 0 ? 16 : yn(e.type),
        e) : e) : (dl === 0 && (dl = Lt()),
        dl) : 1
    }
    function ml(e, t, n, i) {
        if (50 < cl)
            throw cl = 0,
            ll = null,
            Error(r(185));
        zt(e, n, i),
        (!(Z & 2) || e !== Hc) && (e === Hc && (!(Z & 2) && (Yc |= n),
        Kc === 4 && bl(e, Uc)),
        hl(e, i),
        n === 1 && Z === 0 && !(t.mode & 1) && (el = z() + 500,
        ra && sa()))
    }
    function hl(e, t) {
        var n = e.callbackNode;
        Ft(e, t);
        var r = Nt(e, e === Hc ? Uc : 0);
        if (r === 0)
            n !== null && mt(n),
            e.callbackNode = null,
            e.callbackPriority = 0;
        else if (t = r & -r,
        e.callbackPriority !== t) {
            if (n != null && mt(n),
            t === 1)
                e.tag === 0 ? oa(xl.bind(null, e)) : aa(xl.bind(null, e)),
                Ei(function() {
                    !(Z & 6) && sa()
                }),
                n = null;
            else {
                switch (Ht(r)) {
                case 1:
                    n = vt;
                    break;
                case 4:
                    n = yt;
                    break;
                case 16:
                    n = bt;
                    break;
                case 536870912:
                    n = St;
                    break;
                default:
                    n = bt
                }
                n = Ul(n, gl.bind(null, e))
            }
            e.callbackPriority = t,
            e.callbackNode = n
        }
    }
    function gl(e, t) {
        if (ul = -1,
        dl = 0,
        Z & 6)
            throw Error(r(327));
        var n = e.callbackNode;
        if (Il() && e.callbackNode !== n)
            return null;
        var i = Nt(e, e === Hc ? Uc : 0);
        if (i === 0)
            return null;
        if (i & 30 || (i & e.expiredLanes) !== 0 || t)
            t = kl(e, i);
        else {
            t = i;
            var a = Z;
            Z |= 2;
            var o = Dl();
            (Hc !== e || Uc !== t) && (tl = null,
            el = z() + 500,
            Tl(e, t));
            do
                try {
                    jl();
                    break
                } catch (t) {
                    El(e, t)
                }
            while (1);
            Wa(),
            zc.current = o,
            Z = a,
            Q === null ? (Hc = null,
            Uc = 0,
            t = Kc) : t = 0
        }
        if (t !== 0) {
            if (t === 2 && (a = It(e),
            a !== 0 && (i = a,
            t = _l(e, a))),
            t === 1)
                throw n = qc,
                Tl(e, 0),
                bl(e, i),
                hl(e, z()),
                n;
            if (t === 6)
                bl(e, i);
            else {
                if (a = e.current.alternate,
                !(i & 30) && !yl(a) && (t = kl(e, i),
                t === 2 && (o = It(e),
                o !== 0 && (i = o,
                t = _l(e, o))),
                t === 1))
                    throw n = qc,
                    Tl(e, 0),
                    bl(e, i),
                    hl(e, z()),
                    n;
                switch (e.finishedWork = a,
                e.finishedLanes = i,
                t) {
                case 0:
                case 1:
                    throw Error(r(345));
                case 2:
                    Pl(e, Qc, tl);
                    break;
                case 3:
                    if (bl(e, i),
                    (i & 130023424) === i && (t = $c + 500 - z(),
                    10 < t)) {
                        if (Nt(e, 0) !== 0)
                            break;
                        if (a = e.suspendedLanes,
                        (a & i) !== i) {
                            fl(),
                            e.pingedLanes |= e.suspendedLanes & a;
                            break
                        }
                        e.timeoutHandle = Ci(Pl.bind(null, e, Qc, tl), t);
                        break
                    }
                    Pl(e, Qc, tl);
                    break;
                case 4:
                    if (bl(e, i),
                    (i & 4194240) === i)
                        break;
                    for (t = e.eventTimes,
                    a = -1; 0 < i; ) {
                        var s = 31 - Et(i);
                        o = 1 << s,
                        s = t[s],
                        s > a && (a = s),
                        i &= ~o
                    }
                    if (i = a,
                    i = z() - i,
                    i = (120 > i ? 120 : 480 > i ? 480 : 1080 > i ? 1080 : 1920 > i ? 1920 : 3e3 > i ? 3e3 : 4320 > i ? 4320 : 1960 * Rc(i / 1960)) - i,
                    10 < i) {
                        e.timeoutHandle = Ci(Pl.bind(null, e, Qc, tl), i);
                        break
                    }
                    Pl(e, Qc, tl);
                    break;
                case 5:
                    Pl(e, Qc, tl);
                    break;
                default:
                    throw Error(r(329))
                }
            }
        }
        return hl(e, z()),
        e.callbackNode === n ? gl.bind(null, e) : null
    }
    function _l(e, t) {
        var n = Zc;
        return e.current.memoizedState.isDehydrated && (Tl(e, t).flags |= 256),
        e = kl(e, t),
        e !== 2 && (t = Qc,
        Qc = n,
        t !== null && vl(t)),
        e
    }
    function vl(e) {
        Qc === null ? Qc = e : Qc.push.apply(Qc, e)
    }
    function yl(e) {
        for (var t = e; ; ) {
            if (t.flags & 16384) {
                var n = t.updateQueue;
                if (n !== null && (n = n.stores,
                n !== null))
                    for (var r = 0; r < n.length; r++) {
                        var i = n[r]
                          , a = i.getSnapshot;
                        i = i.value;
                        try {
                            if (!Or(a(), i))
                                return !1
                        } catch {
                            return !1
                        }
                    }
            }
            if (n = t.child,
            t.subtreeFlags & 16384 && n !== null)
                n.return = t,
                t = n;
            else {
                if (t === e)
                    break;
                for (; t.sibling === null; ) {
                    if (t.return === null || t.return === e)
                        return !0;
                    t = t.return
                }
                t.sibling.return = t.return,
                t = t.sibling
            }
        }
        return !0
    }
    function bl(e, t) {
        for (t &= ~Xc,
        t &= ~Yc,
        e.suspendedLanes |= t,
        e.pingedLanes &= ~t,
        e = e.expirationTimes; 0 < t; ) {
            var n = 31 - Et(t)
              , r = 1 << n;
            e[n] = -1,
            t &= ~r
        }
    }
    function xl(e) {
        if (Z & 6)
            throw Error(r(327));
        Il();
        var t = Nt(e, 0);
        if (!(t & 1))
            return hl(e, z()),
            null;
        var n = kl(e, t);
        if (e.tag !== 0 && n === 2) {
            var i = It(e);
            i !== 0 && (t = i,
            n = _l(e, i))
        }
        if (n === 1)
            throw n = qc,
            Tl(e, 0),
            bl(e, t),
            hl(e, z()),
            n;
        if (n === 6)
            throw Error(r(345));
        return e.finishedWork = e.current.alternate,
        e.finishedLanes = t,
        Pl(e, Qc, tl),
        hl(e, z()),
        null
    }
    function Sl(e, t) {
        var n = Z;
        Z |= 1;
        try {
            return e(t)
        } finally {
            Z = n,
            Z === 0 && (el = z() + 500,
            ra && sa())
        }
    }
    function Cl(e) {
        ol !== null && ol.tag === 0 && !(Z & 6) && Il();
        var t = Z;
        Z |= 1;
        var n = Vc.transition
          , r = B;
        try {
            if (Vc.transition = null,
            B = 1,
            e)
                return e()
        } finally {
            B = r,
            Vc.transition = n,
            Z = t,
            !(Z & 6) && sa()
        }
    }
    function wl() {
        Wc = Gc.current,
        W(Gc)
    }
    function Tl(e, t) {
        e.finishedWork = null,
        e.finishedLanes = 0;
        var n = e.timeoutHandle;
        if (n !== -1 && (e.timeoutHandle = -1,
        wi(n)),
        Q !== null)
            for (n = Q.return; n !== null; ) {
                var r = n;
                switch (ba(r),
                r.tag) {
                case 1:
                    r = r.type.childContextTypes,
                    r != null && Zi();
                    break;
                case 3:
                    ho(),
                    W(qi),
                    W(Ki),
                    bo();
                    break;
                case 5:
                    _o(r);
                    break;
                case 4:
                    ho();
                    break;
                case 13:
                    W(q);
                    break;
                case 19:
                    W(q);
                    break;
                case 10:
                    Ga(r.type._context);
                    break;
                case 22:
                case 23:
                    wl()
                }
                n = n.return
            }
        if (Hc = e,
        Q = e = Jl(e.current, null),
        Uc = Wc = t,
        Kc = 0,
        qc = null,
        Xc = Yc = Jc = 0,
        Qc = Zc = null,
        Ya !== null) {
            for (t = 0; t < Ya.length; t++)
                if (n = Ya[t],
                r = n.interleaved,
                r !== null) {
                    n.interleaved = null;
                    var i = r.next
                      , a = n.pending;
                    if (a !== null) {
                        var o = a.next;
                        a.next = i,
                        r.next = o
                    }
                    n.pending = r
                }
            Ya = null
        }
        return e
    }
    function El(e, t) {
        do {
            var n = Q;
            try {
                if (Wa(),
                xo.current = ps,
                To) {
                    for (var i = J.memoizedState; i !== null; ) {
                        var a = i.queue;
                        a !== null && (a.pending = null),
                        i = i.next
                    }
                    To = !1
                }
                if (Co = 0,
                wo = Y = J = null,
                Eo = !1,
                Do = 0,
                Bc.current = null,
                n === null || n.return === null) {
                    Kc = 1,
                    qc = t,
                    Q = null;
                    break
                }
                a: {
                    var o = e
                      , s = n.return
                      , c = n
                      , l = t;
                    if (t = Uc,
                    c.flags |= 32768,
                    typeof l == `object` && l && typeof l.then == `function`) {
                        var u = l
                          , d = c
                          , f = d.tag;
                        if (!(d.mode & 1) && (f === 0 || f === 11 || f === 15)) {
                            var p = d.alternate;
                            p ? (d.updateQueue = p.updateQueue,
                            d.memoizedState = p.memoizedState,
                            d.lanes = p.lanes) : (d.updateQueue = null,
                            d.memoizedState = null)
                        }
                        var m = As(s);
                        if (m !== null) {
                            m.flags &= -257,
                            js(m, s, c, o, t),
                            m.mode & 1 && ks(o, u, t),
                            t = m,
                            l = u;
                            var h = t.updateQueue;
                            if (h === null) {
                                var g = new Set;
                                g.add(l),
                                t.updateQueue = g
                            } else
                                h.add(l);
                            break a
                        } else {
                            if (!(t & 1)) {
                                ks(o, u, t),
                                Ol();
                                break a
                            }
                            l = Error(r(426))
                        }
                    } else if (K && c.mode & 1) {
                        var _ = As(s);
                        if (_ !== null) {
                            !(_.flags & 65536) && (_.flags |= 256),
                            js(_, s, c, o, t),
                            Ma(ws(l, c));
                            break a
                        }
                    }
                    o = l = ws(l, c),
                    Kc !== 4 && (Kc = 2),
                    Zc === null ? Zc = [o] : Zc.push(o),
                    o = s;
                    do {
                        switch (o.tag) {
                        case 3:
                            o.flags |= 65536,
                            t &= -t,
                            o.lanes |= t;
                            var v = Ds(o, l, t);
                            ao(o, v);
                            break a;
                        case 1:
                            c = l;
                            var y = o.type
                              , b = o.stateNode;
                            if (!(o.flags & 128) && (typeof y.getDerivedStateFromError == `function` || b !== null && typeof b.componentDidCatch == `function` && (il === null || !il.has(b)))) {
                                o.flags |= 65536,
                                t &= -t,
                                o.lanes |= t;
                                var x = Os(o, c, t);
                                ao(o, x);
                                break a
                            }
                        }
                        o = o.return
                    } while (o !== null)
                }
                Nl(n)
            } catch (e) {
                t = e,
                Q === n && n !== null && (Q = n = n.return);
                continue
            }
            break
        } while (1)
    }
    function Dl() {
        var e = zc.current;
        return zc.current = ps,
        e === null ? ps : e
    }
    function Ol() {
        (Kc === 0 || Kc === 3 || Kc === 2) && (Kc = 4),
        Hc === null || !(Jc & 268435455) && !(Yc & 268435455) || bl(Hc, Uc)
    }
    function kl(e, t) {
        var n = Z;
        Z |= 2;
        var i = Dl();
        (Hc !== e || Uc !== t) && (tl = null,
        Tl(e, t));
        do
            try {
                Al();
                break
            } catch (t) {
                El(e, t)
            }
        while (1);
        if (Wa(),
        Z = n,
        zc.current = i,
        Q !== null)
            throw Error(r(261));
        return Hc = null,
        Uc = 0,
        Kc
    }
    function Al() {
        for (; Q !== null; )
            Ml(Q)
    }
    function jl() {
        for (; Q !== null && !ht(); )
            Ml(Q)
    }
    function Ml(e) {
        var t = Hl(e.alternate, e, Wc);
        e.memoizedProps = e.pendingProps,
        t === null ? Nl(e) : Q = t,
        Bc.current = null
    }
    function Nl(e) {
        var t = e;
        do {
            var n = t.alternate;
            if (e = t.return,
            t.flags & 32768) {
                if (n = lc(n, t),
                n !== null) {
                    n.flags &= 32767,
                    Q = n;
                    return
                }
                if (e !== null)
                    e.flags |= 32768,
                    e.subtreeFlags = 0,
                    e.deletions = null;
                else {
                    Kc = 6,
                    Q = null;
                    return
                }
            } else if (n = cc(n, t, Wc),
            n !== null) {
                Q = n;
                return
            }
            if (t = t.sibling,
            t !== null) {
                Q = t;
                return
            }
            Q = t = e
        } while (t !== null);
        Kc === 0 && (Kc = 5)
    }
    function Pl(e, t, n) {
        var r = B
          , i = Vc.transition;
        try {
            Vc.transition = null,
            B = 1,
            Fl(e, t, n, r)
        } finally {
            Vc.transition = i,
            B = r
        }
        return null
    }
    function Fl(e, t, n, i) {
        do
            Il();
        while (ol !== null);
        if (Z & 6)
            throw Error(r(327));
        n = e.finishedWork;
        var a = e.finishedLanes;
        if (n === null)
            return null;
        if (e.finishedWork = null,
        e.finishedLanes = 0,
        n === e.current)
            throw Error(r(177));
        e.callbackNode = null,
        e.callbackPriority = 0;
        var o = n.lanes | n.childLanes;
        if (Bt(e, o),
        e === Hc && (Q = Hc = null,
        Uc = 0),
        !(n.subtreeFlags & 2064) && !(n.flags & 2064) || al || (al = !0,
        Ul(bt, function() {
            return Il(),
            null
        })),
        o = (n.flags & 15990) != 0,
        n.subtreeFlags & 15990 || o) {
            o = Vc.transition,
            Vc.transition = null;
            var s = B;
            B = 1;
            var c = Z;
            Z |= 4,
            Bc.current = null,
            gc(e, n),
            jc(n, e),
            Fr(xi),
            pn = !!bi,
            xi = bi = null,
            e.current = n,
            Nc(n, e, a),
            gt(),
            Z = c,
            B = s,
            Vc.transition = o
        } else
            e.current = n;
        if (al && (al = !1,
        ol = e,
        sl = a),
        o = e.pendingLanes,
        o === 0 && (il = null),
        Tt(n.stateNode, i),
        hl(e, z()),
        t !== null)
            for (i = e.onRecoverableError,
            n = 0; n < t.length; n++)
                a = t[n],
                i(a.value, {
                    componentStack: a.stack,
                    digest: a.digest
                });
        if (nl)
            throw nl = !1,
            e = rl,
            rl = null,
            e;
        return sl & 1 && e.tag !== 0 && Il(),
        o = e.pendingLanes,
        o & 1 ? e === ll ? cl++ : (cl = 0,
        ll = e) : cl = 0,
        sa(),
        null
    }
    function Il() {
        if (ol !== null) {
            var e = Ht(sl)
              , t = Vc.transition
              , n = B;
            try {
                if (Vc.transition = null,
                B = 16 > e ? 16 : e,
                ol === null)
                    var i = !1;
                else {
                    if (e = ol,
                    ol = null,
                    sl = 0,
                    Z & 6)
                        throw Error(r(331));
                    var a = Z;
                    for (Z |= 4,
                    X = e.current; X !== null; ) {
                        var o = X
                          , s = o.child;
                        if (X.flags & 16) {
                            var c = o.deletions;
                            if (c !== null) {
                                for (var l = 0; l < c.length; l++) {
                                    var u = c[l];
                                    for (X = u; X !== null; ) {
                                        var d = X;
                                        switch (d.tag) {
                                        case 0:
                                        case 11:
                                        case 15:
                                            _c(8, d, o)
                                        }
                                        var f = d.child;
                                        if (f !== null)
                                            f.return = d,
                                            X = f;
                                        else
                                            for (; X !== null; ) {
                                                d = X;
                                                var p = d.sibling
                                                  , m = d.return;
                                                if (bc(d),
                                                d === u) {
                                                    X = null;
                                                    break
                                                }
                                                if (p !== null) {
                                                    p.return = m,
                                                    X = p;
                                                    break
                                                }
                                                X = m
                                            }
                                    }
                                }
                                var h = o.alternate;
                                if (h !== null) {
                                    var g = h.child;
                                    if (g !== null) {
                                        h.child = null;
                                        do {
                                            var _ = g.sibling;
                                            g.sibling = null,
                                            g = _
                                        } while (g !== null)
                                    }
                                }
                                X = o
                            }
                        }
                        if (o.subtreeFlags & 2064 && s !== null)
                            s.return = o,
                            X = s;
                        else
                            b: for (; X !== null; ) {
                                if (o = X,
                                o.flags & 2048)
                                    switch (o.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        _c(9, o, o.return)
                                    }
                                var v = o.sibling;
                                if (v !== null) {
                                    v.return = o.return,
                                    X = v;
                                    break b
                                }
                                X = o.return
                            }
                    }
                    var y = e.current;
                    for (X = y; X !== null; ) {
                        s = X;
                        var b = s.child;
                        if (s.subtreeFlags & 2064 && b !== null)
                            b.return = s,
                            X = b;
                        else
                            b: for (s = y; X !== null; ) {
                                if (c = X,
                                c.flags & 2048)
                                    try {
                                        switch (c.tag) {
                                        case 0:
                                        case 11:
                                        case 15:
                                            vc(9, c)
                                        }
                                    } catch (e) {
                                        $(c, c.return, e)
                                    }
                                if (c === s) {
                                    X = null;
                                    break b
                                }
                                var x = c.sibling;
                                if (x !== null) {
                                    x.return = c.return,
                                    X = x;
                                    break b
                                }
                                X = c.return
                            }
                    }
                    if (Z = a,
                    sa(),
                    wt && typeof wt.onPostCommitFiberRoot == `function`)
                        try {
                            wt.onPostCommitFiberRoot(Ct, e)
                        } catch {}
                    i = !0
                }
                return i
            } finally {
                B = n,
                Vc.transition = t
            }
        }
        return !1
    }
    function Ll(e, t, n) {
        t = ws(n, t),
        t = Ds(e, t, 1),
        e = ro(e, t, 1),
        t = fl(),
        e !== null && (zt(e, 1, t),
        hl(e, t))
    }
    function $(e, t, n) {
        if (e.tag === 3)
            Ll(e, e, n);
        else
            for (; t !== null; ) {
                if (t.tag === 3) {
                    Ll(t, e, n);
                    break
                } else if (t.tag === 1) {
                    var r = t.stateNode;
                    if (typeof t.type.getDerivedStateFromError == `function` || typeof r.componentDidCatch == `function` && (il === null || !il.has(r))) {
                        e = ws(n, e),
                        e = Os(t, e, 1),
                        t = ro(t, e, 1),
                        e = fl(),
                        t !== null && (zt(t, 1, e),
                        hl(t, e));
                        break
                    }
                }
                t = t.return
            }
    }
    function Rl(e, t, n) {
        var r = e.pingCache;
        r !== null && r.delete(t),
        t = fl(),
        e.pingedLanes |= e.suspendedLanes & n,
        Hc === e && (Uc & n) === n && (Kc === 4 || Kc === 3 && (Uc & 130023424) === Uc && 500 > z() - $c ? Tl(e, 0) : Xc |= n),
        hl(e, t)
    }
    function zl(e, t) {
        t === 0 && (e.mode & 1 ? (t = jt,
        jt <<= 1,
        !(jt & 130023424) && (jt = 4194304)) : t = 1);
        var n = fl();
        e = Qa(e, t),
        e !== null && (zt(e, t, n),
        hl(e, n))
    }
    function Bl(e) {
        var t = e.memoizedState
          , n = 0;
        t !== null && (n = t.retryLane),
        zl(e, n)
    }
    function Vl(e, t) {
        var n = 0;
        switch (e.tag) {
        case 13:
            var i = e.stateNode
              , a = e.memoizedState;
            a !== null && (n = a.retryLane);
            break;
        case 19:
            i = e.stateNode;
            break;
        default:
            throw Error(r(314))
        }
        i !== null && i.delete(t),
        zl(e, n)
    }
    var Hl = function(e, t, n) {
        if (e !== null)
            if (e.memoizedProps !== t.pendingProps || qi.current)
                Ns = !0;
            else {
                if ((e.lanes & n) === 0 && !(t.flags & 128))
                    return Ns = !1,
                    nc(e, t, n);
                Ns = !!(e.flags & 131072)
            }
        else
            Ns = !1,
            K && t.flags & 1048576 && va(t, da, t.index);
        switch (t.lanes = 0,
        t.tag) {
        case 2:
            var i = t.type;
            ec(e, t),
            e = t.pendingProps;
            var a = Yi(t, Ki.current);
            qa(t, n),
            a = jo(null, t, i, e, a, n);
            var o = Mo();
            return t.flags |= 1,
            typeof a == `object` && a && typeof a.render == `function` && a.$$typeof === void 0 ? (t.tag = 1,
            t.memoizedState = null,
            t.updateQueue = null,
            Xi(i) ? (o = !0,
            ea(t)) : o = !1,
            t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null,
            eo(t),
            a.updater = ys,
            t.stateNode = a,
            a._reactInternals = t,
            Cs(t, i, e, n),
            t = Hs(null, t, i, !0, o, n)) : (t.tag = 0,
            K && o && ya(t),
            Ps(null, t, a, n),
            t = t.child),
            t;
        case 16:
            i = t.elementType;
            a: {
                switch (ec(e, t),
                e = t.pendingProps,
                a = i._init,
                i = a(i._payload),
                t.type = i,
                a = t.tag = ql(i),
                e = _s(i, e),
                a) {
                case 0:
                    t = Bs(null, t, i, e, n);
                    break a;
                case 1:
                    t = Vs(null, t, i, e, n);
                    break a;
                case 11:
                    t = Fs(null, t, i, e, n);
                    break a;
                case 14:
                    t = Is(null, t, i, _s(i.type, e), n);
                    break a
                }
                throw Error(r(306, i, ``))
            }
            return t;
        case 0:
            return i = t.type,
            a = t.pendingProps,
            a = t.elementType === i ? a : _s(i, a),
            Bs(e, t, i, a, n);
        case 1:
            return i = t.type,
            a = t.pendingProps,
            a = t.elementType === i ? a : _s(i, a),
            Vs(e, t, i, a, n);
        case 3:
            a: {
                if (Us(t),
                e === null)
                    throw Error(r(387));
                i = t.pendingProps,
                o = t.memoizedState,
                a = o.element,
                to(e, t),
                oo(t, i, null, n);
                var s = t.memoizedState;
                if (i = s.element,
                o.isDehydrated)
                    if (o = {
                        element: i,
                        isDehydrated: !1,
                        cache: s.cache,
                        pendingSuspenseBoundaries: s.pendingSuspenseBoundaries,
                        transitions: s.transitions
                    },
                    t.updateQueue.baseState = o,
                    t.memoizedState = o,
                    t.flags & 256) {
                        a = ws(Error(r(423)), t),
                        t = Ws(e, t, i, n, a);
                        break a
                    } else if (i !== a) {
                        a = ws(Error(r(424)), t),
                        t = Ws(e, t, i, n, a);
                        break a
                    } else
                        for (Sa = ki(t.stateNode.containerInfo.firstChild),
                        xa = t,
                        K = !0,
                        Ca = null,
                        n = za(t, null, i, n),
                        t.child = n; n; )
                            n.flags = n.flags & -3 | 4096,
                            n = n.sibling;
                else {
                    if (ja(),
                    i === a) {
                        t = tc(e, t, n);
                        break a
                    }
                    Ps(e, t, i, n)
                }
                t = t.child
            }
            return t;
        case 5:
            return go(t),
            e === null && Da(t),
            i = t.type,
            a = t.pendingProps,
            o = e === null ? null : e.memoizedProps,
            s = a.children,
            Si(i, a) ? s = null : o !== null && Si(i, o) && (t.flags |= 32),
            zs(e, t),
            Ps(e, t, s, n),
            t.child;
        case 6:
            return e === null && Da(t),
            null;
        case 13:
            return qs(e, t, n);
        case 4:
            return mo(t, t.stateNode.containerInfo),
            i = t.pendingProps,
            e === null ? t.child = Ra(t, null, i, n) : Ps(e, t, i, n),
            t.child;
        case 11:
            return i = t.type,
            a = t.pendingProps,
            a = t.elementType === i ? a : _s(i, a),
            Fs(e, t, i, a, n);
        case 7:
            return Ps(e, t, t.pendingProps, n),
            t.child;
        case 8:
            return Ps(e, t, t.pendingProps.children, n),
            t.child;
        case 12:
            return Ps(e, t, t.pendingProps.children, n),
            t.child;
        case 10:
            a: {
                if (i = t.type._context,
                a = t.pendingProps,
                o = t.memoizedProps,
                s = a.value,
                G(Ba, i._currentValue),
                i._currentValue = s,
                o !== null)
                    if (Or(o.value, s)) {
                        if (o.children === a.children && !qi.current) {
                            t = tc(e, t, n);
                            break a
                        }
                    } else
                        for (o = t.child,
                        o !== null && (o.return = t); o !== null; ) {
                            var c = o.dependencies;
                            if (c !== null) {
                                s = o.child;
                                for (var l = c.firstContext; l !== null; ) {
                                    if (l.context === i) {
                                        if (o.tag === 1) {
                                            l = no(-1, n & -n),
                                            l.tag = 2;
                                            var u = o.updateQueue;
                                            if (u !== null) {
                                                u = u.shared;
                                                var d = u.pending;
                                                d === null ? l.next = l : (l.next = d.next,
                                                d.next = l),
                                                u.pending = l
                                            }
                                        }
                                        o.lanes |= n,
                                        l = o.alternate,
                                        l !== null && (l.lanes |= n),
                                        Ka(o.return, n, t),
                                        c.lanes |= n;
                                        break
                                    }
                                    l = l.next
                                }
                            } else if (o.tag === 10)
                                s = o.type === t.type ? null : o.child;
                            else if (o.tag === 18) {
                                if (s = o.return,
                                s === null)
                                    throw Error(r(341));
                                s.lanes |= n,
                                c = s.alternate,
                                c !== null && (c.lanes |= n),
                                Ka(s, n, t),
                                s = o.sibling
                            } else
                                s = o.child;
                            if (s !== null)
                                s.return = o;
                            else
                                for (s = o; s !== null; ) {
                                    if (s === t) {
                                        s = null;
                                        break
                                    }
                                    if (o = s.sibling,
                                    o !== null) {
                                        o.return = s.return,
                                        s = o;
                                        break
                                    }
                                    s = s.return
                                }
                            o = s
                        }
                Ps(e, t, a.children, n),
                t = t.child
            }
            return t;
        case 9:
            return a = t.type,
            i = t.pendingProps.children,
            qa(t, n),
            a = Ja(a),
            i = i(a),
            t.flags |= 1,
            Ps(e, t, i, n),
            t.child;
        case 14:
            return i = t.type,
            a = _s(i, t.pendingProps),
            a = _s(i.type, a),
            Is(e, t, i, a, n);
        case 15:
            return Ls(e, t, t.type, t.pendingProps, n);
        case 17:
            return i = t.type,
            a = t.pendingProps,
            a = t.elementType === i ? a : _s(i, a),
            ec(e, t),
            t.tag = 1,
            Xi(i) ? (e = !0,
            ea(t)) : e = !1,
            qa(t, n),
            xs(t, i, a),
            Cs(t, i, a, n),
            Hs(null, t, i, !0, e, n);
        case 19:
            return $s(e, t, n);
        case 22:
            return Rs(e, t, n)
        }
        throw Error(r(156, t.tag))
    };
    function Ul(e, t) {
        return pt(e, t)
    }
    function Wl(e, t, n, r) {
        this.tag = e,
        this.key = n,
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
        this.index = 0,
        this.ref = null,
        this.pendingProps = t,
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
        this.mode = r,
        this.subtreeFlags = this.flags = 0,
        this.deletions = null,
        this.childLanes = this.lanes = 0,
        this.alternate = null
    }
    function Gl(e, t, n, r) {
        return new Wl(e,t,n,r)
    }
    function Kl(e) {
        return e = e.prototype,
        !(!e || !e.isReactComponent)
    }
    function ql(e) {
        if (typeof e == `function`)
            return +!!Kl(e);
        if (e != null) {
            if (e = e.$$typeof,
            e === j)
                return 11;
            if (e === N)
                return 14
        }
        return 2
    }
    function Jl(e, t) {
        var n = e.alternate;
        return n === null ? (n = Gl(e.tag, t, e.key, e.mode),
        n.elementType = e.elementType,
        n.type = e.type,
        n.stateNode = e.stateNode,
        n.alternate = e,
        e.alternate = n) : (n.pendingProps = t,
        n.type = e.type,
        n.flags = 0,
        n.subtreeFlags = 0,
        n.deletions = null),
        n.flags = e.flags & 14680064,
        n.childLanes = e.childLanes,
        n.lanes = e.lanes,
        n.child = e.child,
        n.memoizedProps = e.memoizedProps,
        n.memoizedState = e.memoizedState,
        n.updateQueue = e.updateQueue,
        t = e.dependencies,
        n.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        },
        n.sibling = e.sibling,
        n.index = e.index,
        n.ref = e.ref,
        n
    }
    function Yl(e, t, n, i, a, o) {
        var s = 2;
        if (i = e,
        typeof e == `function`)
            Kl(e) && (s = 1);
        else if (typeof e == `string`)
            s = 5;
        else
            a: switch (e) {
            case E:
                return Xl(n.children, a, o, t);
            case D:
                s = 8,
                a |= 8;
                break;
            case O:
                return e = Gl(12, n, t, a | 2),
                e.elementType = O,
                e.lanes = o,
                e;
            case M:
                return e = Gl(13, n, t, a),
                e.elementType = M,
                e.lanes = o,
                e;
            case ee:
                return e = Gl(19, n, t, a),
                e.elementType = ee,
                e.lanes = o,
                e;
            case F:
                return Zl(n, a, o, t);
            default:
                if (typeof e == `object` && e)
                    switch (e.$$typeof) {
                    case k:
                        s = 10;
                        break a;
                    case A:
                        s = 9;
                        break a;
                    case j:
                        s = 11;
                        break a;
                    case N:
                        s = 14;
                        break a;
                    case P:
                        s = 16,
                        i = null;
                        break a
                    }
                throw Error(r(130, e == null ? e : typeof e, ``))
            }
        return t = Gl(s, n, t, a),
        t.elementType = e,
        t.type = i,
        t.lanes = o,
        t
    }
    function Xl(e, t, n, r) {
        return e = Gl(7, e, r, t),
        e.lanes = n,
        e
    }
    function Zl(e, t, n, r) {
        return e = Gl(22, e, r, t),
        e.elementType = F,
        e.lanes = n,
        e.stateNode = {
            isHidden: !1
        },
        e
    }
    function Ql(e, t, n) {
        return e = Gl(6, e, null, t),
        e.lanes = n,
        e
    }
    function $l(e, t, n) {
        return t = Gl(4, e.children === null ? [] : e.children, e.key, t),
        t.lanes = n,
        t.stateNode = {
            containerInfo: e.containerInfo,
            pendingChildren: null,
            implementation: e.implementation
        },
        t
    }
    function eu(e, t, n, r, i) {
        this.tag = t,
        this.containerInfo = e,
        this.finishedWork = this.pingCache = this.current = this.pendingChildren = null,
        this.timeoutHandle = -1,
        this.callbackNode = this.pendingContext = this.context = null,
        this.callbackPriority = 0,
        this.eventTimes = Rt(0),
        this.expirationTimes = Rt(-1),
        this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
        this.entanglements = Rt(0),
        this.identifierPrefix = r,
        this.onRecoverableError = i,
        this.mutableSourceEagerHydrationData = null
    }
    function tu(e, t, n, r, i, a, o, s, c) {
        return e = new eu(e,t,n,s,c),
        t === 1 ? (t = 1,
        !0 === a && (t |= 8)) : t = 0,
        a = Gl(3, null, null, t),
        e.current = a,
        a.stateNode = e,
        a.memoizedState = {
            element: r,
            isDehydrated: n,
            cache: null,
            transitions: null,
            pendingSuspenseBoundaries: null
        },
        eo(a),
        e
    }
    function nu(e, t, n) {
        var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: T,
            key: r == null ? null : `` + r,
            children: e,
            containerInfo: t,
            implementation: n
        }
    }
    function ru(e) {
        if (!e)
            return Gi;
        e = e._reactInternals;
        a: {
            if (st(e) !== e || e.tag !== 1)
                throw Error(r(170));
            var t = e;
            do {
                switch (t.tag) {
                case 3:
                    t = t.stateNode.context;
                    break a;
                case 1:
                    if (Xi(t.type)) {
                        t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                        break a
                    }
                }
                t = t.return
            } while (t !== null);
            throw Error(r(171))
        }
        if (e.tag === 1) {
            var n = e.type;
            if (Xi(n))
                return $i(e, n, t)
        }
        return t
    }
    function iu(e, t, n, r, i, a, o, s, c) {
        return e = tu(n, r, !0, e, i, a, o, s, c),
        e.context = ru(null),
        n = e.current,
        r = fl(),
        i = pl(n),
        a = no(r, i),
        a.callback = t ?? null,
        ro(n, a, i),
        e.current.lanes = i,
        zt(e, i, r),
        hl(e, r),
        e
    }
    function au(e, t, n, r) {
        var i = t.current
          , a = fl()
          , o = pl(i);
        return n = ru(n),
        t.context === null ? t.context = n : t.pendingContext = n,
        t = no(a, o),
        t.payload = {
            element: e
        },
        r = r === void 0 ? null : r,
        r !== null && (t.callback = r),
        e = ro(i, t, o),
        e !== null && (ml(e, i, o, a),
        io(e, i, o)),
        o
    }
    function ou(e) {
        if (e = e.current,
        !e.child)
            return null;
        switch (e.child.tag) {
        case 5:
            return e.child.stateNode;
        default:
            return e.child.stateNode
        }
    }
    function su(e, t) {
        if (e = e.memoizedState,
        e !== null && e.dehydrated !== null) {
            var n = e.retryLane;
            e.retryLane = n !== 0 && n < t ? n : t
        }
    }
    function cu(e, t) {
        su(e, t),
        (e = e.alternate) && su(e, t)
    }
    function lu() {
        return null
    }
    var uu = typeof reportError == `function` ? reportError : function(e) {}
    ;
    function du(e) {
        this._internalRoot = e
    }
    fu.prototype.render = du.prototype.render = function(e) {
        var t = this._internalRoot;
        if (t === null)
            throw Error(r(409));
        au(e, t, null, null)
    }
    ,
    fu.prototype.unmount = du.prototype.unmount = function() {
        var e = this._internalRoot;
        if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            Cl(function() {
                au(null, e, null, null)
            }),
            t[Pi] = null
        }
    }
    ;
    function fu(e) {
        this._internalRoot = e
    }
    fu.prototype.unstable_scheduleHydration = function(e) {
        if (e) {
            var t = Kt();
            e = {
                blockedOn: null,
                target: e,
                priority: t
            };
            for (var n = 0; n < en.length && t !== 0 && t < en[n].priority; n++)
                ;
            en.splice(n, 0, e),
            n === 0 && on(e)
        }
    }
    ;
    function pu(e) {
        return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
    }
    function mu(e) {
        return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== ` react-mount-point-unstable `))
    }
    function hu() {}
    function gu(e, t, n, r, i) {
        if (i) {
            if (typeof r == `function`) {
                var a = r;
                r = function() {
                    var e = ou(o);
                    a.call(e)
                }
            }
            var o = iu(t, r, e, 0, null, !1, !1, ``, hu);
            return e._reactRootContainer = o,
            e[Pi] = o.current,
            ci(e.nodeType === 8 ? e.parentNode : e),
            Cl(),
            o
        }
        for (; i = e.lastChild; )
            e.removeChild(i);
        if (typeof r == `function`) {
            var s = r;
            r = function() {
                var e = ou(c);
                s.call(e)
            }
        }
        var c = tu(e, 0, !1, null, null, !1, !1, ``, hu);
        return e._reactRootContainer = c,
        e[Pi] = c.current,
        ci(e.nodeType === 8 ? e.parentNode : e),
        Cl(function() {
            au(t, c, n, r)
        }),
        c
    }
    function _u(e, t, n, r, i) {
        var a = n._reactRootContainer;
        if (a) {
            var o = a;
            if (typeof i == `function`) {
                var s = i;
                i = function() {
                    var e = ou(o);
                    s.call(e)
                }
            }
            au(t, o, e, i)
        } else
            o = gu(n, t, e, i, r);
        return ou(o)
    }
    Ut = function(e) {
        switch (e.tag) {
        case 3:
            var t = e.stateNode;
            if (t.current.memoizedState.isDehydrated) {
                var n = Mt(t.pendingLanes);
                n !== 0 && (Vt(t, n | 1),
                hl(t, z()),
                !(Z & 6) && (el = z() + 500,
                sa()))
            }
            break;
        case 13:
            Cl(function() {
                var t = Qa(e, 1);
                t !== null && ml(t, e, 1, fl())
            }),
            cu(e, 1)
        }
    }
    ,
    Wt = function(e) {
        if (e.tag === 13) {
            var t = Qa(e, 134217728);
            t !== null && ml(t, e, 134217728, fl()),
            cu(e, 134217728)
        }
    }
    ,
    Gt = function(e) {
        if (e.tag === 13) {
            var t = pl(e)
              , n = Qa(e, t);
            n !== null && ml(n, e, t, fl()),
            cu(e, t)
        }
    }
    ,
    Kt = function() {
        return B
    }
    ,
    qt = function(e, t) {
        var n = B;
        try {
            return B = e,
            t()
        } finally {
            B = n
        }
    }
    ,
    Be = function(e, t, n) {
        switch (t) {
        case `input`:
            if (ve(e, n),
            t = n.name,
            n.type === `radio` && t != null) {
                for (n = e; n.parentNode; )
                    n = n.parentNode;
                for (n = n.querySelectorAll(`input[name=` + JSON.stringify(`` + t) + `][type="radio"]`),
                t = 0; t < n.length; t++) {
                    var i = n[t];
                    if (i !== e && i.form === e.form) {
                        var a = Vi(i);
                        if (!a)
                            throw Error(r(90));
                        pe(i),
                        ve(i, a)
                    }
                }
            }
            break;
        case `textarea`:
            we(e, n);
            break;
        case `select`:
            t = n.value,
            t != null && xe(e, !!n.multiple, t, !1)
        }
    }
    ,
    Ke = Sl,
    qe = Cl;
    var vu = {
        usingClientEntryPoint: !1,
        Events: [zi, Bi, Vi, We, Ge, Sl]
    }
      , yu = {
        findFiberByHostInstance: Ri,
        bundleType: 0,
        version: `18.3.1`,
        rendererPackageName: `react-dom`
    }
      , bu = {
        bundleType: yu.bundleType,
        version: yu.version,
        rendererPackageName: yu.rendererPackageName,
        rendererConfig: yu.rendererConfig,
        overrideHookState: null,
        overrideHookStateDeletePath: null,
        overrideHookStateRenamePath: null,
        overrideProps: null,
        overridePropsDeletePath: null,
        overridePropsRenamePath: null,
        setErrorHandler: null,
        setSuspenseHandler: null,
        scheduleUpdate: null,
        currentDispatcherRef: C.ReactCurrentDispatcher,
        findHostInstanceByFiber: function(e) {
            return e = dt(e),
            e === null ? null : e.stateNode
        },
        findFiberByHostInstance: yu.findFiberByHostInstance || lu,
        findHostInstancesForRefresh: null,
        scheduleRefresh: null,
        scheduleRoot: null,
        setRefreshHandler: null,
        getCurrentFiber: null,
        reconcilerVersion: `18.3.1-next-f1338f8080-20240426`
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
        var xu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!xu.isDisabled && xu.supportsFiber)
            try {
                Ct = xu.inject(bu),
                wt = xu
            } catch {}
    }
    e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = vu,
    e.createPortal = function(e, t) {
        var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!pu(t))
            throw Error(r(200));
        return nu(e, t, null, n)
    }
    ,
    e.createRoot = function(e, t) {
        if (!pu(e))
            throw Error(r(299));
        var n = !1
          , i = ``
          , a = uu;
        return t != null && (!0 === t.unstable_strictMode && (n = !0),
        t.identifierPrefix !== void 0 && (i = t.identifierPrefix),
        t.onRecoverableError !== void 0 && (a = t.onRecoverableError)),
        t = tu(e, 1, !1, null, null, n, !1, i, a),
        e[Pi] = t.current,
        ci(e.nodeType === 8 ? e.parentNode : e),
        new du(t)
    }
    ,
    e.findDOMNode = function(e) {
        if (e == null)
            return null;
        if (e.nodeType === 1)
            return e;
        var t = e._reactInternals;
        if (t === void 0)
            throw typeof e.render == `function` ? Error(r(188)) : (e = Object.keys(e).join(`,`),
            Error(r(268, e)));
        return e = dt(t),
        e = e === null ? null : e.stateNode,
        e
    }
    ,
    e.flushSync = function(e) {
        return Cl(e)
    }
    ,
    e.hydrate = function(e, t, n) {
        if (!mu(t))
            throw Error(r(200));
        return _u(null, e, t, !0, n)
    }
    ,
    e.hydrateRoot = function(e, t, n) {
        if (!pu(e))
            throw Error(r(405));
        var i = n != null && n.hydratedSources || null
          , a = !1
          , o = ``
          , s = uu;
        if (n != null && (!0 === n.unstable_strictMode && (a = !0),
        n.identifierPrefix !== void 0 && (o = n.identifierPrefix),
        n.onRecoverableError !== void 0 && (s = n.onRecoverableError)),
        t = iu(t, null, e, 1, n ?? null, a, !1, o, s),
        e[Pi] = t.current,
        ci(e),
        i)
            for (e = 0; e < i.length; e++)
                n = i[e],
                a = n._getVersion,
                a = a(n._source),
                t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, a] : t.mutableSourceEagerHydrationData.push(n, a);
        return new fu(t)
    }
    ,
    e.render = function(e, t, n) {
        if (!mu(t))
            throw Error(r(200));
        return _u(null, e, t, !1, n)
    }
    ,
    e.unmountComponentAtNode = function(e) {
        if (!mu(e))
            throw Error(r(40));
        return e._reactRootContainer ? (Cl(function() {
            _u(null, null, e, !1, function() {
                e._reactRootContainer = null,
                e[Pi] = null
            })
        }),
        !0) : !1
    }
    ,
    e.unstable_batchedUpdates = Sl,
    e.unstable_renderSubtreeIntoContainer = function(e, t, n, i) {
        if (!mu(n))
            throw Error(r(200));
        if (e == null || e._reactInternals === void 0)
            throw Error(r(38));
        return _u(e, t, n, !1, i)
    }
    ,
    e.version = `18.3.1-next-f1338f8080-20240426`
}
))
  , c = n(( (e, t) => {
    function n() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u` || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != `function`))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)
            } catch {}
    }
    n(),
    t.exports = s()
}
))
  , l = n((e => {
    var t = c();
    e.createRoot = t.createRoot,
    e.hydrateRoot = t.hydrateRoot
}
))
  , u = n((e => {
    var t = i()
      , n = Symbol.for(`react.element`)
      , r = Symbol.for(`react.fragment`)
      , a = Object.prototype.hasOwnProperty
      , o = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner
      , s = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };
    function c(e, t, r) {
        var i, c = {}, l = null, u = null;
        for (i in r !== void 0 && (l = `` + r),
        t.key !== void 0 && (l = `` + t.key),
        t.ref !== void 0 && (u = t.ref),
        t)
            a.call(t, i) && !s.hasOwnProperty(i) && (c[i] = t[i]);
        if (e && e.defaultProps)
            for (i in t = e.defaultProps,
            t)
                c[i] === void 0 && (c[i] = t[i]);
        return {
            $$typeof: n,
            type: e,
            key: l,
            ref: u,
            props: c,
            _owner: o.current
        }
    }
    e.Fragment = r,
    e.jsx = c,
    e.jsxs = c
}
))
  , d = n(( (e, t) => {
    t.exports = u()
}
))
  , f = e(i())
  , p = e(c());
function m() {
    return m = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    m.apply(this, arguments)
}
var h;
(function(e) {
    e.Pop = `POP`,
    e.Push = `PUSH`,
    e.Replace = `REPLACE`
}
)(h ||= {});
var g = `popstate`;
function _(e) {
    e === void 0 && (e = {});
    let {initialEntries: t=[`/`], initialIndex: n, v5Compat: r=!1} = e, i;
    i = t.map( (e, t) => u(e, typeof e == `string` ? null : e.state, t === 0 ? `default` : void 0));
    let a = c(n ?? i.length - 1)
      , o = h.Pop
      , s = null;
    function c(e) {
        return Math.min(Math.max(e, 0), i.length - 1)
    }
    function l() {
        return i[a]
    }
    function u(e, t, n) {
        t === void 0 && (t = null);
        let r = w(i ? l().pathname : `/`, e, t, n);
        return x(r.pathname.charAt(0) === `/`, `relative pathnames are not supported in memory history: ` + JSON.stringify(e)),
        r
    }
    function d(e) {
        return typeof e == `string` ? e : T(e)
    }
    return {
        get index() {
            return a
        },
        get action() {
            return o
        },
        get location() {
            return l()
        },
        createHref: d,
        createURL(e) {
            return new URL(d(e),`http://localhost`)
        },
        encodeLocation(e) {
            let t = typeof e == `string` ? E(e) : e;
            return {
                pathname: t.pathname || ``,
                search: t.search || ``,
                hash: t.hash || ``
            }
        },
        push(e, t) {
            o = h.Push;
            let n = u(e, t);
            a += 1,
            i.splice(a, i.length, n),
            r && s && s({
                action: o,
                location: n,
                delta: 1
            })
        },
        replace(e, t) {
            o = h.Replace;
            let n = u(e, t);
            i[a] = n,
            r && s && s({
                action: o,
                location: n,
                delta: 0
            })
        },
        go(e) {
            o = h.Pop;
            let t = c(a + e)
              , n = i[t];
            a = t,
            s && s({
                action: o,
                location: n,
                delta: e
            })
        },
        listen(e) {
            return s = e,
            () => {
                s = null
            }
        }
    }
}
function v(e) {
    e === void 0 && (e = {});
    function t(e, t) {
        let {pathname: n, search: r, hash: i} = e.location;
        return w(``, {
            pathname: n,
            search: r,
            hash: i
        }, t.state && t.state.usr || null, t.state && t.state.key || `default`)
    }
    function n(e, t) {
        return typeof t == `string` ? t : T(t)
    }
    return D(t, n, null, e)
}
function y(e) {
    e === void 0 && (e = {});
    function t(e, t) {
        let {pathname: n=`/`, search: r=``, hash: i=``} = E(e.location.hash.substr(1));
        return !n.startsWith(`/`) && !n.startsWith(`.`) && (n = `/` + n),
        w(``, {
            pathname: n,
            search: r,
            hash: i
        }, t.state && t.state.usr || null, t.state && t.state.key || `default`)
    }
    function n(e, t) {
        let n = e.document.querySelector(`base`)
          , r = ``;
        if (n && n.getAttribute(`href`)) {
            let t = e.location.href
              , n = t.indexOf(`#`);
            r = n === -1 ? t : t.slice(0, n)
        }
        return r + `#` + (typeof t == `string` ? t : T(t))
    }
    function r(e, t) {
        x(e.pathname.charAt(0) === `/`, `relative pathnames are not supported in hash history.push(` + JSON.stringify(t) + `)`)
    }
    return D(t, n, r, e)
}
function b(e, t) {
    if (e === !1 || e == null)
        throw Error(t)
}
function x(e, t) {
    if (!e)
        try {
            throw Error(t)
        } catch {}
}
function S() {
    return Math.random().toString(36).substr(2, 8)
}
function C(e, t) {
    return {
        usr: e.state,
        key: e.key,
        idx: t
    }
}
function w(e, t, n, r) {
    return n === void 0 && (n = null),
    m({
        pathname: typeof e == `string` ? e : e.pathname,
        search: ``,
        hash: ``
    }, typeof t == `string` ? E(t) : t, {
        state: n,
        key: t && t.key || r || S()
    })
}
function T(e) {
    let {pathname: t=`/`, search: n=``, hash: r=``} = e;
    return n && n !== `?` && (t += n.charAt(0) === `?` ? n : `?` + n),
    r && r !== `#` && (t += r.charAt(0) === `#` ? r : `#` + r),
    t
}
function E(e) {
    let t = {};
    if (e) {
        let n = e.indexOf(`#`);
        n >= 0 && (t.hash = e.substr(n),
        e = e.substr(0, n));
        let r = e.indexOf(`?`);
        r >= 0 && (t.search = e.substr(r),
        e = e.substr(0, r)),
        e && (t.pathname = e)
    }
    return t
}
function D(e, t, n, r) {
    r === void 0 && (r = {});
    let {window: i=document.defaultView, v5Compat: a=!1} = r
      , o = i.history
      , s = h.Pop
      , c = null
      , l = u();
    l ?? (l = 0,
    o.replaceState(m({}, o.state, {
        idx: l
    }), ``));
    function u() {
        return (o.state || {
            idx: null
        }).idx
    }
    function d() {
        s = h.Pop;
        let e = u()
          , t = e == null ? null : e - l;
        l = e,
        c && c({
            action: s,
            location: v.location,
            delta: t
        })
    }
    function f(e, t) {
        s = h.Push;
        let r = w(v.location, e, t);
        n && n(r, e),
        l = u() + 1;
        let d = C(r, l)
          , f = v.createHref(r);
        try {
            o.pushState(d, ``, f)
        } catch (e) {
            if (e instanceof DOMException && e.name === `DataCloneError`)
                throw e;
            i.location.assign(f)
        }
        a && c && c({
            action: s,
            location: v.location,
            delta: 1
        })
    }
    function p(e, t) {
        s = h.Replace;
        let r = w(v.location, e, t);
        n && n(r, e),
        l = u();
        let i = C(r, l)
          , d = v.createHref(r);
        o.replaceState(i, ``, d),
        a && c && c({
            action: s,
            location: v.location,
            delta: 0
        })
    }
    function _(e) {
        let t = i.location.origin === `null` ? i.location.href : i.location.origin
          , n = typeof e == `string` ? e : T(e);
        return n = n.replace(/ $/, `%20`),
        b(t, `No window.location.(origin|href) available to create URL for href: ` + n),
        new URL(n,t)
    }
    let v = {
        get action() {
            return s
        },
        get location() {
            return e(i, o)
        },
        listen(e) {
            if (c)
                throw Error(`A history only accepts one active listener`);
            return i.addEventListener(g, d),
            c = e,
            () => {
                i.removeEventListener(g, d),
                c = null
            }
        },
        createHref(e) {
            return t(i, e)
        },
        createURL: _,
        encodeLocation(e) {
            let t = _(e);
            return {
                pathname: t.pathname,
                search: t.search,
                hash: t.hash
            }
        },
        push: f,
        replace: p,
        go(e) {
            return o.go(e)
        }
    };
    return v
}
var O;
(function(e) {
    e.data = `data`,
    e.deferred = `deferred`,
    e.redirect = `redirect`,
    e.error = `error`
}
)(O ||= {});
var k = new Set([`lazy`, `caseSensitive`, `path`, `id`, `index`, `children`]);
function A(e) {
    return e.index === !0
}
function j(e, t, n, r) {
    return n === void 0 && (n = []),
    r === void 0 && (r = {}),
    e.map( (e, i) => {
        let a = [...n, String(i)]
          , o = typeof e.id == `string` ? e.id : a.join(`-`);
        if (b(e.index !== !0 || !e.children, `Cannot specify children on an index route`),
        b(!r[o], `Found a route id collision on id "` + o + `".  Route id's must be globally unique within Data Router usages`),
        A(e)) {
            let n = m({}, e, t(e), {
                id: o
            });
            return r[o] = n,
            n
        } else {
            let n = m({}, e, t(e), {
                id: o,
                children: void 0
            });
            return r[o] = n,
            e.children && (n.children = j(e.children, t, a, r)),
            n
        }
    }
    )
}
function M(e, t, n) {
    return n === void 0 && (n = `/`),
    ee(e, t, n, !1)
}
function ee(e, t, n, r) {
    let i = me((typeof t == `string` ? E(t) : t).pathname || `/`, n);
    if (i == null)
        return null;
    let a = P(e);
    te(a);
    let o = null;
    for (let e = 0; o == null && e < a.length; ++e) {
        let t = pe(i);
        o = le(a[e], t, r)
    }
    return o
}
function N(e, t) {
    let {route: n, pathname: r, params: i} = e;
    return {
        id: n.id,
        pathname: r,
        params: i,
        data: t[n.id],
        handle: n.handle
    }
}
function P(e, t, n, r) {
    t === void 0 && (t = []),
    n === void 0 && (n = []),
    r === void 0 && (r = ``);
    let i = (e, i, a) => {
        let o = {
            relativePath: a === void 0 ? e.path || `` : a,
            caseSensitive: e.caseSensitive === !0,
            childrenIndex: i,
            route: e
        };
        o.relativePath.startsWith(`/`) && (b(o.relativePath.startsWith(r), `Absolute route path "` + o.relativePath + `" nested under path ` + (`"` + r + `" is not valid. An absolute child route path `) + `must start with the combined path of all its parent routes.`),
        o.relativePath = o.relativePath.slice(r.length));
        let s = Se([r, o.relativePath])
          , c = n.concat(o);
        e.children && e.children.length > 0 && (b(e.index !== !0, `Index routes must not have child routes. Please remove ` + (`all child routes from route path "` + s + `".`)),
        P(e.children, t, c, s)),
        !(e.path == null && !e.index) && t.push({
            path: s,
            score: se(s, e.index),
            routesMeta: c
        })
    }
    ;
    return e.forEach( (e, t) => {
        var n;
        if (e.path === `` || !((n = e.path) != null && n.includes(`?`)))
            i(e, t);
        else
            for (let n of F(e.path))
                i(e, t, n)
    }
    ),
    t
}
function F(e) {
    let t = e.split(`/`);
    if (t.length === 0)
        return [];
    let[n,...r] = t
      , i = n.endsWith(`?`)
      , a = n.replace(/\?$/, ``);
    if (r.length === 0)
        return i ? [a, ``] : [a];
    let o = F(r.join(`/`))
      , s = [];
    return s.push(...o.map(e => e === `` ? a : [a, e].join(`/`))),
    i && s.push(...o),
    s.map(t => e.startsWith(`/`) && t === `` ? `/` : t)
}
function te(e) {
    e.sort( (e, t) => e.score === t.score ? ce(e.routesMeta.map(e => e.childrenIndex), t.routesMeta.map(e => e.childrenIndex)) : t.score - e.score)
}
var ne = /^:[\w-]+$/
  , I = 3
  , re = 2
  , ie = 1
  , ae = 10
  , oe = -2
  , L = e => e === `*`;
function se(e, t) {
    let n = e.split(`/`)
      , r = n.length;
    return n.some(L) && (r += oe),
    t && (r += re),
    n.filter(e => !L(e)).reduce( (e, t) => e + (ne.test(t) ? I : t === `` ? ie : ae), r)
}
function ce(e, t) {
    return e.length === t.length && e.slice(0, -1).every( (e, n) => e === t[n]) ? e[e.length - 1] - t[t.length - 1] : 0
}
function le(e, t, n) {
    n === void 0 && (n = !1);
    let {routesMeta: r} = e
      , i = {}
      , a = `/`
      , o = [];
    for (let e = 0; e < r.length; ++e) {
        let s = r[e]
          , c = e === r.length - 1
          , l = a === `/` ? t : t.slice(a.length) || `/`
          , u = de({
            path: s.relativePath,
            caseSensitive: s.caseSensitive,
            end: c
        }, l)
          , d = s.route;
        if (!u && c && n && !r[r.length - 1].route.index && (u = de({
            path: s.relativePath,
            caseSensitive: s.caseSensitive,
            end: !1
        }, l)),
        !u)
            return null;
        Object.assign(i, u.params),
        o.push({
            params: i,
            pathname: Se([a, u.pathname]),
            pathnameBase: Ce(Se([a, u.pathnameBase])),
            route: d
        }),
        u.pathnameBase !== `/` && (a = Se([a, u.pathnameBase]))
    }
    return o
}
function ue(e, t) {
    t === void 0 && (t = {});
    let n = e;
    n.endsWith(`*`) && n !== `*` && !n.endsWith(`/*`) && (x(!1, `Route path "` + n + `" will be treated as if it were ` + (`"` + n.replace(/\*$/, `/*`) + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + (`please change the route path to "` + n.replace(/\*$/, `/*`) + `".`)),
    n = n.replace(/\*$/, `/*`));
    let r = n.startsWith(`/`) ? `/` : ``
      , i = e => e == null ? `` : typeof e == `string` ? e : String(e);
    return r + n.split(/\/+/).map( (e, n, r) => {
        if (n === r.length - 1 && e === `*`)
            return i(t[`*`]);
        let a = e.match(/^:([\w-]+)(\??)$/);
        if (a) {
            let[,e,n] = a
              , r = t[e];
            return b(n === `?` || r != null, `Missing ":` + e + `" param`),
            i(r)
        }
        return e.replace(/\?$/g, ``)
    }
    ).filter(e => !!e).join(`/`)
}
function de(e, t) {
    typeof e == `string` && (e = {
        path: e,
        caseSensitive: !1,
        end: !0
    });
    let[n,r] = fe(e.path, e.caseSensitive, e.end)
      , i = t.match(n);
    if (!i)
        return null;
    let a = i[0]
      , o = a.replace(/(.)\/+$/, `$1`)
      , s = i.slice(1);
    return {
        params: r.reduce( (e, t, n) => {
            let {paramName: r, isOptional: i} = t;
            if (r === `*`) {
                let e = s[n] || ``;
                o = a.slice(0, a.length - e.length).replace(/(.)\/+$/, `$1`)
            }
            let c = s[n];
            return i && !c ? e[r] = void 0 : e[r] = (c || ``).replace(/%2F/g, `/`),
            e
        }
        , {}),
        pathname: a,
        pathnameBase: o,
        pattern: e
    }
}
function fe(e, t, n) {
    t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    x(e === `*` || !e.endsWith(`*`) || e.endsWith(`/*`), `Route path "` + e + `" will be treated as if it were ` + (`"` + e.replace(/\*$/, `/*`) + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + (`please change the route path to "` + e.replace(/\*$/, `/*`) + `".`));
    let r = []
      , i = `^` + e.replace(/\/*\*?$/, ``).replace(/^\/*/, `/`).replace(/[\\.*+^${}|()[\]]/g, `\\$&`).replace(/\/:([\w-]+)(\?)?/g, (e, t, n) => (r.push({
        paramName: t,
        isOptional: n != null
    }),
    n ? `/?([^\\/]+)?` : `/([^\\/]+)`));
    return e.endsWith(`*`) ? (r.push({
        paramName: `*`
    }),
    i += e === `*` || e === `/*` ? `(.*)$` : `(?:\\/(.+)|\\/*)$`) : n ? i += `\\/*$` : e !== `` && e !== `/` && (i += `(?:(?=\\/|$))`),
    [new RegExp(i,t ? void 0 : `i`), r]
}
function pe(e) {
    try {
        return e.split(`/`).map(e => decodeURIComponent(e).replace(/\//g, `%2F`)).join(`/`)
    } catch (t) {
        return x(!1, `The URL path "` + e + `" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ` + (`encoding (` + t + `).`)),
        e
    }
}
function me(e, t) {
    if (t === `/`)
        return e;
    if (!e.toLowerCase().startsWith(t.toLowerCase()))
        return null;
    let n = t.endsWith(`/`) ? t.length - 1 : t.length
      , r = e.charAt(n);
    return r && r !== `/` ? null : e.slice(n) || `/`
}
var he = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
  , ge = e => he.test(e);
function _e(e, t) {
    t === void 0 && (t = `/`);
    let {pathname: n, search: r=``, hash: i=``} = typeof e == `string` ? E(e) : e, a;
    if (n)
        if (ge(n))
            a = n;
        else {
            if (n.includes(`//`)) {
                let e = n;
                n = n.replace(/\/\/+/g, `/`),
                x(!1, `Pathnames cannot have embedded double slashes - normalizing ` + (e + ` -> ` + n))
            }
            a = n.startsWith(`/`) ? ve(n.substring(1), `/`) : ve(n, t)
        }
    else
        a = t;
    return {
        pathname: a,
        search: we(r),
        hash: Te(i)
    }
}
function ve(e, t) {
    let n = t.replace(/\/+$/, ``).split(`/`);
    return e.split(`/`).forEach(e => {
        e === `..` ? n.length > 1 && n.pop() : e !== `.` && n.push(e)
    }
    ),
    n.length > 1 ? n.join(`/`) : `/`
}
function ye(e, t, n, r) {
    return `Cannot include a '` + e + `' character in a manually specified ` + ("`to." + t + "` field [" + JSON.stringify(r) + `].  Please separate it out to the `) + ("`to." + n + "` field. Alternatively you may provide the full path as ") + `a string in <Link to="..."> and the router will parse it for you.`
}
function be(e) {
    return e.filter( (e, t) => t === 0 || e.route.path && e.route.path.length > 0)
}
function R(e, t) {
    let n = be(e);
    return t ? n.map( (e, t) => t === n.length - 1 ? e.pathname : e.pathnameBase) : n.map(e => e.pathnameBase)
}
function xe(e, t, n, r) {
    r === void 0 && (r = !1);
    let i;
    typeof e == `string` ? i = E(e) : (i = m({}, e),
    b(!i.pathname || !i.pathname.includes(`?`), ye(`?`, `pathname`, `search`, i)),
    b(!i.pathname || !i.pathname.includes(`#`), ye(`#`, `pathname`, `hash`, i)),
    b(!i.search || !i.search.includes(`#`), ye(`#`, `search`, `hash`, i)));
    let a = e === `` || i.pathname === ``, o = a ? `/` : i.pathname, s;
    if (o == null)
        s = n;
    else {
        let e = t.length - 1;
        if (!r && o.startsWith(`..`)) {
            let t = o.split(`/`);
            for (; t[0] === `..`; )
                t.shift(),
                --e;
            i.pathname = t.join(`/`)
        }
        s = e >= 0 ? t[e] : `/`
    }
    let c = _e(i, s)
      , l = o && o !== `/` && o.endsWith(`/`)
      , u = (a || o === `.`) && n.endsWith(`/`);
    return !c.pathname.endsWith(`/`) && (l || u) && (c.pathname += `/`),
    c
}
var Se = e => e.join(`/`).replace(/\/\/+/g, `/`)
  , Ce = e => e.replace(/\/+$/, ``).replace(/^\/*/, `/`)
  , we = e => !e || e === `?` ? `` : e.startsWith(`?`) ? e : `?` + e
  , Te = e => !e || e === `#` ? `` : e.startsWith(`#`) ? e : `#` + e
  , Ee = function(e, t) {
    t === void 0 && (t = {});
    let n = typeof t == `number` ? {
        status: t
    } : t
      , r = new Headers(n.headers);
    return r.has(`Content-Type`) || r.set(`Content-Type`, `application/json; charset=utf-8`),
    new Response(JSON.stringify(e),m({}, n, {
        headers: r
    }))
}
  , De = class extends Error {
}
  , Oe = class {
    constructor(e, t) {
        this.pendingKeysSet = new Set,
        this.subscribers = new Set,
        this.deferredKeys = [],
        b(e && typeof e == `object` && !Array.isArray(e), `defer() only accepts plain objects`);
        let n;
        this.abortPromise = new Promise( (e, t) => n = t),
        this.controller = new AbortController;
        let r = () => n(new De(`Deferred data aborted`));
        this.unlistenAbortSignal = () => this.controller.signal.removeEventListener(`abort`, r),
        this.controller.signal.addEventListener(`abort`, r),
        this.data = Object.entries(e).reduce( (e, t) => {
            let[n,r] = t;
            return Object.assign(e, {
                [n]: this.trackPromise(n, r)
            })
        }
        , {}),
        this.done && this.unlistenAbortSignal(),
        this.init = t
    }
    trackPromise(e, t) {
        if (!(t instanceof Promise))
            return t;
        this.deferredKeys.push(e),
        this.pendingKeysSet.add(e);
        let n = Promise.race([t, this.abortPromise]).then(t => this.onSettle(n, e, void 0, t), t => this.onSettle(n, e, t));
        return n.catch( () => {}
        ),
        Object.defineProperty(n, "_tracked", {
            get: () => !0
        }),
        n
    }
    onSettle(e, t, n, r) {
        if (this.controller.signal.aborted && n instanceof De)
            return this.unlistenAbortSignal(),
            Object.defineProperty(e, "_error", {
                get: () => n
            }),
            Promise.reject(n);
        if (this.pendingKeysSet.delete(t),
        this.done && this.unlistenAbortSignal(),
        n === void 0 && r === void 0) {
            let n = Error(`Deferred data for key "` + t + '" resolved/rejected with `undefined`, you must resolve/reject with a value or `null`.');
            return Object.defineProperty(e, "_error", {
                get: () => n
            }),
            this.emit(!1, t),
            Promise.reject(n)
        }
        return r === void 0 ? (Object.defineProperty(e, "_error", {
            get: () => n
        }),
        this.emit(!1, t),
        Promise.reject(n)) : (Object.defineProperty(e, "_data", {
            get: () => r
        }),
        this.emit(!1, t),
        r)
    }
    emit(e, t) {
        this.subscribers.forEach(n => n(e, t))
    }
    subscribe(e) {
        return this.subscribers.add(e),
        () => this.subscribers.delete(e)
    }
    cancel() {
        this.controller.abort(),
        this.pendingKeysSet.forEach( (e, t) => this.pendingKeysSet.delete(t)),
        this.emit(!0)
    }
    async resolveData(e) {
        let t = !1;
        if (!this.done) {
            let n = () => this.cancel();
            e.addEventListener(`abort`, n),
            t = await new Promise(t => {
                this.subscribe(r => {
                    e.removeEventListener(`abort`, n),
                    (r || this.done) && t(r)
                }
                )
            }
            )
        }
        return t
    }
    get done() {
        return this.pendingKeysSet.size === 0
    }
    get unwrappedData() {
        return b(this.data !== null && this.done, `Can only unwrap data on initialized and settled deferreds`),
        Object.entries(this.data).reduce( (e, t) => {
            let[n,r] = t;
            return Object.assign(e, {
                [n]: Ae(r)
            })
        }
        , {})
    }
    get pendingKeys() {
        return Array.from(this.pendingKeysSet)
    }
}
;
function ke(e) {
    return e instanceof Promise && e._tracked === !0
}
function Ae(e) {
    if (!ke(e))
        return e;
    if (e._error)
        throw e._error;
    return e._data
}
var je = function(e, t) {
    return t === void 0 && (t = {}),
    new Oe(e,typeof t == `number` ? {
        status: t
    } : t)
}
  , Me = function(e, t) {
    t === void 0 && (t = 302);
    let n = t;
    typeof n == `number` ? n = {
        status: n
    } : n.status === void 0 && (n.status = 302);
    let r = new Headers(n.headers);
    return r.set(`Location`, e),
    new Response(null,m({}, n, {
        headers: r
    }))
}
  , Ne = (e, t) => {
    let n = Me(e, t);
    return n.headers.set(`X-Remix-Reload-Document`, `true`),
    n
}
  , Pe = (e, t) => {
    let n = Me(e, t);
    return n.headers.set(`X-Remix-Replace`, `true`),
    n
}
  , Fe = class {
    constructor(e, t, n, r) {
        r === void 0 && (r = !1),
        this.status = e,
        this.statusText = t || ``,
        this.internal = r,
        n instanceof Error ? (this.data = n.toString(),
        this.error = n) : this.data = n
    }
}
;
function Ie(e) {
    return e != null && typeof e.status == `number` && typeof e.statusText == `string` && typeof e.internal == `boolean` && `data`in e
}
var Le = [`post`, `put`, `patch`, `delete`]
  , Re = new Set(Le)
  , ze = [`get`, ...Le]
  , Be = new Set(ze)
  , Ve = new Set([301, 302, 303, 307, 308])
  , He = new Set([307, 308])
  , Ue = {
    state: `idle`,
    location: void 0,
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0
}
  , We = {
    state: `idle`,
    data: void 0,
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0
}
  , Ge = {
    state: `unblocked`,
    proceed: void 0,
    reset: void 0,
    location: void 0
}
  , Ke = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
  , qe = e => ({
    hasErrorBoundary: !!e.hasErrorBoundary
})
  , Je = `remix-router-transitions`;
function Ye(e) {
    let t = e.window ? e.window : typeof window < `u` ? window : void 0
      , n = t !== void 0 && t.document !== void 0 && t.document.createElement !== void 0
      , r = !n;
    b(e.routes.length > 0, `You must provide a non-empty routes array to createRouter`);
    let i;
    if (e.mapRouteProperties)
        i = e.mapRouteProperties;
    else if (e.detectErrorBoundary) {
        let t = e.detectErrorBoundary;
        i = e => ({
            hasErrorBoundary: t(e)
        })
    } else
        i = qe;
    let a = {}, o = j(e.routes, i, void 0, a), s, c = e.basename || `/`, l = e.dataStrategy || ct, u = e.patchRoutesOnNavigation, d = m({
        v7_fetcherPersist: !1,
        v7_normalizeFormMethod: !1,
        v7_partialHydration: !1,
        v7_prependBasename: !1,
        v7_relativeSplatPath: !1,
        v7_skipActionErrorRevalidation: !1
    }, e.future), f = null, p = new Set, g = null, _ = null, v = null, y = e.hydrationData != null, S = M(o, e.history.location, c), C = !1, T = null;
    if (S == null && !u) {
        let t = St(404, {
            pathname: e.history.location.pathname
        })
          , {matches: n, route: r} = xt(o);
        S = n,
        T = {
            [r.id]: t
        }
    }
    S && !e.hydrationData && At(S, o, e.history.location.pathname).active && (S = null);
    let E;
    if (!S) {
        if (E = !1,
        S = [],
        d.v7_partialHydration) {
            let t = At(null, o, e.history.location.pathname);
            t.active && t.matches && (C = !0,
            S = t.matches)
        }
    } else if (S.some(e => e.route.lazy))
        E = !1;
    else if (!S.some(e => e.route.loader))
        E = !0;
    else if (d.v7_partialHydration) {
        let t = e.hydrationData ? e.hydrationData.loaderData : null
          , n = e.hydrationData ? e.hydrationData.errors : null;
        if (n) {
            let e = S.findIndex(e => n[e.route.id] !== void 0);
            E = S.slice(0, e + 1).every(e => !tt(e.route, t, n))
        } else
            E = S.every(e => !tt(e.route, t, n))
    } else
        E = e.hydrationData != null;
    let D, k = {
        historyAction: e.history.action,
        location: e.history.location,
        matches: S,
        initialized: E,
        navigation: Ue,
        restoreScrollPosition: e.hydrationData == null ? null : !1,
        preventScrollReset: !1,
        revalidation: `idle`,
        loaderData: e.hydrationData && e.hydrationData.loaderData || {},
        actionData: e.hydrationData && e.hydrationData.actionData || null,
        errors: e.hydrationData && e.hydrationData.errors || T,
        fetchers: new Map,
        blockers: new Map
    }, A = h.Pop, P = !1, F, te = !1, ne = new Map, I = null, re = !1, ie = !1, ae = [], oe = new Set, L = new Map, se = 0, ce = -1, le = new Map, ue = new Set, de = new Map, fe = new Map, pe = new Set, he = new Map, ge = new Map, _e;
    function ve() {
        if (f = e.history.listen(t => {
            let {action: n, location: r, delta: i} = t;
            if (_e) {
                _e(),
                _e = void 0;
                return
            }
            x(ge.size === 0 || i != null, "You are trying to use a blocker on a POP navigation to a location that was not created by @remix-run/router. This will fail silently in production. This can happen if you are navigating outside the router via `window.history.pushState`/`window.location.hash` instead of using router navigation APIs.  This can also happen if you are using createHashRouter and the user manually changes the URL.");
            let a = ot({
                currentLocation: k.location,
                nextLocation: r,
                historyAction: n
            });
            if (a && i != null) {
                let t = new Promise(e => {
                    _e = e
                }
                );
                e.history.go(i * -1),
                it(a, {
                    state: `blocked`,
                    location: r,
                    proceed() {
                        it(a, {
                            state: `proceeding`,
                            proceed: void 0,
                            reset: void 0,
                            location: r
                        }),
                        t.then( () => e.history.go(i))
                    },
                    reset() {
                        let e = new Map(k.blockers);
                        e.set(a, Ge),
                        R({
                            blockers: e
                        })
                    }
                });
                return
            }
            return we(n, r)
        }
        ),
        n) {
            Gt(t, ne);
            let e = () => Kt(t, ne);
            t.addEventListener(`pagehide`, e),
            I = () => t.removeEventListener(`pagehide`, e)
        }
        return k.initialized || we(h.Pop, k.location, {
            initialHydration: !0
        }),
        D
    }
    function ye() {
        f && f(),
        I && I(),
        p.clear(),
        F && F.abort(),
        k.fetchers.forEach( (e, t) => Be(t)),
        k.blockers.forEach( (e, t) => rt(t))
    }
    function be(e) {
        return p.add(e),
        () => p.delete(e)
    }
    function R(e, t) {
        t === void 0 && (t = {}),
        k = m({}, k, e);
        let n = []
          , r = [];
        d.v7_fetcherPersist && k.fetchers.forEach( (e, t) => {
            e.state === `idle` && (pe.has(t) ? r.push(t) : n.push(t))
        }
        ),
        pe.forEach(e => {
            !k.fetchers.has(e) && !L.has(e) && r.push(e)
        }
        ),
        [...p].forEach(e => e(k, {
            deletedFetchers: r,
            viewTransitionOpts: t.viewTransitionOpts,
            flushSync: t.flushSync === !0
        })),
        d.v7_fetcherPersist ? (n.forEach(e => k.fetchers.delete(e)),
        r.forEach(e => Be(e))) : r.forEach(e => pe.delete(e))
    }
    function xe(t, n, r) {
        let {flushSync: i} = r === void 0 ? {} : r, a = k.actionData != null && k.navigation.formMethod != null && Pt(k.navigation.formMethod) && k.navigation.state === `loading` && t.state?._isRedirect !== !0, c;
        c = n.actionData ? Object.keys(n.actionData).length > 0 ? n.actionData : null : a ? k.actionData : null;
        let l = n.loaderData ? vt(k.loaderData, n.loaderData, n.matches || [], n.errors) : k.loaderData
          , u = k.blockers;
        u.size > 0 && (u = new Map(u),
        u.forEach( (e, t) => u.set(t, Ge)));
        let d = P === !0 || k.navigation.formMethod != null && Pt(k.navigation.formMethod) && t.state?._isRedirect !== !0;
        s &&= (o = s,
        void 0),
        re || A === h.Pop || (A === h.Push ? e.history.push(t, t.state) : A === h.Replace && e.history.replace(t, t.state));
        let f;
        if (A === h.Pop) {
            let e = ne.get(k.location.pathname);
            e && e.has(t.pathname) ? f = {
                currentLocation: k.location,
                nextLocation: t
            } : ne.has(t.pathname) && (f = {
                currentLocation: t,
                nextLocation: k.location
            })
        } else if (te) {
            let e = ne.get(k.location.pathname);
            e ? e.add(t.pathname) : (e = new Set([t.pathname]),
            ne.set(k.location.pathname, e)),
            f = {
                currentLocation: k.location,
                nextLocation: t
            }
        }
        R(m({}, n, {
            actionData: c,
            loaderData: l,
            historyAction: A,
            location: t,
            initialized: !0,
            navigation: Ue,
            revalidation: `idle`,
            restoreScrollPosition: wt(t, n.matches || k.matches),
            preventScrollReset: d,
            blockers: u
        }), {
            viewTransitionOpts: f,
            flushSync: i === !0
        }),
        A = h.Pop,
        P = !1,
        te = !1,
        re = !1,
        ie = !1,
        ae = []
    }
    async function Se(t, n) {
        if (typeof t == `number`) {
            e.history.go(t);
            return
        }
        let r = Ze(k.location, k.matches, c, d.v7_prependBasename, t, d.v7_relativeSplatPath, n?.fromRouteId, n?.relative)
          , {path: i, submission: a, error: o} = Qe(d.v7_normalizeFormMethod, !1, r, n)
          , s = k.location
          , l = w(k.location, i, n && n.state);
        l = m({}, l, e.history.encodeLocation(l));
        let u = n && n.replace != null ? n.replace : void 0
          , f = h.Push;
        u === !0 ? f = h.Replace : u === !1 || a != null && Pt(a.formMethod) && a.formAction === k.location.pathname + k.location.search && (f = h.Replace);
        let p = n && `preventScrollReset`in n ? n.preventScrollReset === !0 : void 0
          , g = (n && n.flushSync) === !0
          , _ = ot({
            currentLocation: s,
            nextLocation: l,
            historyAction: f
        });
        if (_) {
            it(_, {
                state: `blocked`,
                location: l,
                proceed() {
                    it(_, {
                        state: `proceeding`,
                        proceed: void 0,
                        reset: void 0,
                        location: l
                    }),
                    Se(t, n)
                },
                reset() {
                    let e = new Map(k.blockers);
                    e.set(_, Ge),
                    R({
                        blockers: e
                    })
                }
            });
            return
        }
        return await we(f, l, {
            submission: a,
            pendingError: o,
            preventScrollReset: p,
            replace: n && n.replace,
            enableViewTransition: n && n.viewTransition,
            flushSync: g
        })
    }
    function Ce() {
        if (Fe(),
        R({
            revalidation: `loading`
        }),
        k.navigation.state !== `submitting`) {
            if (k.navigation.state === `idle`) {
                we(k.historyAction, k.location, {
                    startUninterruptedRevalidation: !0
                });
                return
            }
            we(A || k.historyAction, k.navigation.location, {
                overrideNavigation: k.navigation,
                enableViewTransition: te === !0
            })
        }
    }
    async function we(t, n, r) {
        F && F.abort(),
        F = null,
        A = t,
        re = (r && r.startUninterruptedRevalidation) === !0,
        z(k.location, k.matches),
        P = (r && r.preventScrollReset) === !0,
        te = (r && r.enableViewTransition) === !0;
        let i = s || o
          , a = r && r.overrideNavigation
          , l = r != null && r.initialHydration && k.matches && k.matches.length > 0 && !C ? k.matches : M(i, n, c)
          , u = (r && r.flushSync) === !0;
        if (l && k.initialized && !ie && Tt(k.location, n) && !(r && r.submission && Pt(r.submission.formMethod))) {
            xe(n, {
                matches: l
            }, {
                flushSync: u
            });
            return
        }
        let d = At(l, i, n.pathname);
        if (d.active && d.matches && (l = d.matches),
        !l) {
            let {error: e, notFoundMatches: t, route: r} = st(n.pathname);
            xe(n, {
                matches: t,
                loaderData: {},
                errors: {
                    [r.id]: e
                }
            }, {
                flushSync: u
            });
            return
        }
        F = new AbortController;
        let f = mt(e.history, n, F.signal, r && r.submission), p;
        if (r && r.pendingError)
            p = [bt(l).route.id, {
                type: O.error,
                error: r.pendingError
            }];
        else if (r && r.submission && Pt(r.submission.formMethod)) {
            let t = await Te(f, n, r.submission, l, d.active, {
                replace: r.replace,
                flushSync: u
            });
            if (t.shortCircuited)
                return;
            if (t.pendingActionResult) {
                let[e,r] = t.pendingActionResult;
                if (Ot(r) && Ie(r.error) && r.error.status === 404) {
                    F = null,
                    xe(n, {
                        matches: t.matches,
                        loaderData: {},
                        errors: {
                            [e]: r.error
                        }
                    });
                    return
                }
            }
            l = t.matches || l,
            p = t.pendingActionResult,
            a = Vt(n, r.submission),
            u = !1,
            d.active = !1,
            f = mt(e.history, f.url, f.signal)
        }
        let {shortCircuited: h, matches: g, loaderData: _, errors: v} = await Ee(f, n, l, d.active, a, r && r.submission, r && r.fetcherSubmission, r && r.replace, r && r.initialHydration === !0, u, p);
        h || (F = null,
        xe(n, m({
            matches: g || l
        }, yt(p), {
            loaderData: _,
            errors: v
        })))
    }
    async function Te(t, n, r, i, a, o) {
        if (o === void 0 && (o = {}),
        Fe(),
        R({
            navigation: B(n, r)
        }, {
            flushSync: o.flushSync === !0
        }),
        a) {
            let e = await jt(i, n.pathname, t.signal);
            if (e.type === `aborted`)
                return {
                    shortCircuited: !0
                };
            if (e.type === `error`) {
                let t = bt(e.partialMatches).route.id;
                return {
                    matches: e.partialMatches,
                    pendingActionResult: [t, {
                        type: O.error,
                        error: e.error
                    }]
                }
            } else if (e.matches)
                i = e.matches;
            else {
                let {notFoundMatches: e, error: t, route: r} = st(n.pathname);
                return {
                    matches: e,
                    pendingActionResult: [r.id, {
                        type: O.error,
                        error: t
                    }]
                }
            }
        }
        let s, l = zt(i, n);
        if (!l.route.action && !l.route.lazy)
            s = {
                type: O.error,
                error: St(405, {
                    method: t.method,
                    pathname: n.pathname,
                    routeId: l.route.id
                })
            };
        else if (s = (await Ne(`action`, k, t, [l], i, null))[l.route.id],
        t.signal.aborted)
            return {
                shortCircuited: !0
            };
        if (kt(s)) {
            let n;
            return n = o && o.replace != null ? o.replace : pt(s.response.headers.get(`Location`), new URL(t.url), c, e.history) === k.location.pathname + k.location.search,
            await Me(t, s, !0, {
                submission: r,
                replace: n
            }),
            {
                shortCircuited: !0
            }
        }
        if (Dt(s))
            throw St(400, {
                type: `defer-action`
            });
        if (Ot(s)) {
            let e = bt(i, l.route.id);
            return (o && o.replace) !== !0 && (A = h.Push),
            {
                matches: i,
                pendingActionResult: [e.route.id, s]
            }
        }
        return {
            matches: i,
            pendingActionResult: [l.route.id, s]
        }
    }
    async function Ee(t, n, r, i, a, l, u, f, p, h, g) {
        let _ = a || Vt(n, l)
          , v = l || u || Bt(_)
          , y = !re && (!d.v7_partialHydration || !p);
        if (i) {
            if (y) {
                let e = De(g);
                R(m({
                    navigation: _
                }, e === void 0 ? {} : {
                    actionData: e
                }), {
                    flushSync: h
                })
            }
            let e = await jt(r, n.pathname, t.signal);
            if (e.type === `aborted`)
                return {
                    shortCircuited: !0
                };
            if (e.type === `error`) {
                let t = bt(e.partialMatches).route.id;
                return {
                    matches: e.partialMatches,
                    loaderData: {},
                    errors: {
                        [t]: e.error
                    }
                }
            } else if (e.matches)
                r = e.matches;
            else {
                let {error: e, notFoundMatches: t, route: r} = st(n.pathname);
                return {
                    matches: t,
                    loaderData: {},
                    errors: {
                        [r.id]: e
                    }
                }
            }
        }
        let b = s || o
          , [x,S] = et(e.history, k, r, v, n, d.v7_partialHydration && p === !0, d.v7_skipActionErrorRevalidation, ie, ae, oe, pe, de, ue, b, c, g);
        if (ut(e => !(r && r.some(t => t.route.id === e)) || x && x.some(t => t.route.id === e)),
        ce = ++se,
        x.length === 0 && S.length === 0) {
            let e = Xe();
            return xe(n, m({
                matches: r,
                loaderData: {},
                errors: g && Ot(g[1]) ? {
                    [g[0]]: g[1].error
                } : null
            }, yt(g), e ? {
                fetchers: new Map(k.fetchers)
            } : {}), {
                flushSync: h
            }),
            {
                shortCircuited: !0
            }
        }
        if (y) {
            let e = {};
            if (!i) {
                e.navigation = _;
                let t = De(g);
                t !== void 0 && (e.actionData = t)
            }
            S.length > 0 && (e.fetchers = Oe(S)),
            R(e, {
                flushSync: h
            })
        }
        S.forEach(e => {
            Je(e.key),
            e.controller && L.set(e.key, e.controller)
        }
        );
        let C = () => S.forEach(e => Je(e.key));
        F && F.signal.addEventListener(`abort`, C);
        let {loaderResults: w, fetcherResults: T} = await Pe(k, r, x, S, t);
        if (t.signal.aborted)
            return {
                shortCircuited: !0
            };
        F && F.signal.removeEventListener(`abort`, C),
        S.forEach(e => L.delete(e.key));
        let E = Ct(w);
        if (E)
            return await Me(t, E.result, !0, {
                replace: f
            }),
            {
                shortCircuited: !0
            };
        if (E = Ct(T),
        E)
            return ue.add(E.key),
            await Me(t, E.result, !0, {
                replace: f
            }),
            {
                shortCircuited: !0
            };
        let {loaderData: D, errors: O} = _t(k, r, w, g, S, T, he);
        he.forEach( (e, t) => {
            e.subscribe(n => {
                (n || e.done) && he.delete(t)
            }
            )
        }
        ),
        d.v7_partialHydration && p && k.errors && (O = m({}, k.errors, O));
        let A = Xe()
          , j = $e(ce)
          , M = A || j || S.length > 0;
        return m({
            matches: r,
            loaderData: D,
            errors: O
        }, M ? {
            fetchers: new Map(k.fetchers)
        } : {})
    }
    function De(e) {
        if (e && !Ot(e[1]))
            return {
                [e[0]]: e[1].data
            };
        if (k.actionData)
            return Object.keys(k.actionData).length === 0 ? null : k.actionData
    }
    function Oe(e) {
        return e.forEach(e => {
            let t = k.fetchers.get(e.key)
              , n = Ht(void 0, t ? t.data : void 0);
            k.fetchers.set(e.key, n)
        }
        ),
        new Map(k.fetchers)
    }
    function ke(e, t, n, i) {
        if (r)
            throw Error(`router.fetch() was called during the server render, but it shouldn't be. You are likely calling a useFetcher() method in the body of your component. Try moving it to a useEffect or a callback.`);
        Je(e);
        let a = (i && i.flushSync) === !0
          , l = s || o
          , u = Ze(k.location, k.matches, c, d.v7_prependBasename, n, d.v7_relativeSplatPath, t, i?.relative)
          , f = M(l, u, c)
          , p = At(f, l, u);
        if (p.active && p.matches && (f = p.matches),
        !f) {
            Re(e, t, St(404, {
                pathname: u
            }), {
                flushSync: a
            });
            return
        }
        let {path: m, submission: h, error: g} = Qe(d.v7_normalizeFormMethod, !0, u, i);
        if (g) {
            Re(e, t, g, {
                flushSync: a
            });
            return
        }
        let _ = zt(f, m)
          , v = (i && i.preventScrollReset) === !0;
        if (h && Pt(h.formMethod)) {
            Ae(e, t, m, _, f, p.active, a, v, h);
            return
        }
        de.set(e, {
            routeId: t,
            path: m
        }),
        je(e, t, m, _, f, p.active, a, v, h)
    }
    async function Ae(t, n, r, i, a, l, u, f, p) {
        Fe(),
        de.delete(t);
        function m(e) {
            return !e.route.action && !e.route.lazy ? (Re(t, n, St(405, {
                method: p.formMethod,
                pathname: r,
                routeId: n
            }), {
                flushSync: u
            }),
            !0) : !1
        }
        if (!l && m(i))
            return;
        Le(t, Ut(p, k.fetchers.get(t)), {
            flushSync: u
        });
        let h = new AbortController
          , g = mt(e.history, r, h.signal, p);
        if (l) {
            let e = await jt(a, new URL(g.url).pathname, g.signal, t);
            if (e.type === `aborted`)
                return;
            if (e.type === `error`) {
                Re(t, n, e.error, {
                    flushSync: u
                });
                return
            } else if (!e.matches) {
                Re(t, n, St(404, {
                    pathname: r
                }), {
                    flushSync: u
                });
                return
            } else if (a = e.matches,
            i = zt(a, r),
            m(i))
                return
        }
        L.set(t, h);
        let _ = se
          , v = (await Ne(`action`, k, g, [i], a, t))[i.route.id];
        if (g.signal.aborted) {
            L.get(t) === h && L.delete(t);
            return
        }
        if (d.v7_fetcherPersist && pe.has(t)) {
            if (kt(v) || Ot(v)) {
                Le(t, Wt(void 0));
                return
            }
        } else {
            if (kt(v))
                if (L.delete(t),
                ce > _) {
                    Le(t, Wt(void 0));
                    return
                } else
                    return ue.add(t),
                    Le(t, Ht(p)),
                    Me(g, v, !1, {
                        fetcherSubmission: p,
                        preventScrollReset: f
                    });
            if (Ot(v)) {
                Re(t, n, v.error);
                return
            }
        }
        if (Dt(v))
            throw St(400, {
                type: `defer-action`
            });
        let y = k.navigation.location || k.location
          , x = mt(e.history, y, h.signal)
          , S = s || o
          , C = k.navigation.state === `idle` ? k.matches : M(S, k.navigation.location, c);
        b(C, `Didn't find any matches after fetcher action`);
        let w = ++se;
        le.set(t, w);
        let T = Ht(p, v.data);
        k.fetchers.set(t, T);
        let[E,D] = et(e.history, k, C, p, y, !1, d.v7_skipActionErrorRevalidation, ie, ae, oe, pe, de, ue, S, c, [i.route.id, v]);
        D.filter(e => e.key !== t).forEach(e => {
            let t = e.key
              , n = k.fetchers.get(t)
              , r = Ht(void 0, n ? n.data : void 0);
            k.fetchers.set(t, r),
            Je(t),
            e.controller && L.set(t, e.controller)
        }
        ),
        R({
            fetchers: new Map(k.fetchers)
        });
        let O = () => D.forEach(e => Je(e.key));
        h.signal.addEventListener(`abort`, O);
        let {loaderResults: j, fetcherResults: ee} = await Pe(k, C, E, D, x);
        if (h.signal.aborted)
            return;
        h.signal.removeEventListener(`abort`, O),
        le.delete(t),
        L.delete(t),
        D.forEach(e => L.delete(e.key));
        let N = Ct(j);
        if (N)
            return Me(x, N.result, !1, {
                preventScrollReset: f
            });
        if (N = Ct(ee),
        N)
            return ue.add(N.key),
            Me(x, N.result, !1, {
                preventScrollReset: f
            });
        let {loaderData: P, errors: te} = _t(k, C, j, void 0, D, ee, he);
        if (k.fetchers.has(t)) {
            let e = Wt(v.data);
            k.fetchers.set(t, e)
        }
        $e(w),
        k.navigation.state === `loading` && w > ce ? (b(A, `Expected pending action`),
        F && F.abort(),
        xe(k.navigation.location, {
            matches: C,
            loaderData: P,
            errors: te,
            fetchers: new Map(k.fetchers)
        })) : (R({
            errors: te,
            loaderData: vt(k.loaderData, P, C, te),
            fetchers: new Map(k.fetchers)
        }),
        ie = !1)
    }
    async function je(t, n, r, i, a, o, s, c, l) {
        let u = k.fetchers.get(t);
        Le(t, Ht(l, u ? u.data : void 0), {
            flushSync: s
        });
        let d = new AbortController
          , f = mt(e.history, r, d.signal);
        if (o) {
            let e = await jt(a, new URL(f.url).pathname, f.signal, t);
            if (e.type === `aborted`)
                return;
            if (e.type === `error`) {
                Re(t, n, e.error, {
                    flushSync: s
                });
                return
            } else if (e.matches)
                a = e.matches,
                i = zt(a, r);
            else {
                Re(t, n, St(404, {
                    pathname: r
                }), {
                    flushSync: s
                });
                return
            }
        }
        L.set(t, d);
        let p = se
          , m = (await Ne(`loader`, k, f, [i], a, t))[i.route.id];
        if (Dt(m) && (m = await Lt(m, f.signal, !0) || m),
        L.get(t) === d && L.delete(t),
        !f.signal.aborted) {
            if (pe.has(t)) {
                Le(t, Wt(void 0));
                return
            }
            if (kt(m))
                if (ce > p) {
                    Le(t, Wt(void 0));
                    return
                } else {
                    ue.add(t),
                    await Me(f, m, !1, {
                        preventScrollReset: c
                    });
                    return
                }
            if (Ot(m)) {
                Re(t, n, m.error);
                return
            }
            b(!Dt(m), `Unhandled fetcher deferred data`),
            Le(t, Wt(m.data))
        }
    }
    async function Me(r, i, a, o) {
        let {submission: s, fetcherSubmission: l, preventScrollReset: u, replace: d} = o === void 0 ? {} : o;
        i.response.headers.has(`X-Remix-Revalidate`) && (ie = !0);
        let f = i.response.headers.get(`Location`);
        b(f, `Expected a Location header on the redirect Response`),
        f = pt(f, new URL(r.url), c, e.history);
        let p = w(k.location, f, {
            _isRedirect: !0
        });
        if (n) {
            let n = !1;
            if (i.response.headers.has(`X-Remix-Reload-Document`))
                n = !0;
            else if (Ke.test(f)) {
                let r = e.history.createURL(f);
                n = r.origin !== t.location.origin || me(r.pathname, c) == null
            }
            if (n) {
                d ? t.location.replace(f) : t.location.assign(f);
                return
            }
        }
        F = null;
        let g = d === !0 || i.response.headers.has(`X-Remix-Replace`) ? h.Replace : h.Push
          , {formMethod: _, formAction: v, formEncType: y} = k.navigation;
        !s && !l && _ && v && y && (s = Bt(k.navigation));
        let x = s || l;
        He.has(i.response.status) && x && Pt(x.formMethod) ? await we(g, p, {
            submission: m({}, x, {
                formAction: f
            }),
            preventScrollReset: u || P,
            enableViewTransition: a ? te : void 0
        }) : await we(g, p, {
            overrideNavigation: Vt(p, s),
            fetcherSubmission: l,
            preventScrollReset: u || P,
            enableViewTransition: a ? te : void 0
        })
    }
    async function Ne(e, t, n, r, o, s) {
        let u, f = {};
        try {
            u = await lt(l, e, t, n, r, o, s, a, i)
        } catch (e) {
            return r.forEach(t => {
                f[t.route.id] = {
                    type: O.error,
                    error: e
                }
            }
            ),
            f
        }
        for (let[e,t] of Object.entries(u))
            if (Et(t)) {
                let r = t.result;
                f[e] = {
                    type: O.redirect,
                    response: ft(r, n, e, o, c, d.v7_relativeSplatPath)
                }
            } else
                f[e] = await dt(t);
        return f
    }
    async function Pe(t, n, r, i, a) {
        let o = t.matches
          , s = Ne(`loader`, t, a, r, n, null)
          , c = Promise.all(i.map(async n => {
            if (n.matches && n.match && n.controller) {
                let r = (await Ne(`loader`, t, mt(e.history, n.path, n.controller.signal), [n.match], n.matches, n.key))[n.match.route.id];
                return {
                    [n.key]: r
                }
            } else
                return Promise.resolve({
                    [n.key]: {
                        type: O.error,
                        error: St(404, {
                            pathname: n.path
                        })
                    }
                })
        }
        ))
          , l = await s
          , u = (await c).reduce( (e, t) => Object.assign(e, t), {});
        return await Promise.all([Ft(n, l, a.signal, o, t.loaderData), It(n, u, i)]),
        {
            loaderResults: l,
            fetcherResults: u
        }
    }
    function Fe() {
        ie = !0,
        ae.push(...ut()),
        de.forEach( (e, t) => {
            L.has(t) && oe.add(t),
            Je(t)
        }
        )
    }
    function Le(e, t, n) {
        n === void 0 && (n = {}),
        k.fetchers.set(e, t),
        R({
            fetchers: new Map(k.fetchers)
        }, {
            flushSync: (n && n.flushSync) === !0
        })
    }
    function Re(e, t, n, r) {
        r === void 0 && (r = {});
        let i = bt(k.matches, t);
        Be(e),
        R({
            errors: {
                [i.route.id]: n
            },
            fetchers: new Map(k.fetchers)
        }, {
            flushSync: (r && r.flushSync) === !0
        })
    }
    function ze(e) {
        return fe.set(e, (fe.get(e) || 0) + 1),
        pe.has(e) && pe.delete(e),
        k.fetchers.get(e) || We
    }
    function Be(e) {
        let t = k.fetchers.get(e);
        L.has(e) && !(t && t.state === `loading` && le.has(e)) && Je(e),
        de.delete(e),
        le.delete(e),
        ue.delete(e),
        d.v7_fetcherPersist && pe.delete(e),
        oe.delete(e),
        k.fetchers.delete(e)
    }
    function Ve(e) {
        let t = (fe.get(e) || 0) - 1;
        t <= 0 ? (fe.delete(e),
        pe.add(e),
        d.v7_fetcherPersist || Be(e)) : fe.set(e, t),
        R({
            fetchers: new Map(k.fetchers)
        })
    }
    function Je(e) {
        let t = L.get(e);
        t && (t.abort(),
        L.delete(e))
    }
    function Ye(e) {
        for (let t of e) {
            let e = Wt(ze(t).data);
            k.fetchers.set(t, e)
        }
    }
    function Xe() {
        let e = []
          , t = !1;
        for (let n of ue) {
            let r = k.fetchers.get(n);
            b(r, `Expected fetcher: ` + n),
            r.state === `loading` && (ue.delete(n),
            e.push(n),
            t = !0)
        }
        return Ye(e),
        t
    }
    function $e(e) {
        let t = [];
        for (let[n,r] of le)
            if (r < e) {
                let e = k.fetchers.get(n);
                b(e, `Expected fetcher: ` + n),
                e.state === `loading` && (Je(n),
                le.delete(n),
                t.push(n))
            }
        return Ye(t),
        t.length > 0
    }
    function nt(e, t) {
        let n = k.blockers.get(e) || Ge;
        return ge.get(e) !== t && ge.set(e, t),
        n
    }
    function rt(e) {
        k.blockers.delete(e),
        ge.delete(e)
    }
    function it(e, t) {
        let n = k.blockers.get(e) || Ge;
        b(n.state === `unblocked` && t.state === `blocked` || n.state === `blocked` && t.state === `blocked` || n.state === `blocked` && t.state === `proceeding` || n.state === `blocked` && t.state === `unblocked` || n.state === `proceeding` && t.state === `unblocked`, `Invalid blocker state transition: ` + n.state + ` -> ` + t.state);
        let r = new Map(k.blockers);
        r.set(e, t),
        R({
            blockers: r
        })
    }
    function ot(e) {
        let {currentLocation: t, nextLocation: n, historyAction: r} = e;
        if (ge.size === 0)
            return;
        ge.size > 1 && x(!1, `A router only supports one blocker at a time`);
        let i = Array.from(ge.entries())
          , [a,o] = i[i.length - 1]
          , s = k.blockers.get(a);
        if (!(s && s.state === `proceeding`) && o({
            currentLocation: t,
            nextLocation: n,
            historyAction: r
        }))
            return a
    }
    function st(e) {
        let t = St(404, {
            pathname: e
        })
          , {matches: n, route: r} = xt(s || o);
        return ut(),
        {
            notFoundMatches: n,
            route: r,
            error: t
        }
    }
    function ut(e) {
        let t = [];
        return he.forEach( (n, r) => {
            (!e || e(r)) && (n.cancel(),
            t.push(r),
            he.delete(r))
        }
        ),
        t
    }
    function ht(e, t, n) {
        if (g = e,
        v = t,
        _ = n || null,
        !y && k.navigation === Ue) {
            y = !0;
            let e = wt(k.location, k.matches);
            e != null && R({
                restoreScrollPosition: e
            })
        }
        return () => {
            g = null,
            v = null,
            _ = null
        }
    }
    function gt(e, t) {
        return _ && _(e, t.map(e => N(e, k.loaderData))) || e.key
    }
    function z(e, t) {
        if (g && v) {
            let n = gt(e, t);
            g[n] = v()
        }
    }
    function wt(e, t) {
        if (g) {
            let n = gt(e, t)
              , r = g[n];
            if (typeof r == `number`)
                return r
        }
        return null
    }
    function At(e, t, n) {
        if (u) {
            if (!e)
                return {
                    active: !0,
                    matches: ee(t, n, c, !0) || []
                };
            if (Object.keys(e[0].params).length > 0)
                return {
                    active: !0,
                    matches: ee(t, n, c, !0)
                }
        }
        return {
            active: !1,
            matches: null
        }
    }
    async function jt(e, t, n, r) {
        if (!u)
            return {
                type: `success`,
                matches: e
            };
        let l = e;
        for (; ; ) {
            let e = s == null
              , d = s || o
              , f = a;
            try {
                await u({
                    signal: n,
                    path: t,
                    matches: l,
                    fetcherKey: r,
                    patch: (e, t) => {
                        n.aborted || at(e, t, d, f, i)
                    }
                })
            } catch (e) {
                return {
                    type: `error`,
                    error: e,
                    partialMatches: l
                }
            } finally {
                e && !n.aborted && (o = [...o])
            }
            if (n.aborted)
                return {
                    type: `aborted`
                };
            let p = M(d, t, c);
            if (p)
                return {
                    type: `success`,
                    matches: p
                };
            let m = ee(d, t, c, !0);
            if (!m || l.length === m.length && l.every( (e, t) => e.route.id === m[t].route.id))
                return {
                    type: `success`,
                    matches: null
                };
            l = m
        }
    }
    function Mt(e) {
        a = {},
        s = j(e, i, void 0, a)
    }
    function Nt(e, t) {
        let n = s == null;
        at(e, t, s || o, a, i),
        n && (o = [...o],
        R({}))
    }
    return D = {
        get basename() {
            return c
        },
        get future() {
            return d
        },
        get state() {
            return k
        },
        get routes() {
            return o
        },
        get window() {
            return t
        },
        initialize: ve,
        subscribe: be,
        enableScrollRestoration: ht,
        navigate: Se,
        fetch: ke,
        revalidate: Ce,
        createHref: t => e.history.createHref(t),
        encodeLocation: t => e.history.encodeLocation(t),
        getFetcher: ze,
        deleteFetcher: Ve,
        dispose: ye,
        getBlocker: nt,
        deleteBlocker: rt,
        patchRoutes: Nt,
        _internalFetchControllers: L,
        _internalActiveDeferreds: he,
        _internalSetRoutes: Mt
    },
    D
}
function Xe(e) {
    return e != null && (`formData`in e && e.formData != null || `body`in e && e.body !== void 0)
}
function Ze(e, t, n, r, i, a, o, s) {
    let c, l;
    if (o) {
        c = [];
        for (let e of t)
            if (c.push(e),
            e.route.id === o) {
                l = e;
                break
            }
    } else
        c = t,
        l = t[t.length - 1];
    let u = xe(i || `.`, R(c, a), me(e.pathname, n) || e.pathname, s === `path`);
    if (i ?? (u.search = e.search,
    u.hash = e.hash),
    (i == null || i === `` || i === `.`) && l) {
        let e = Rt(u.search);
        if (l.route.index && !e)
            u.search = u.search ? u.search.replace(/^\?/, `?index&`) : `?index`;
        else if (!l.route.index && e) {
            let e = new URLSearchParams(u.search)
              , t = e.getAll(`index`);
            e.delete(`index`),
            t.filter(e => e).forEach(t => e.append(`index`, t));
            let n = e.toString();
            u.search = n ? `?` + n : ``
        }
    }
    return r && n !== `/` && (u.pathname = u.pathname === `/` ? n : Se([n, u.pathname])),
    T(u)
}
function Qe(e, t, n, r) {
    if (!r || !Xe(r))
        return {
            path: n
        };
    if (r.formMethod && !Nt(r.formMethod))
        return {
            path: n,
            error: St(405, {
                method: r.formMethod
            })
        };
    let i = () => ({
        path: n,
        error: St(400, {
            type: `invalid-body`
        })
    })
      , a = r.formMethod || `get`
      , o = e ? a.toUpperCase() : a.toLowerCase()
      , s = wt(n);
    if (r.body !== void 0) {
        if (r.formEncType === `text/plain`) {
            if (!Pt(o))
                return i();
            let e = typeof r.body == `string` ? r.body : r.body instanceof FormData || r.body instanceof URLSearchParams ? Array.from(r.body.entries()).reduce( (e, t) => {
                let[n,r] = t;
                return `` + e + n + `=` + r + `
`
            }
            , ``) : String(r.body);
            return {
                path: n,
                submission: {
                    formMethod: o,
                    formAction: s,
                    formEncType: r.formEncType,
                    formData: void 0,
                    json: void 0,
                    text: e
                }
            }
        } else if (r.formEncType === `application/json`) {
            if (!Pt(o))
                return i();
            try {
                let e = typeof r.body == `string` ? JSON.parse(r.body) : r.body;
                return {
                    path: n,
                    submission: {
                        formMethod: o,
                        formAction: s,
                        formEncType: r.formEncType,
                        formData: void 0,
                        json: e,
                        text: void 0
                    }
                }
            } catch {
                return i()
            }
        }
    }
    b(typeof FormData == `function`, `FormData is not available in this environment`);
    let c, l;
    if (r.formData)
        c = ht(r.formData),
        l = r.formData;
    else if (r.body instanceof FormData)
        c = ht(r.body),
        l = r.body;
    else if (r.body instanceof URLSearchParams)
        c = r.body,
        l = gt(c);
    else if (r.body == null)
        c = new URLSearchParams,
        l = new FormData;
    else
        try {
            c = new URLSearchParams(r.body),
            l = gt(c)
        } catch {
            return i()
        }
    let u = {
        formMethod: o,
        formAction: s,
        formEncType: r && r.formEncType || `application/x-www-form-urlencoded`,
        formData: l,
        json: void 0,
        text: void 0
    };
    if (Pt(u.formMethod))
        return {
            path: n,
            submission: u
        };
    let d = E(n);
    return t && d.search && Rt(d.search) && c.append(`index`, ``),
    d.search = `?` + c,
    {
        path: T(d),
        submission: u
    }
}
function $e(e, t, n) {
    n === void 0 && (n = !1);
    let r = e.findIndex(e => e.route.id === t);
    return r >= 0 ? e.slice(0, n ? r + 1 : r) : e
}
function et(e, t, n, r, i, a, o, s, c, l, u, d, f, p, h, g) {
    let _ = g ? Ot(g[1]) ? g[1].error : g[1].data : void 0
      , v = e.createURL(t.location)
      , y = e.createURL(i)
      , b = n;
    a && t.errors ? b = $e(n, Object.keys(t.errors)[0], !0) : g && Ot(g[1]) && (b = $e(n, g[0]));
    let x = g ? g[1].statusCode : void 0
      , S = o && x && x >= 400
      , C = b.filter( (e, n) => {
        let {route: i} = e;
        if (i.lazy)
            return !0;
        if (i.loader == null)
            return !1;
        if (a)
            return tt(i, t.loaderData, t.errors);
        if (nt(t.loaderData, t.matches[n], e) || c.some(t => t === e.route.id))
            return !0;
        let o = t.matches[n]
          , l = e;
        return it(e, m({
            currentUrl: v,
            currentParams: o.params,
            nextUrl: y,
            nextParams: l.params
        }, r, {
            actionResult: _,
            actionStatus: x,
            defaultShouldRevalidate: S ? !1 : s || v.pathname + v.search === y.pathname + y.search || v.search !== y.search || rt(o, l)
        }))
    }
    )
      , w = [];
    return d.forEach( (e, i) => {
        if (a || !n.some(t => t.route.id === e.routeId) || u.has(i))
            return;
        let o = M(p, e.path, h);
        if (!o) {
            w.push({
                key: i,
                routeId: e.routeId,
                path: e.path,
                matches: null,
                match: null,
                controller: null
            });
            return
        }
        let c = t.fetchers.get(i)
          , d = zt(o, e.path)
          , g = !1;
        f.has(i) ? g = !1 : l.has(i) ? (l.delete(i),
        g = !0) : g = c && c.state !== `idle` && c.data === void 0 ? s : it(d, m({
            currentUrl: v,
            currentParams: t.matches[t.matches.length - 1].params,
            nextUrl: y,
            nextParams: n[n.length - 1].params
        }, r, {
            actionResult: _,
            actionStatus: x,
            defaultShouldRevalidate: S ? !1 : s
        })),
        g && w.push({
            key: i,
            routeId: e.routeId,
            path: e.path,
            matches: o,
            match: d,
            controller: new AbortController
        })
    }
    ),
    [C, w]
}
function tt(e, t, n) {
    if (e.lazy)
        return !0;
    if (!e.loader)
        return !1;
    let r = t != null && t[e.id] !== void 0
      , i = n != null && n[e.id] !== void 0;
    return !r && i ? !1 : typeof e.loader == `function` && e.loader.hydrate === !0 ? !0 : !r && !i
}
function nt(e, t, n) {
    let r = !t || n.route.id !== t.route.id
      , i = e[n.route.id] === void 0;
    return r || i
}
function rt(e, t) {
    let n = e.route.path;
    return e.pathname !== t.pathname || n != null && n.endsWith(`*`) && e.params[`*`] !== t.params[`*`]
}
function it(e, t) {
    if (e.route.shouldRevalidate) {
        let n = e.route.shouldRevalidate(t);
        if (typeof n == `boolean`)
            return n
    }
    return t.defaultShouldRevalidate
}
function at(e, t, n, r, i) {
    let a;
    if (e) {
        let t = r[e];
        b(t, `No route found to patch children into: routeId = ` + e),
        t.children ||= [],
        a = t.children
    } else
        a = n;
    let o = j(t.filter(e => !a.some(t => ot(e, t))), i, [e || `_`, `patch`, String(a?.length || `0`)], r);
    a.push(...o)
}
function ot(e, t) {
    return `id`in e && `id`in t && e.id === t.id ? !0 : e.index === t.index && e.path === t.path && e.caseSensitive === t.caseSensitive ? (!e.children || e.children.length === 0) && (!t.children || t.children.length === 0) ? !0 : e.children.every( (e, n) => t.children?.some(t => ot(e, t))) : !1
}
async function st(e, t, n) {
    if (!e.lazy)
        return;
    let r = await e.lazy();
    if (!e.lazy)
        return;
    let i = n[e.id];
    b(i, `No route found in manifest`);
    let a = {};
    for (let e in r) {
        let t = i[e] !== void 0 && e !== `hasErrorBoundary`;
        x(!t, `Route "` + i.id + `" has a static property "` + e + `" defined but its lazy function is also returning a value for this property. ` + (`The lazy route property "` + e + `" will be ignored.`)),
        !t && !k.has(e) && (a[e] = r[e])
    }
    Object.assign(i, a),
    Object.assign(i, m({}, t(i), {
        lazy: void 0
    }))
}
async function ct(e) {
    let {matches: t} = e
      , n = t.filter(e => e.shouldLoad);
    return (await Promise.all(n.map(e => e.resolve()))).reduce( (e, t, r) => Object.assign(e, {
        [n[r].route.id]: t
    }), {})
}
async function lt(e, t, n, r, i, a, o, s, c, l) {
    let u = a.map(e => e.route.lazy ? st(e.route, c, s) : void 0)
      , d = await e({
        matches: a.map( (e, n) => {
            let a = u[n]
              , o = i.some(t => t.route.id === e.route.id);
            return m({}, e, {
                shouldLoad: o,
                resolve: async n => (n && r.method === `GET` && (e.route.lazy || e.route.loader) && (o = !0),
                o ? ut(t, r, e, a, n, l) : Promise.resolve({
                    type: O.data,
                    result: void 0
                }))
            })
        }
        ),
        request: r,
        params: a[0].params,
        fetcherKey: o,
        context: l
    });
    try {
        await Promise.all(u)
    } catch {}
    return d
}
async function ut(e, t, n, r, i, a) {
    let o, s, c = r => {
        let o, c = new Promise( (e, t) => o = t);
        s = () => o(),
        t.signal.addEventListener(`abort`, s);
        let l = i => typeof r == `function` ? r({
            request: t,
            params: n.params,
            context: a
        }, ...i === void 0 ? [] : [i]) : Promise.reject(Error(`You cannot call the handler for a route which defines a boolean ` + (`"` + e + `" [routeId: ` + n.route.id + `]`)))
          , u = (async () => {
            try {
                return {
                    type: `data`,
                    result: await (i ? i(e => l(e)) : l())
                }
            } catch (e) {
                return {
                    type: `error`,
                    result: e
                }
            }
        }
        )();
        return Promise.race([u, c])
    }
    ;
    try {
        let i = n.route[e];
        if (r)
            if (i) {
                let e, [t] = await Promise.all([c(i).catch(t => {
                    e = t
                }
                ), r]);
                if (e !== void 0)
                    throw e;
                o = t
            } else if (await r,
            i = n.route[e],
            i)
                o = await c(i);
            else if (e === `action`) {
                let e = new URL(t.url)
                  , r = e.pathname + e.search;
                throw St(405, {
                    method: t.method,
                    pathname: r,
                    routeId: n.route.id
                })
            } else
                return {
                    type: O.data,
                    result: void 0
                };
        else if (i)
            o = await c(i);
        else {
            let e = new URL(t.url);
            throw St(404, {
                pathname: e.pathname + e.search
            })
        }
        b(o.result !== void 0, `You defined ` + (e === `action` ? `an action` : `a loader`) + ` for route ` + (`"` + n.route.id + `" but didn't return anything from your \`` + e + "` ") + "function. Please return a value or `null`.")
    } catch (e) {
        return {
            type: O.error,
            result: e
        }
    } finally {
        s && t.signal.removeEventListener(`abort`, s)
    }
    return o
}
async function dt(e) {
    let {result: t, type: n} = e;
    if (Mt(t)) {
        let e;
        try {
            let n = t.headers.get(`Content-Type`);
            e = n && /\bapplication\/json\b/.test(n) ? t.body == null ? null : await t.json() : await t.text()
        } catch (e) {
            return {
                type: O.error,
                error: e
            }
        }
        return n === O.error ? {
            type: O.error,
            error: new Fe(t.status,t.statusText,e),
            statusCode: t.status,
            headers: t.headers
        } : {
            type: O.data,
            data: e,
            statusCode: t.status,
            headers: t.headers
        }
    }
    if (n === O.error) {
        if (At(t)) {
            var r;
            if (t.data instanceof Error) {
                var i;
                return {
                    type: O.error,
                    error: t.data,
                    statusCode: t.init?.status,
                    headers: (i = t.init) != null && i.headers ? new Headers(t.init.headers) : void 0
                }
            }
            return {
                type: O.error,
                error: new Fe(t.init?.status || 500,void 0,t.data),
                statusCode: Ie(t) ? t.status : void 0,
                headers: (r = t.init) != null && r.headers ? new Headers(t.init.headers) : void 0
            }
        }
        return {
            type: O.error,
            error: t,
            statusCode: Ie(t) ? t.status : void 0
        }
    }
    if (jt(t))
        return {
            type: O.deferred,
            deferredData: t,
            statusCode: t.init?.status,
            headers: t.init?.headers && new Headers(t.init.headers)
        };
    if (At(t)) {
        var a;
        return {
            type: O.data,
            data: t.data,
            statusCode: t.init?.status,
            headers: (a = t.init) != null && a.headers ? new Headers(t.init.headers) : void 0
        }
    }
    return {
        type: O.data,
        data: t
    }
}
function ft(e, t, n, r, i, a) {
    let o = e.headers.get(`Location`);
    if (b(o, `Redirects returned/thrown from loaders/actions must have a Location header`),
    !Ke.test(o)) {
        let s = r.slice(0, r.findIndex(e => e.route.id === n) + 1);
        o = Ze(new URL(t.url), s, i, !0, o, a),
        e.headers.set(`Location`, o)
    }
    return e
}
function pt(e, t, n, r) {
    let i = [`about:`, `blob:`, `chrome:`, `chrome-untrusted:`, `content:`, `data:`, `devtools:`, `file:`, `filesystem:`, `javascript:`];
    if (Ke.test(e)) {
        let r = e
          , a = r.startsWith(`//`) ? new URL(t.protocol + r) : new URL(r);
        if (i.includes(a.protocol))
            throw Error(`Invalid redirect location`);
        let o = me(a.pathname, n) != null;
        if (a.origin === t.origin && o)
            return a.pathname + a.search + a.hash
    }
    try {
        let t = r.createURL(e);
        if (i.includes(t.protocol))
            throw Error(`Invalid redirect location`)
    } catch {}
    return e
}
function mt(e, t, n, r) {
    let i = e.createURL(wt(t)).toString()
      , a = {
        signal: n
    };
    if (r && Pt(r.formMethod)) {
        let {formMethod: e, formEncType: t} = r;
        a.method = e.toUpperCase(),
        t === `application/json` ? (a.headers = new Headers({
            "Content-Type": t
        }),
        a.body = JSON.stringify(r.json)) : t === `text/plain` ? a.body = r.text : t === `application/x-www-form-urlencoded` && r.formData ? a.body = ht(r.formData) : a.body = r.formData
    }
    return new Request(i,a)
}
function ht(e) {
    let t = new URLSearchParams;
    for (let[n,r] of e.entries())
        t.append(n, typeof r == `string` ? r : r.name);
    return t
}
function gt(e) {
    let t = new FormData;
    for (let[n,r] of e.entries())
        t.append(n, r);
    return t
}
function z(e, t, n, r, i) {
    let a = {}, o = null, s, c = !1, l = {}, u = n && Ot(n[1]) ? n[1].error : void 0;
    return e.forEach(n => {
        if (!(n.route.id in t))
            return;
        let d = n.route.id
          , f = t[d];
        if (b(!kt(f), `Cannot handle redirect results in processLoaderData`),
        Ot(f)) {
            let t = f.error;
            if (u !== void 0 && (t = u,
            u = void 0),
            o ||= {},
            i)
                o[d] = t;
            else {
                let n = bt(e, d);
                o[n.route.id] ?? (o[n.route.id] = t)
            }
            a[d] = void 0,
            c || (c = !0,
            s = Ie(f.error) ? f.error.status : 500),
            f.headers && (l[d] = f.headers)
        } else
            Dt(f) ? (r.set(d, f.deferredData),
            a[d] = f.deferredData.data,
            f.statusCode != null && f.statusCode !== 200 && !c && (s = f.statusCode),
            f.headers && (l[d] = f.headers)) : (a[d] = f.data,
            f.statusCode && f.statusCode !== 200 && !c && (s = f.statusCode),
            f.headers && (l[d] = f.headers))
    }
    ),
    u !== void 0 && n && (o = {
        [n[0]]: u
    },
    a[n[0]] = void 0),
    {
        loaderData: a,
        errors: o,
        statusCode: s || 200,
        loaderHeaders: l
    }
}
function _t(e, t, n, r, i, a, o) {
    let {loaderData: s, errors: c} = z(t, n, r, o, !1);
    return i.forEach(t => {
        let {key: n, match: r, controller: i} = t
          , o = a[n];
        if (b(o, `Did not find corresponding fetcher result`),
        !(i && i.signal.aborted))
            if (Ot(o)) {
                let t = bt(e.matches, r?.route.id);
                c && c[t.route.id] || (c = m({}, c, {
                    [t.route.id]: o.error
                })),
                e.fetchers.delete(n)
            } else if (kt(o))
                b(!1, `Unhandled fetcher revalidation redirect`);
            else if (Dt(o))
                b(!1, `Unhandled fetcher deferred data`);
            else {
                let t = Wt(o.data);
                e.fetchers.set(n, t)
            }
    }
    ),
    {
        loaderData: s,
        errors: c
    }
}
function vt(e, t, n, r) {
    let i = m({}, t);
    for (let a of n) {
        let n = a.route.id;
        if (t.hasOwnProperty(n) ? t[n] !== void 0 && (i[n] = t[n]) : e[n] !== void 0 && a.route.loader && (i[n] = e[n]),
        r && r.hasOwnProperty(n))
            break
    }
    return i
}
function yt(e) {
    return e ? Ot(e[1]) ? {
        actionData: {}
    } : {
        actionData: {
            [e[0]]: e[1].data
        }
    } : {}
}
function bt(e, t) {
    return (t ? e.slice(0, e.findIndex(e => e.route.id === t) + 1) : [...e]).reverse().find(e => e.route.hasErrorBoundary === !0) || e[0]
}
function xt(e) {
    let t = e.length === 1 ? e[0] : e.find(e => e.index || !e.path || e.path === `/`) || {
        id: `__shim-error-route__`
    };
    return {
        matches: [{
            params: {},
            pathname: ``,
            pathnameBase: ``,
            route: t
        }],
        route: t
    }
}
function St(e, t) {
    let {pathname: n, routeId: r, method: i, type: a, message: o} = t === void 0 ? {} : t
      , s = `Unknown Server Error`
      , c = `Unknown @remix-run/router error`;
    return e === 400 ? (s = `Bad Request`,
    i && n && r ? c = `You made a ` + i + ` request to "` + n + `" but ` + ('did not provide a `loader` for route "' + r + `", `) + `so there is no way to handle the request.` : a === `defer-action` ? c = `defer() is not supported in actions` : a === `invalid-body` && (c = `Unable to encode submission body`)) : e === 403 ? (s = `Forbidden`,
    c = `Route "` + r + `" does not match URL "` + n + `"`) : e === 404 ? (s = `Not Found`,
    c = `No route matches URL "` + n + `"`) : e === 405 && (s = `Method Not Allowed`,
    i && n && r ? c = `You made a ` + i.toUpperCase() + ` request to "` + n + `" but ` + ('did not provide an `action` for route "' + r + `", `) + `so there is no way to handle the request.` : i && (c = `Invalid request method "` + i.toUpperCase() + `"`)),
    new Fe(e || 500,s,Error(c),!0)
}
function Ct(e) {
    let t = Object.entries(e);
    for (let e = t.length - 1; e >= 0; e--) {
        let[n,r] = t[e];
        if (kt(r))
            return {
                key: n,
                result: r
            }
    }
}
function wt(e) {
    let t = typeof e == `string` ? E(e) : e;
    return T(m({}, t, {
        hash: ``
    }))
}
function Tt(e, t) {
    return e.pathname !== t.pathname || e.search !== t.search ? !1 : e.hash === `` ? t.hash !== `` : e.hash === t.hash ? !0 : t.hash !== ``
}
function Et(e) {
    return Mt(e.result) && Ve.has(e.result.status)
}
function Dt(e) {
    return e.type === O.deferred
}
function Ot(e) {
    return e.type === O.error
}
function kt(e) {
    return (e && e.type) === O.redirect
}
function At(e) {
    return typeof e == `object` && !!e && `type`in e && `data`in e && `init`in e && e.type === `DataWithResponseInit`
}
function jt(e) {
    let t = e;
    return t && typeof t == `object` && typeof t.data == `object` && typeof t.subscribe == `function` && typeof t.cancel == `function` && typeof t.resolveData == `function`
}
function Mt(e) {
    return e != null && typeof e.status == `number` && typeof e.statusText == `string` && typeof e.headers == `object` && e.body !== void 0
}
function Nt(e) {
    return Be.has(e.toLowerCase())
}
function Pt(e) {
    return Re.has(e.toLowerCase())
}
async function Ft(e, t, n, r, i) {
    let a = Object.entries(t);
    for (let o = 0; o < a.length; o++) {
        let[s,c] = a[o]
          , l = e.find(e => e?.route.id === s);
        if (!l)
            continue;
        let u = r.find(e => e.route.id === l.route.id)
          , d = u != null && !rt(u, l) && (i && i[l.route.id]) !== void 0;
        Dt(c) && d && await Lt(c, n, !1).then(e => {
            e && (t[s] = e)
        }
        )
    }
}
async function It(e, t, n) {
    for (let r = 0; r < n.length; r++) {
        let {key: i, routeId: a, controller: o} = n[r]
          , s = t[i];
        e.find(e => e?.route.id === a) && Dt(s) && (b(o, `Expected an AbortController for revalidating fetcher deferred result`),
        await Lt(s, o.signal, !0).then(e => {
            e && (t[i] = e)
        }
        ))
    }
}
async function Lt(e, t, n) {
    if (n === void 0 && (n = !1),
    !await e.deferredData.resolveData(t)) {
        if (n)
            try {
                return {
                    type: O.data,
                    data: e.deferredData.unwrappedData
                }
            } catch (e) {
                return {
                    type: O.error,
                    error: e
                }
            }
        return {
            type: O.data,
            data: e.deferredData.data
        }
    }
}
function Rt(e) {
    return new URLSearchParams(e).getAll(`index`).some(e => e === ``)
}
function zt(e, t) {
    let n = typeof t == `string` ? E(t).search : t.search;
    if (e[e.length - 1].route.index && Rt(n || ``))
        return e[e.length - 1];
    let r = be(e);
    return r[r.length - 1]
}
function Bt(e) {
    let {formMethod: t, formAction: n, formEncType: r, text: i, formData: a, json: o} = e;
    if (!(!t || !n || !r)) {
        if (i != null)
            return {
                formMethod: t,
                formAction: n,
                formEncType: r,
                formData: void 0,
                json: void 0,
                text: i
            };
        if (a != null)
            return {
                formMethod: t,
                formAction: n,
                formEncType: r,
                formData: a,
                json: void 0,
                text: void 0
            };
        if (o !== void 0)
            return {
                formMethod: t,
                formAction: n,
                formEncType: r,
                formData: void 0,
                json: o,
                text: void 0
            }
    }
}
function Vt(e, t) {
    return t ? {
        state: `loading`,
        location: e,
        formMethod: t.formMethod,
        formAction: t.formAction,
        formEncType: t.formEncType,
        formData: t.formData,
        json: t.json,
        text: t.text
    } : {
        state: `loading`,
        location: e,
        formMethod: void 0,
        formAction: void 0,
        formEncType: void 0,
        formData: void 0,
        json: void 0,
        text: void 0
    }
}
function B(e, t) {
    return {
        state: `submitting`,
        location: e,
        formMethod: t.formMethod,
        formAction: t.formAction,
        formEncType: t.formEncType,
        formData: t.formData,
        json: t.json,
        text: t.text
    }
}
function Ht(e, t) {
    return e ? {
        state: `loading`,
        formMethod: e.formMethod,
        formAction: e.formAction,
        formEncType: e.formEncType,
        formData: e.formData,
        json: e.json,
        text: e.text,
        data: t
    } : {
        state: `loading`,
        formMethod: void 0,
        formAction: void 0,
        formEncType: void 0,
        formData: void 0,
        json: void 0,
        text: void 0,
        data: t
    }
}
function Ut(e, t) {
    return {
        state: `submitting`,
        formMethod: e.formMethod,
        formAction: e.formAction,
        formEncType: e.formEncType,
        formData: e.formData,
        json: e.json,
        text: e.text,
        data: t ? t.data : void 0
    }
}
function Wt(e) {
    return {
        state: `idle`,
        formMethod: void 0,
        formAction: void 0,
        formEncType: void 0,
        formData: void 0,
        json: void 0,
        text: void 0,
        data: e
    }
}
function Gt(e, t) {
    try {
        let n = e.sessionStorage.getItem(Je);
        if (n) {
            let e = JSON.parse(n);
            for (let[n,r] of Object.entries(e || {}))
                r && Array.isArray(r) && t.set(n, new Set(r || []))
        }
    } catch {}
}
function Kt(e, t) {
    if (t.size > 0) {
        let n = {};
        for (let[e,r] of t)
            n[e] = [...r];
        try {
            e.sessionStorage.setItem(Je, JSON.stringify(n))
        } catch (e) {
            x(!1, `Failed to save applied view transitions in sessionStorage (` + e + `).`)
        }
    }
}
function qt() {
    return qt = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    qt.apply(this, arguments)
}
var Jt = f.createContext(null)
  , Yt = f.createContext(null)
  , Xt = f.createContext(null)
  , V = f.createContext(null)
  , Zt = f.createContext(null)
  , Qt = f.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
})
  , $t = f.createContext(null);
function en(e, t) {
    let {relative: n} = t === void 0 ? {} : t;
    !tn() && b(!1);
    let {basename: r, navigator: i} = f.useContext(V)
      , {hash: a, pathname: o, search: s} = pn(e, {
        relative: n
    })
      , c = o;
    return r !== `/` && (c = o === `/` ? r : Se([r, o])),
    i.createHref({
        pathname: c,
        search: s,
        hash: a
    })
}
function tn() {
    return f.useContext(Zt) != null
}
function nn() {
    return !tn() && b(!1),
    f.useContext(Zt).location
}
function rn() {
    return f.useContext(Zt).navigationType
}
function an(e) {
    !tn() && b(!1);
    let {pathname: t} = nn();
    return f.useMemo( () => de(e, pe(t)), [t, e])
}
function on(e) {
    f.useContext(V).static || f.useLayoutEffect(e)
}
function sn() {
    let {isDataRoute: e} = f.useContext(Qt);
    return e ? zn() : cn()
}
function cn() {
    !tn() && b(!1);
    let e = f.useContext(Jt)
      , {basename: t, future: n, navigator: r} = f.useContext(V)
      , {matches: i} = f.useContext(Qt)
      , {pathname: a} = nn()
      , o = JSON.stringify(R(i, n.v7_relativeSplatPath))
      , s = f.useRef(!1);
    return on( () => {
        s.current = !0
    }
    ),
    f.useCallback(function(n, i) {
        if (i === void 0 && (i = {}),
        !s.current)
            return;
        if (typeof n == `number`) {
            r.go(n);
            return
        }
        let c = xe(n, JSON.parse(o), a, i.relative === `path`);
        e == null && t !== `/` && (c.pathname = c.pathname === `/` ? t : Se([t, c.pathname])),
        (i.replace ? r.replace : r.push)(c, i.state, i)
    }, [t, r, o, a, e])
}
var ln = f.createContext(null);
function un() {
    return f.useContext(ln)
}
function dn(e) {
    let t = f.useContext(Qt).outlet;
    return t && f.createElement(ln.Provider, {
        value: e
    }, t)
}
function fn() {
    let {matches: e} = f.useContext(Qt)
      , t = e[e.length - 1];
    return t ? t.params : {}
}
function pn(e, t) {
    let {relative: n} = t === void 0 ? {} : t
      , {future: r} = f.useContext(V)
      , {matches: i} = f.useContext(Qt)
      , {pathname: a} = nn()
      , o = JSON.stringify(R(i, r.v7_relativeSplatPath));
    return f.useMemo( () => xe(e, JSON.parse(o), a, n === `path`), [e, o, a, n])
}
function mn(e, t) {
    return hn(e, t)
}
function hn(e, t, n, r) {
    !tn() && b(!1);
    let {navigator: i} = f.useContext(V)
      , {matches: a} = f.useContext(Qt)
      , o = a[a.length - 1]
      , s = o ? o.params : {};
    o && o.pathname;
    let c = o ? o.pathnameBase : `/`;
    o && o.route;
    let l = nn(), u;
    if (t) {
        let e = typeof t == `string` ? E(t) : t;
        !(c === `/` || e.pathname?.startsWith(c)) && b(!1),
        u = e
    } else
        u = l;
    let d = u.pathname || `/`
      , p = d;
    if (c !== `/`) {
        let e = c.replace(/^\//, ``).split(`/`);
        p = `/` + d.replace(/^\//, ``).split(`/`).slice(e.length).join(`/`)
    }
    let m = M(e, {
        pathname: p
    })
      , g = bn(m && m.map(e => Object.assign({}, e, {
        params: Object.assign({}, s, e.params),
        pathname: Se([c, i.encodeLocation ? i.encodeLocation(e.pathname).pathname : e.pathname]),
        pathnameBase: e.pathnameBase === `/` ? c : Se([c, i.encodeLocation ? i.encodeLocation(e.pathnameBase).pathname : e.pathnameBase])
    })), a, n, r);
    return t && g ? f.createElement(Zt.Provider, {
        value: {
            location: qt({
                pathname: `/`,
                search: ``,
                hash: ``,
                state: null,
                key: `default`
            }, u),
            navigationType: h.Pop
        }
    }, g) : g
}
function gn() {
    let e = Pn()
      , t = Ie(e) ? e.status + ` ` + e.statusText : e instanceof Error ? e.message : JSON.stringify(e)
      , n = e instanceof Error ? e.stack : null;
    return f.createElement(f.Fragment, null, f.createElement(`h2`, null, `Unexpected Application Error!`), f.createElement(`h3`, {
        style: {
            fontStyle: `italic`
        }
    }, t), n ? f.createElement(`pre`, {
        style: {
            padding: `0.5rem`,
            backgroundColor: `rgba(200,200,200, 0.5)`
        }
    }, n) : null, null)
}
var _n = f.createElement(gn, null)
  , vn = class extends f.Component {
    constructor(e) {
        super(e),
        this.state = {
            location: e.location,
            revalidation: e.revalidation,
            error: e.error
        }
    }
    static getDerivedStateFromError(e) {
        return {
            error: e
        }
    }
    static getDerivedStateFromProps(e, t) {
        return t.location !== e.location || t.revalidation !== `idle` && e.revalidation === `idle` ? {
            error: e.error,
            location: e.location,
            revalidation: e.revalidation
        } : {
            error: e.error === void 0 ? t.error : e.error,
            location: t.location,
            revalidation: e.revalidation || t.revalidation
        }
    }
    componentDidCatch(e, t) {}
    render() {
        return this.state.error === void 0 ? this.props.children : f.createElement(Qt.Provider, {
            value: this.props.routeContext
        }, f.createElement($t.Provider, {
            value: this.state.error,
            children: this.props.component
        }))
    }
}
;
function yn(e) {
    let {routeContext: t, match: n, children: r} = e
      , i = f.useContext(Jt);
    return i && i.static && i.staticContext && (n.route.errorElement || n.route.ErrorBoundary) && (i.staticContext._deepestRenderedBoundaryId = n.route.id),
    f.createElement(Qt.Provider, {
        value: t
    }, r)
}
function bn(e, t, n, r) {
    if (t === void 0 && (t = []),
    n === void 0 && (n = null),
    r === void 0 && (r = null),
    e == null) {
        var i;
        if (!n)
            return null;
        if (n.errors)
            e = n.matches;
        else if ((i = r) != null && i.v7_partialHydration && t.length === 0 && !n.initialized && n.matches.length > 0)
            e = n.matches;
        else
            return null
    }
    let a = e
      , o = n?.errors;
    if (o != null) {
        let e = a.findIndex(e => e.route.id && o?.[e.route.id] !== void 0);
        !(e >= 0) && b(!1),
        a = a.slice(0, Math.min(a.length, e + 1))
    }
    let s = !1
      , c = -1;
    if (n && r && r.v7_partialHydration)
        for (let e = 0; e < a.length; e++) {
            let t = a[e];
            if ((t.route.HydrateFallback || t.route.hydrateFallbackElement) && (c = e),
            t.route.id) {
                let {loaderData: e, errors: r} = n
                  , i = t.route.loader && e[t.route.id] === void 0 && (!r || r[t.route.id] === void 0);
                if (t.route.lazy || i) {
                    s = !0,
                    a = c >= 0 ? a.slice(0, c + 1) : [a[0]];
                    break
                }
            }
        }
    return a.reduceRight( (e, r, i) => {
        let l, u = !1, d = null, p = null;
        n && (l = o && r.route.id ? o[r.route.id] : void 0,
        d = r.route.errorElement || _n,
        s && (c < 0 && i === 0 ? (Vn(`route-fallback`, !1, "No `HydrateFallback` element provided to render during initial hydration"),
        u = !0,
        p = null) : c === i && (u = !0,
        p = r.route.hydrateFallbackElement || null)));
        let m = t.concat(a.slice(0, i + 1))
          , h = () => {
            let t;
            return t = l ? d : u ? p : r.route.Component ? f.createElement(r.route.Component, null) : r.route.element ? r.route.element : e,
            f.createElement(yn, {
                match: r,
                routeContext: {
                    outlet: e,
                    matches: m,
                    isDataRoute: n != null
                },
                children: t
            })
        }
        ;
        return n && (r.route.ErrorBoundary || r.route.errorElement || i === 0) ? f.createElement(vn, {
            location: n.location,
            revalidation: n.revalidation,
            component: d,
            error: l,
            children: h(),
            routeContext: {
                outlet: null,
                matches: m,
                isDataRoute: !0
            }
        }) : h()
    }
    , null)
}
var xn = (function(e) {
    return e.UseBlocker = `useBlocker`,
    e.UseRevalidator = `useRevalidator`,
    e.UseNavigateStable = `useNavigate`,
    e
}
)(xn || {})
  , Sn = (function(e) {
    return e.UseBlocker = `useBlocker`,
    e.UseLoaderData = `useLoaderData`,
    e.UseActionData = `useActionData`,
    e.UseRouteError = `useRouteError`,
    e.UseNavigation = `useNavigation`,
    e.UseRouteLoaderData = `useRouteLoaderData`,
    e.UseMatches = `useMatches`,
    e.UseRevalidator = `useRevalidator`,
    e.UseNavigateStable = `useNavigate`,
    e.UseRouteId = `useRouteId`,
    e
}
)(Sn || {});
function Cn(e) {
    let t = f.useContext(Jt);
    return !t && b(!1),
    t
}
function wn(e) {
    let t = f.useContext(Yt);
    return !t && b(!1),
    t
}
function Tn(e) {
    let t = f.useContext(Qt);
    return !t && b(!1),
    t
}
function En(e) {
    let t = Tn(e)
      , n = t.matches[t.matches.length - 1];
    return !n.route.id && b(!1),
    n.route.id
}
function Dn() {
    return En(Sn.UseRouteId)
}
function On() {
    return wn(Sn.UseNavigation).navigation
}
function kn() {
    let e = Cn(xn.UseRevalidator)
      , t = wn(Sn.UseRevalidator);
    return f.useMemo( () => ({
        revalidate: e.router.revalidate,
        state: t.revalidation
    }), [e.router.revalidate, t.revalidation])
}
function An() {
    let {matches: e, loaderData: t} = wn(Sn.UseMatches);
    return f.useMemo( () => e.map(e => N(e, t)), [e, t])
}
function jn() {
    let e = wn(Sn.UseLoaderData)
      , t = En(Sn.UseLoaderData);
    if (!(e.errors && e.errors[t] != null))
        return e.loaderData[t]
}
function Mn(e) {
    return wn(Sn.UseRouteLoaderData).loaderData[e]
}
function Nn() {
    let e = wn(Sn.UseActionData)
      , t = En(Sn.UseLoaderData);
    return e.actionData ? e.actionData[t] : void 0
}
function Pn() {
    let e = f.useContext($t)
      , t = wn(Sn.UseRouteError)
      , n = En(Sn.UseRouteError);
    return e === void 0 ? t.errors?.[n] : e
}
function Fn() {
    return f.useContext(Xt)?._data
}
function In() {
    return f.useContext(Xt)?._error
}
var Ln = 0;
function Rn(e) {
    let {router: t, basename: n} = Cn(xn.UseBlocker)
      , r = wn(Sn.UseBlocker)
      , [i,a] = f.useState(``)
      , o = f.useCallback(t => {
        if (typeof e != `function`)
            return !!e;
        if (n === `/`)
            return e(t);
        let {currentLocation: r, nextLocation: i, historyAction: a} = t;
        return e({
            currentLocation: qt({}, r, {
                pathname: me(r.pathname, n) || r.pathname
            }),
            nextLocation: qt({}, i, {
                pathname: me(i.pathname, n) || i.pathname
            }),
            historyAction: a
        })
    }
    , [n, e]);
    return f.useEffect( () => {
        let e = String(++Ln);
        return a(e),
        () => t.deleteBlocker(e)
    }
    , [t]),
    f.useEffect( () => {
        i !== `` && t.getBlocker(i, o)
    }
    , [t, i, o]),
    i && r.blockers.has(i) ? r.blockers.get(i) : Ge
}
function zn() {
    let {router: e} = Cn(xn.UseNavigateStable)
      , t = En(Sn.UseNavigateStable)
      , n = f.useRef(!1);
    return on( () => {
        n.current = !0
    }
    ),
    f.useCallback(function(r, i) {
        i === void 0 && (i = {}),
        n.current && (typeof r == `number` ? e.navigate(r) : e.navigate(r, qt({
            fromRouteId: t
        }, i)))
    }, [e, t])
}
var Bn = {};
function Vn(e, t, n) {
    !t && !Bn[e] && (Bn[e] = !0)
}
var Hn = (e, t, n) => (`` + t + ("You can use the `" + e + "` future flag to opt-in early. ") + (`For more information, see ` + n + `.`),
void 0);
function Un(e, t) {
    e?.v7_startTransition === void 0 && Hn(`v7_startTransition`, "React Router will begin wrapping state updates in `React.startTransition` in v7", `https://reactrouter.com/v6/upgrading/future#v7_starttransition`),
    e?.v7_relativeSplatPath === void 0 && (!t || t.v7_relativeSplatPath === void 0) && Hn(`v7_relativeSplatPath`, `Relative route resolution within Splat routes is changing in v7`, `https://reactrouter.com/v6/upgrading/future#v7_relativesplatpath`),
    t && (t.v7_fetcherPersist === void 0 && Hn(`v7_fetcherPersist`, `The persistence behavior of fetchers is changing in v7`, `https://reactrouter.com/v6/upgrading/future#v7_fetcherpersist`),
    t.v7_normalizeFormMethod === void 0 && Hn(`v7_normalizeFormMethod`, "Casing of `formMethod` fields is being normalized to uppercase in v7", `https://reactrouter.com/v6/upgrading/future#v7_normalizeformmethod`),
    t.v7_partialHydration === void 0 && Hn(`v7_partialHydration`, "`RouterProvider` hydration behavior is changing in v7", `https://reactrouter.com/v6/upgrading/future#v7_partialhydration`),
    t.v7_skipActionErrorRevalidation === void 0 && Hn(`v7_skipActionErrorRevalidation`, "The revalidation behavior after 4xx/5xx `action` responses is changing in v7", `https://reactrouter.com/v6/upgrading/future#v7_skipactionerrorrevalidation`))
}
var Wn = f.startTransition;
function Gn(e) {
    let {basename: t, children: n, initialEntries: r, initialIndex: i, future: a} = e
      , o = f.useRef();
    o.current ??= _({
        initialEntries: r,
        initialIndex: i,
        v5Compat: !0
    });
    let s = o.current
      , [c,l] = f.useState({
        action: s.action,
        location: s.location
    })
      , {v7_startTransition: u} = a || {}
      , d = f.useCallback(e => {
        u && Wn ? Wn( () => l(e)) : l(e)
    }
    , [l, u]);
    return f.useLayoutEffect( () => s.listen(d), [s, d]),
    f.useEffect( () => Un(a), [a]),
    f.createElement(Yn, {
        basename: t,
        children: n,
        location: c.location,
        navigationType: c.action,
        navigator: s,
        future: a
    })
}
function Kn(e) {
    let {to: t, replace: n, state: r, relative: i} = e;
    !tn() && b(!1);
    let {future: a, static: o} = f.useContext(V)
      , {matches: s} = f.useContext(Qt)
      , {pathname: c} = nn()
      , l = sn()
      , u = xe(t, R(s, a.v7_relativeSplatPath), c, i === `path`)
      , d = JSON.stringify(u);
    return f.useEffect( () => l(JSON.parse(d), {
        replace: n,
        state: r,
        relative: i
    }), [l, d, i, n, r]),
    null
}
function qn(e) {
    return dn(e.context)
}
function Jn(e) {
    b(!1)
}
function Yn(e) {
    let {basename: t=`/`, children: n=null, location: r, navigationType: i=h.Pop, navigator: a, static: o=!1, future: s} = e;
    tn() && b(!1);
    let c = t.replace(/^\/*/, `/`)
      , l = f.useMemo( () => ({
        basename: c,
        navigator: a,
        static: o,
        future: qt({
            v7_relativeSplatPath: !1
        }, s)
    }), [c, s, a, o]);
    typeof r == `string` && (r = E(r));
    let {pathname: u=`/`, search: d=``, hash: p=``, state: m=null, key: g=`default`} = r
      , _ = f.useMemo( () => {
        let e = me(u, c);
        return e == null ? null : {
            location: {
                pathname: e,
                search: d,
                hash: p,
                state: m,
                key: g
            },
            navigationType: i
        }
    }
    , [c, u, d, p, m, g, i]);
    return _ == null ? null : f.createElement(V.Provider, {
        value: l
    }, f.createElement(Zt.Provider, {
        children: n,
        value: _
    }))
}
function Xn(e) {
    let {children: t, location: n} = e;
    return mn(nr(t), n)
}
function Zn(e) {
    let {children: t, errorElement: n, resolve: r} = e;
    return f.createElement(er, {
        resolve: r,
        errorElement: n
    }, f.createElement(tr, null, t))
}
var Qn = (function(e) {
    return e[e.pending = 0] = `pending`,
    e[e.success = 1] = `success`,
    e[e.error = 2] = `error`,
    e
}
)(Qn || {})
  , $n = new Promise( () => {}
)
  , er = class extends f.Component {
    constructor(e) {
        super(e),
        this.state = {
            error: null
        }
    }
    static getDerivedStateFromError(e) {
        return {
            error: e
        }
    }
    componentDidCatch(e, t) {}
    render() {
        let {children: e, errorElement: t, resolve: n} = this.props
          , r = null
          , i = Qn.pending;
        if (!(n instanceof Promise))
            i = Qn.success,
            r = Promise.resolve(),
            Object.defineProperty(r, "_tracked", {
                get: () => !0
            }),
            Object.defineProperty(r, "_data", {
                get: () => n
            });
        else if (this.state.error) {
            i = Qn.error;
            let e = this.state.error;
            r = Promise.reject().catch( () => {}
            ),
            Object.defineProperty(r, "_tracked", {
                get: () => !0
            }),
            Object.defineProperty(r, "_error", {
                get: () => e
            })
        } else
            n._tracked ? (r = n,
            i = `_error`in r ? Qn.error : `_data`in r ? Qn.success : Qn.pending) : (i = Qn.pending,
            Object.defineProperty(n, "_tracked", {
                get: () => !0
            }),
            r = n.then(e => Object.defineProperty(n, "_data", {
                get: () => e
            }), e => Object.defineProperty(n, "_error", {
                get: () => e
            })));
        if (i === Qn.error && r._error instanceof De)
            throw $n;
        if (i === Qn.error && !t)
            throw r._error;
        if (i === Qn.error)
            return f.createElement(Xt.Provider, {
                value: r,
                children: t
            });
        if (i === Qn.success)
            return f.createElement(Xt.Provider, {
                value: r,
                children: e
            });
        throw r
    }
}
;
function tr(e) {
    let {children: t} = e
      , n = Fn()
      , r = typeof t == `function` ? t(n) : t;
    return f.createElement(f.Fragment, null, r)
}
function nr(e, t) {
    t === void 0 && (t = []);
    let n = [];
    return f.Children.forEach(e, (e, r) => {
        if (!f.isValidElement(e))
            return;
        let i = [...t, r];
        if (e.type === f.Fragment) {
            n.push.apply(n, nr(e.props.children, i));
            return
        }
        e.type !== Jn && b(!1),
        !(!e.props.index || !e.props.children) && b(!1);
        let a = {
            id: e.props.id || i.join(`-`),
            caseSensitive: e.props.caseSensitive,
            element: e.props.element,
            Component: e.props.Component,
            index: e.props.index,
            path: e.props.path,
            loader: e.props.loader,
            action: e.props.action,
            errorElement: e.props.errorElement,
            ErrorBoundary: e.props.ErrorBoundary,
            hasErrorBoundary: e.props.ErrorBoundary != null || e.props.errorElement != null,
            shouldRevalidate: e.props.shouldRevalidate,
            handle: e.props.handle,
            lazy: e.props.lazy
        };
        e.props.children && (a.children = nr(e.props.children, i)),
        n.push(a)
    }
    ),
    n
}
function rr(e) {
    return bn(e)
}
function ir(e) {
    let t = {
        hasErrorBoundary: e.ErrorBoundary != null || e.errorElement != null
    };
    return e.Component && Object.assign(t, {
        element: f.createElement(e.Component),
        Component: void 0
    }),
    e.HydrateFallback && Object.assign(t, {
        hydrateFallbackElement: f.createElement(e.HydrateFallback),
        HydrateFallback: void 0
    }),
    e.ErrorBoundary && Object.assign(t, {
        errorElement: f.createElement(e.ErrorBoundary),
        ErrorBoundary: void 0
    }),
    t
}
function ar(e, t) {
    return Ye({
        basename: t?.basename,
        future: qt({}, t?.future, {
            v7_prependBasename: !0
        }),
        history: _({
            initialEntries: t?.initialEntries,
            initialIndex: t?.initialIndex
        }),
        hydrationData: t?.hydrationData,
        routes: e,
        mapRouteProperties: ir,
        dataStrategy: t?.dataStrategy,
        patchRoutesOnNavigation: t?.patchRoutesOnNavigation
    }).initialize()
}
var or = t({
    AbortedDeferredError: () => De,
    Await: () => Zn,
    BrowserRouter: () => Hr,
    Form: () => Yr,
    HashRouter: () => Ur,
    Link: () => qr,
    MemoryRouter: () => Gn,
    NavLink: () => Jr,
    Navigate: () => Kn,
    NavigationType: () => h,
    Outlet: () => qn,
    Route: () => Jn,
    Router: () => Yn,
    RouterProvider: () => zr,
    Routes: () => Xn,
    ScrollRestoration: () => Xr,
    UNSAFE_DataRouterContext: () => Jt,
    UNSAFE_DataRouterStateContext: () => Yt,
    UNSAFE_ErrorResponseImpl: () => Fe,
    UNSAFE_FetchersContext: () => Mr,
    UNSAFE_LocationContext: () => Zt,
    UNSAFE_NavigationContext: () => V,
    UNSAFE_RouteContext: () => Qt,
    UNSAFE_ViewTransitionContext: () => jr,
    UNSAFE_useRouteId: () => Dn,
    UNSAFE_useScrollRestoration: () => di,
    createBrowserRouter: () => Dr,
    createHashRouter: () => Or,
    createMemoryRouter: () => ar,
    createPath: () => T,
    createRoutesFromChildren: () => nr,
    createRoutesFromElements: () => nr,
    createSearchParams: () => gr,
    defer: () => je,
    generatePath: () => ue,
    isRouteErrorResponse: () => Ie,
    json: () => Ee,
    matchPath: () => de,
    matchRoutes: () => M,
    parsePath: () => E,
    redirect: () => Me,
    redirectDocument: () => Ne,
    renderMatches: () => rr,
    replace: () => Pe,
    resolvePath: () => _e,
    unstable_HistoryRouter: () => Wr,
    unstable_usePrompt: () => mi,
    useActionData: () => Nn,
    useAsyncError: () => In,
    useAsyncValue: () => Fn,
    useBeforeUnload: () => fi,
    useBlocker: () => Rn,
    useFetcher: () => si,
    useFetchers: () => ci,
    useFormAction: () => oi,
    useHref: () => en,
    useInRouterContext: () => tn,
    useLinkClickHandler: () => ti,
    useLoaderData: () => jn,
    useLocation: () => nn,
    useMatch: () => an,
    useMatches: () => An,
    useNavigate: () => sn,
    useNavigation: () => On,
    useNavigationType: () => rn,
    useOutlet: () => dn,
    useOutletContext: () => un,
    useParams: () => fn,
    useResolvedPath: () => pn,
    useRevalidator: () => kn,
    useRouteError: () => Pn,
    useRouteLoaderData: () => Mn,
    useRoutes: () => mn,
    useSearchParams: () => ni,
    useSubmit: () => U,
    useViewTransitionState: () => hi
});
function H() {
    return H = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    H.apply(this, arguments)
}
function sr(e, t) {
    if (e == null)
        return {};
    var n = {}, r = Object.keys(e), i, a;
    for (a = 0; a < r.length; a++)
        i = r[a],
        !(t.indexOf(i) >= 0) && (n[i] = e[i]);
    return n
}
var cr = `get`
  , lr = `application/x-www-form-urlencoded`;
function ur(e) {
    return e != null && typeof e.tagName == `string`
}
function dr(e) {
    return ur(e) && e.tagName.toLowerCase() === `button`
}
function fr(e) {
    return ur(e) && e.tagName.toLowerCase() === `form`
}
function pr(e) {
    return ur(e) && e.tagName.toLowerCase() === `input`
}
function mr(e) {
    return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey)
}
function hr(e, t) {
    return e.button === 0 && (!t || t === `_self`) && !mr(e)
}
function gr(e) {
    return e === void 0 && (e = ``),
    new URLSearchParams(typeof e == `string` || Array.isArray(e) || e instanceof URLSearchParams ? e : Object.keys(e).reduce( (t, n) => {
        let r = e[n];
        return t.concat(Array.isArray(r) ? r.map(e => [n, e]) : [[n, r]])
    }
    , []))
}
function _r(e, t) {
    let n = gr(e);
    return t && t.forEach( (e, r) => {
        n.has(r) || t.getAll(r).forEach(e => {
            n.append(r, e)
        }
        )
    }
    ),
    n
}
var vr = null;
function yr() {
    if (vr === null)
        try {
            new FormData(document.createElement(`form`),0),
            vr = !1
        } catch {
            vr = !0
        }
    return vr
}
var br = new Set([`application/x-www-form-urlencoded`, `multipart/form-data`, `text/plain`]);
function xr(e) {
    return e != null && !br.has(e) ? null : e
}
function Sr(e, t) {
    let n, r, i, a, o;
    if (fr(e)) {
        let o = e.getAttribute(`action`);
        r = o ? me(o, t) : null,
        n = e.getAttribute(`method`) || cr,
        i = xr(e.getAttribute(`enctype`)) || lr,
        a = new FormData(e)
    } else if (dr(e) || pr(e) && (e.type === `submit` || e.type === `image`)) {
        let o = e.form;
        if (o == null)
            throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);
        let s = e.getAttribute(`formaction`) || o.getAttribute(`action`);
        if (r = s ? me(s, t) : null,
        n = e.getAttribute(`formmethod`) || o.getAttribute(`method`) || cr,
        i = xr(e.getAttribute(`formenctype`)) || xr(o.getAttribute(`enctype`)) || lr,
        a = new FormData(o,e),
        !yr()) {
            let {name: t, type: n, value: r} = e;
            if (n === `image`) {
                let e = t ? t + `.` : ``;
                a.append(e + `x`, `0`),
                a.append(e + `y`, `0`)
            } else
                t && a.append(t, r)
        }
    } else if (ur(e))
        throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);
    else
        n = cr,
        r = null,
        i = lr,
        o = e;
    return a && i === `text/plain` && (o = a,
    a = void 0),
    {
        action: r,
        method: n.toLowerCase(),
        encType: i,
        formData: a,
        body: o
    }
}
var Cr = [`onClick`, `relative`, `reloadDocument`, `replace`, `state`, `target`, `to`, `preventScrollReset`, `viewTransition`]
  , wr = [`aria-current`, `caseSensitive`, `className`, `end`, `style`, `to`, `viewTransition`, `children`]
  , Tr = [`fetcherKey`, `navigate`, `reloadDocument`, `replace`, `state`, `method`, `action`, `onSubmit`, `relative`, `preventScrollReset`, `viewTransition`]
  , Er = `6`;
try {
    window.__reactRouterVersion = Er
} catch {}
function Dr(e, t) {
    return Ye({
        basename: t?.basename,
        future: H({}, t?.future, {
            v7_prependBasename: !0
        }),
        history: v({
            window: t?.window
        }),
        hydrationData: t?.hydrationData || kr(),
        routes: e,
        mapRouteProperties: ir,
        dataStrategy: t?.dataStrategy,
        patchRoutesOnNavigation: t?.patchRoutesOnNavigation,
        window: t?.window
    }).initialize()
}
function Or(e, t) {
    return Ye({
        basename: t?.basename,
        future: H({}, t?.future, {
            v7_prependBasename: !0
        }),
        history: y({
            window: t?.window
        }),
        hydrationData: t?.hydrationData || kr(),
        routes: e,
        mapRouteProperties: ir,
        dataStrategy: t?.dataStrategy,
        patchRoutesOnNavigation: t?.patchRoutesOnNavigation,
        window: t?.window
    }).initialize()
}
function kr() {
    let e = window?.__staticRouterHydrationData;
    return e && e.errors && (e = H({}, e, {
        errors: Ar(e.errors)
    })),
    e
}
function Ar(e) {
    if (!e)
        return null;
    let t = Object.entries(e)
      , n = {};
    for (let[e,r] of t)
        if (r && r.__type === `RouteErrorResponse`)
            n[e] = new Fe(r.status,r.statusText,r.data,r.internal === !0);
        else if (r && r.__type === `Error`) {
            if (r.__subType) {
                let t = window[r.__subType];
                if (typeof t == `function`)
                    try {
                        let i = new t(r.message);
                        i.stack = ``,
                        n[e] = i
                    } catch {}
            }
            if (n[e] == null) {
                let t = Error(r.message);
                t.stack = ``,
                n[e] = t
            }
        } else
            n[e] = r;
    return n
}
var jr = f.createContext({
    isTransitioning: !1
})
  , Mr = f.createContext(new Map)
  , Nr = f.startTransition
  , Pr = p.flushSync
  , Fr = f.useId;
function Ir(e) {
    Nr ? Nr(e) : e()
}
function Lr(e) {
    Pr ? Pr(e) : e()
}
var Rr = class {
    constructor() {
        this.status = `pending`,
        this.promise = new Promise( (e, t) => {
            this.resolve = t => {
                this.status === `pending` && (this.status = `resolved`,
                e(t))
            }
            ,
            this.reject = e => {
                this.status === `pending` && (this.status = `rejected`,
                t(e))
            }
        }
        )
    }
}
;
function zr(e) {
    let {fallbackElement: t, router: n, future: r} = e
      , [i,a] = f.useState(n.state)
      , [o,s] = f.useState()
      , [c,l] = f.useState({
        isTransitioning: !1
    })
      , [u,d] = f.useState()
      , [p,m] = f.useState()
      , [h,g] = f.useState()
      , _ = f.useRef(new Map)
      , {v7_startTransition: v} = r || {}
      , y = f.useCallback(e => {
        v ? Ir(e) : e()
    }
    , [v])
      , b = f.useCallback( (e, t) => {
        let {deletedFetchers: r, flushSync: i, viewTransitionOpts: o} = t;
        e.fetchers.forEach( (e, t) => {
            e.data !== void 0 && _.current.set(t, e.data)
        }
        ),
        r.forEach(e => _.current.delete(e));
        let c = n.window == null || n.window.document == null || typeof n.window.document.startViewTransition != `function`;
        if (!o || c) {
            i ? Lr( () => a(e)) : y( () => a(e));
            return
        }
        if (i) {
            Lr( () => {
                p && (u && u.resolve(),
                p.skipTransition()),
                l({
                    isTransitioning: !0,
                    flushSync: !0,
                    currentLocation: o.currentLocation,
                    nextLocation: o.nextLocation
                })
            }
            );
            let t = n.window.document.startViewTransition( () => {
                Lr( () => a(e))
            }
            );
            t.finished.finally( () => {
                Lr( () => {
                    d(void 0),
                    m(void 0),
                    s(void 0),
                    l({
                        isTransitioning: !1
                    })
                }
                )
            }
            ),
            Lr( () => m(t));
            return
        }
        p ? (u && u.resolve(),
        p.skipTransition(),
        g({
            state: e,
            currentLocation: o.currentLocation,
            nextLocation: o.nextLocation
        })) : (s(e),
        l({
            isTransitioning: !0,
            flushSync: !1,
            currentLocation: o.currentLocation,
            nextLocation: o.nextLocation
        }))
    }
    , [n.window, p, u, _, y]);
    f.useLayoutEffect( () => n.subscribe(b), [n, b]),
    f.useEffect( () => {
        c.isTransitioning && !c.flushSync && d(new Rr)
    }
    , [c]),
    f.useEffect( () => {
        if (u && o && n.window) {
            let e = o
              , t = u.promise
              , r = n.window.document.startViewTransition(async () => {
                y( () => a(e)),
                await t
            }
            );
            r.finished.finally( () => {
                d(void 0),
                m(void 0),
                s(void 0),
                l({
                    isTransitioning: !1
                })
            }
            ),
            m(r)
        }
    }
    , [y, o, u, n.window]),
    f.useEffect( () => {
        u && o && i.location.key === o.location.key && u.resolve()
    }
    , [u, p, i.location, o]),
    f.useEffect( () => {
        !c.isTransitioning && h && (s(h.state),
        l({
            isTransitioning: !0,
            flushSync: !1,
            currentLocation: h.currentLocation,
            nextLocation: h.nextLocation
        }),
        g(void 0))
    }
    , [c.isTransitioning, h]),
    f.useEffect( () => {}
    , []);
    let x = f.useMemo( () => ({
        createHref: n.createHref,
        encodeLocation: n.encodeLocation,
        go: e => n.navigate(e),
        push: (e, t, r) => n.navigate(e, {
            state: t,
            preventScrollReset: r?.preventScrollReset
        }),
        replace: (e, t, r) => n.navigate(e, {
            replace: !0,
            state: t,
            preventScrollReset: r?.preventScrollReset
        })
    }), [n])
      , S = n.basename || `/`
      , C = f.useMemo( () => ({
        router: n,
        navigator: x,
        static: !1,
        basename: S
    }), [n, x, S])
      , w = f.useMemo( () => ({
        v7_relativeSplatPath: n.future.v7_relativeSplatPath
    }), [n.future.v7_relativeSplatPath]);
    return f.useEffect( () => Un(r, n.future), [r, n.future]),
    f.createElement(f.Fragment, null, f.createElement(Jt.Provider, {
        value: C
    }, f.createElement(Yt.Provider, {
        value: i
    }, f.createElement(Mr.Provider, {
        value: _.current
    }, f.createElement(jr.Provider, {
        value: c
    }, f.createElement(Yn, {
        basename: S,
        location: i.location,
        navigationType: i.historyAction,
        navigator: x,
        future: w
    }, i.initialized || n.future.v7_partialHydration ? f.createElement(Br, {
        routes: n.routes,
        future: n.future,
        state: i
    }) : t))))), null)
}
var Br = f.memo(Vr);
function Vr(e) {
    let {routes: t, future: n, state: r} = e;
    return hn(t, void 0, r, n)
}
function Hr(e) {
    let {basename: t, children: n, future: r, window: i} = e
      , a = f.useRef();
    a.current ??= v({
        window: i,
        v5Compat: !0
    });
    let o = a.current
      , [s,c] = f.useState({
        action: o.action,
        location: o.location
    })
      , {v7_startTransition: l} = r || {}
      , u = f.useCallback(e => {
        l && Nr ? Nr( () => c(e)) : c(e)
    }
    , [c, l]);
    return f.useLayoutEffect( () => o.listen(u), [o, u]),
    f.useEffect( () => Un(r), [r]),
    f.createElement(Yn, {
        basename: t,
        children: n,
        location: s.location,
        navigationType: s.action,
        navigator: o,
        future: r
    })
}
function Ur(e) {
    let {basename: t, children: n, future: r, window: i} = e
      , a = f.useRef();
    a.current ??= y({
        window: i,
        v5Compat: !0
    });
    let o = a.current
      , [s,c] = f.useState({
        action: o.action,
        location: o.location
    })
      , {v7_startTransition: l} = r || {}
      , u = f.useCallback(e => {
        l && Nr ? Nr( () => c(e)) : c(e)
    }
    , [c, l]);
    return f.useLayoutEffect( () => o.listen(u), [o, u]),
    f.useEffect( () => Un(r), [r]),
    f.createElement(Yn, {
        basename: t,
        children: n,
        location: s.location,
        navigationType: s.action,
        navigator: o,
        future: r
    })
}
function Wr(e) {
    let {basename: t, children: n, future: r, history: i} = e
      , [a,o] = f.useState({
        action: i.action,
        location: i.location
    })
      , {v7_startTransition: s} = r || {}
      , c = f.useCallback(e => {
        s && Nr ? Nr( () => o(e)) : o(e)
    }
    , [o, s]);
    return f.useLayoutEffect( () => i.listen(c), [i, c]),
    f.useEffect( () => Un(r), [r]),
    f.createElement(Yn, {
        basename: t,
        children: n,
        location: a.location,
        navigationType: a.action,
        navigator: i,
        future: r
    })
}
var Gr = typeof window < `u` && window.document !== void 0 && window.document.createElement !== void 0
  , Kr = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
  , qr = f.forwardRef(function(e, t) {
    let {onClick: n, relative: r, reloadDocument: i, replace: a, state: o, target: s, to: c, preventScrollReset: l, viewTransition: u} = e, d = sr(e, Cr), {basename: p} = f.useContext(V), m, h = !1;
    if (typeof c == `string` && Kr.test(c) && (m = c,
    Gr))
        try {
            let e = new URL(window.location.href)
              , t = c.startsWith(`//`) ? new URL(e.protocol + c) : new URL(c)
              , n = me(t.pathname, p);
            t.origin === e.origin && n != null ? c = n + t.search + t.hash : h = !0
        } catch {}
    let g = en(c, {
        relative: r
    })
      , _ = ti(c, {
        replace: a,
        state: o,
        target: s,
        preventScrollReset: l,
        relative: r,
        viewTransition: u
    });
    function v(e) {
        n && n(e),
        e.defaultPrevented || _(e)
    }
    return f.createElement(`a`, H({}, d, {
        href: m || g,
        onClick: h || i ? n : v,
        ref: t,
        target: s
    }))
})
  , Jr = f.forwardRef(function(e, t) {
    let {"aria-current": n=`page`, caseSensitive: r=!1, className: i=``, end: a=!1, style: o, to: s, viewTransition: c, children: l} = e
      , u = sr(e, wr)
      , d = pn(s, {
        relative: u.relative
    })
      , p = nn()
      , m = f.useContext(Yt)
      , {navigator: h, basename: g} = f.useContext(V)
      , _ = m != null && hi(d) && c === !0
      , v = h.encodeLocation ? h.encodeLocation(d).pathname : d.pathname
      , y = p.pathname
      , b = m && m.navigation && m.navigation.location ? m.navigation.location.pathname : null;
    r || (y = y.toLowerCase(),
    b = b ? b.toLowerCase() : null,
    v = v.toLowerCase()),
    b && g && (b = me(b, g) || b);
    let x = v !== `/` && v.endsWith(`/`) ? v.length - 1 : v.length, S = y === v || !a && y.startsWith(v) && y.charAt(x) === `/`, C = b != null && (b === v || !a && b.startsWith(v) && b.charAt(v.length) === `/`), w = {
        isActive: S,
        isPending: C,
        isTransitioning: _
    }, T = S ? n : void 0, E;
    E = typeof i == `function` ? i(w) : [i, S ? `active` : null, C ? `pending` : null, _ ? `transitioning` : null].filter(Boolean).join(` `);
    let D = typeof o == `function` ? o(w) : o;
    return f.createElement(qr, H({}, u, {
        "aria-current": T,
        className: E,
        ref: t,
        style: D,
        to: s,
        viewTransition: c
    }), typeof l == `function` ? l(w) : l)
})
  , Yr = f.forwardRef( (e, t) => {
    let {fetcherKey: n, navigate: r, reloadDocument: i, replace: a, state: o, method: s=cr, action: c, onSubmit: l, relative: u, preventScrollReset: d, viewTransition: p} = e
      , m = sr(e, Tr)
      , h = U()
      , g = oi(c, {
        relative: u
    })
      , _ = s.toLowerCase() === `get` ? `get` : `post`;
    return f.createElement(`form`, H({
        ref: t,
        method: _,
        action: g,
        onSubmit: i ? l : e => {
            if (l && l(e),
            e.defaultPrevented)
                return;
            e.preventDefault();
            let t = e.nativeEvent.submitter
              , i = t?.getAttribute(`formmethod`) || s;
            h(t || e.currentTarget, {
                fetcherKey: n,
                method: i,
                navigate: r,
                replace: a,
                state: o,
                relative: u,
                preventScrollReset: d,
                viewTransition: p
            })
        }
    }, m))
}
);
function Xr(e) {
    let {getKey: t, storageKey: n} = e;
    return di({
        getKey: t,
        storageKey: n
    }),
    null
}
var Zr;
(function(e) {
    e.UseScrollRestoration = `useScrollRestoration`,
    e.UseSubmit = `useSubmit`,
    e.UseSubmitFetcher = `useSubmitFetcher`,
    e.UseFetcher = `useFetcher`,
    e.useViewTransitionState = `useViewTransitionState`
}
)(Zr ||= {});
var Qr;
(function(e) {
    e.UseFetcher = `useFetcher`,
    e.UseFetchers = `useFetchers`,
    e.UseScrollRestoration = `useScrollRestoration`
}
)(Qr ||= {});
function $r(e) {
    let t = f.useContext(Jt);
    return !t && b(!1),
    t
}
function ei(e) {
    let t = f.useContext(Yt);
    return !t && b(!1),
    t
}
function ti(e, t) {
    let {target: n, replace: r, state: i, preventScrollReset: a, relative: o, viewTransition: s} = t === void 0 ? {} : t
      , c = sn()
      , l = nn()
      , u = pn(e, {
        relative: o
    });
    return f.useCallback(t => {
        hr(t, n) && (t.preventDefault(),
        c(e, {
            replace: r === void 0 ? T(l) === T(u) : r,
            state: i,
            preventScrollReset: a,
            relative: o,
            viewTransition: s
        }))
    }
    , [l, c, u, r, i, n, e, a, o, s])
}
function ni(e) {
    let t = f.useRef(gr(e))
      , n = f.useRef(!1)
      , r = nn()
      , i = f.useMemo( () => _r(r.search, n.current ? null : t.current), [r.search])
      , a = sn();
    return [i, f.useCallback( (e, t) => {
        let r = gr(typeof e == `function` ? e(i) : e);
        n.current = !0,
        a(`?` + r, t)
    }
    , [a, i])]
}
function ri() {
    if (typeof document > `u`)
        throw Error("You are calling submit during the server render. Try calling submit within a `useEffect` or callback instead.")
}
var ii = 0
  , ai = () => `__` + String(++ii) + `__`;
function U() {
    let {router: e} = $r(Zr.UseSubmit)
      , {basename: t} = f.useContext(V)
      , n = Dn();
    return f.useCallback(function(r, i) {
        i === void 0 && (i = {}),
        ri();
        let {action: a, method: o, encType: s, formData: c, body: l} = Sr(r, t);
        if (i.navigate === !1) {
            let t = i.fetcherKey || ai();
            e.fetch(t, n, i.action || a, {
                preventScrollReset: i.preventScrollReset,
                formData: c,
                body: l,
                formMethod: i.method || o,
                formEncType: i.encType || s,
                flushSync: i.flushSync
            })
        } else
            e.navigate(i.action || a, {
                preventScrollReset: i.preventScrollReset,
                formData: c,
                body: l,
                formMethod: i.method || o,
                formEncType: i.encType || s,
                replace: i.replace,
                state: i.state,
                fromRouteId: n,
                flushSync: i.flushSync,
                viewTransition: i.viewTransition
            })
    }, [e, t, n])
}
function oi(e, t) {
    let {relative: n} = t === void 0 ? {} : t
      , {basename: r} = f.useContext(V)
      , i = f.useContext(Qt);
    !i && b(!1);
    let[a] = i.matches.slice(-1)
      , o = H({}, pn(e || `.`, {
        relative: n
    }))
      , s = nn();
    if (e == null) {
        o.search = s.search;
        let e = new URLSearchParams(o.search)
          , t = e.getAll(`index`);
        if (t.some(e => e === ``)) {
            e.delete(`index`),
            t.filter(e => e).forEach(t => e.append(`index`, t));
            let n = e.toString();
            o.search = n ? `?` + n : ``
        }
    }
    return (!e || e === `.`) && a.route.index && (o.search = o.search ? o.search.replace(/^\?/, `?index&`) : `?index`),
    r !== `/` && (o.pathname = o.pathname === `/` ? r : Se([r, o.pathname])),
    T(o)
}
function si(e) {
    let {key: t} = e === void 0 ? {} : e
      , {router: n} = $r(Zr.UseFetcher)
      , r = ei(Qr.UseFetcher)
      , i = f.useContext(Mr)
      , a = f.useContext(Qt)
      , o = a.matches[a.matches.length - 1]?.route.id;
    !i && b(!1),
    !a && b(!1),
    o ?? b(!1);
    let s = Fr ? Fr() : ``
      , [c,l] = f.useState(t || s);
    t && t !== c ? l(t) : c || l(ai()),
    f.useEffect( () => (n.getFetcher(c),
    () => {
        n.deleteFetcher(c)
    }
    ), [n, c]);
    let u = f.useCallback( (e, t) => {
        !o && b(!1),
        n.fetch(c, o, e, t)
    }
    , [c, o, n])
      , d = U()
      , p = f.useCallback( (e, t) => {
        d(e, H({}, t, {
            navigate: !1,
            fetcherKey: c
        }))
    }
    , [c, d])
      , m = f.useMemo( () => f.forwardRef( (e, t) => f.createElement(Yr, H({}, e, {
        navigate: !1,
        fetcherKey: c,
        ref: t
    }))), [c])
      , h = r.fetchers.get(c) || We
      , g = i.get(c);
    return f.useMemo( () => H({
        Form: m,
        submit: p,
        load: u
    }, h, {
        data: g
    }), [m, p, u, h, g])
}
function ci() {
    let e = ei(Qr.UseFetchers);
    return Array.from(e.fetchers.entries()).map(e => {
        let[t,n] = e;
        return H({}, n, {
            key: t
        })
    }
    )
}
var li = `react-router-scroll-positions`
  , ui = {};
function di(e) {
    let {getKey: t, storageKey: n} = e === void 0 ? {} : e
      , {router: r} = $r(Zr.UseScrollRestoration)
      , {restoreScrollPosition: i, preventScrollReset: a} = ei(Qr.UseScrollRestoration)
      , {basename: o} = f.useContext(V)
      , s = nn()
      , c = An()
      , l = On();
    f.useEffect( () => (window.history.scrollRestoration = `manual`,
    () => {
        window.history.scrollRestoration = `auto`
    }
    ), []),
    pi(f.useCallback( () => {
        if (l.state === `idle`) {
            let e = (t ? t(s, c) : null) || s.key;
            ui[e] = window.scrollY
        }
        try {
            sessionStorage.setItem(n || li, JSON.stringify(ui))
        } catch {}
        window.history.scrollRestoration = `auto`
    }
    , [n, t, l.state, s, c])),
    typeof document < `u` && (f.useLayoutEffect( () => {
        try {
            let e = sessionStorage.getItem(n || li);
            e && (ui = JSON.parse(e))
        } catch {}
    }
    , [n]),
    f.useLayoutEffect( () => {
        let e = t && o !== `/` ? (e, n) => t(H({}, e, {
            pathname: me(e.pathname, o) || e.pathname
        }), n) : t
          , n = r?.enableScrollRestoration(ui, () => window.scrollY, e);
        return () => n && n()
    }
    , [r, o, t]),
    f.useLayoutEffect( () => {
        if (i !== !1) {
            if (typeof i == `number`) {
                window.scrollTo(0, i);
                return
            }
            if (s.hash) {
                let e = document.getElementById(decodeURIComponent(s.hash.slice(1)));
                if (e) {
                    e.scrollIntoView();
                    return
                }
            }
            a !== !0 && window.scrollTo(0, 0)
        }
    }
    , [s, i, a]))
}
function fi(e, t) {
    let {capture: n} = t || {};
    f.useEffect( () => {
        let t = n == null ? void 0 : {
            capture: n
        };
        return window.addEventListener(`beforeunload`, e, t),
        () => {
            window.removeEventListener(`beforeunload`, e, t)
        }
    }
    , [e, n])
}
function pi(e, t) {
    let {capture: n} = t || {};
    f.useEffect( () => {
        let t = n == null ? void 0 : {
            capture: n
        };
        return window.addEventListener(`pagehide`, e, t),
        () => {
            window.removeEventListener(`pagehide`, e, t)
        }
    }
    , [e, n])
}
function mi(e) {
    let {when: t, message: n} = e
      , r = Rn(t);
    f.useEffect( () => {
        r.state === `blocked` && (window.confirm(n) ? setTimeout(r.proceed, 0) : r.reset())
    }
    , [r, n]),
    f.useEffect( () => {
        r.state === `blocked` && !t && r.reset()
    }
    , [r, t])
}
function hi(e, t) {
    t === void 0 && (t = {});
    let n = f.useContext(jr);
    n ?? b(!1);
    let {basename: r} = $r(Zr.useViewTransitionState)
      , i = pn(e, {
        relative: t.relative
    });
    if (!n.isTransitioning)
        return !1;
    let a = me(n.currentLocation.pathname, r) || n.currentLocation.pathname
      , o = me(n.nextLocation.pathname, r) || n.nextLocation.pathname;
    return de(i.pathname, o) != null || de(i.pathname, a) != null
}
var gi = n((e => {
    var t = i()
      , n = c()
      , r = Object.assign;
    function a(e) {
        var t = e.keyCode;
        return `charCode`in e ? (e = e.charCode,
        e === 0 && t === 13 && (e = 13)) : e = t,
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
    }
    function o() {
        return !0
    }
    function s() {
        return !1
    }
    function l(e) {
        function t(t, n, r, i, a) {
            for (var c in this._reactName = t,
            this._targetInst = r,
            this.type = n,
            this.nativeEvent = i,
            this.target = a,
            this.currentTarget = null,
            e)
                e.hasOwnProperty(c) && (t = e[c],
                this[c] = t ? t(i) : i[c]);
            return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? o : s,
            this.isPropagationStopped = s,
            this
        }
        return r(t.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var e = this.nativeEvent;
                e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != `unknown` && (e.returnValue = !1),
                this.isDefaultPrevented = o)
            },
            stopPropagation: function() {
                var e = this.nativeEvent;
                e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != `unknown` && (e.cancelBubble = !0),
                this.isPropagationStopped = o)
            },
            persist: function() {},
            isPersistent: o
        }),
        t
    }
    var u = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(e) {
            return e.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    }
      , d = l(u)
      , f = r({}, u, {
        view: 0,
        detail: 0
    });
    l(f);
    var p, m, h, g = r({}, f, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: x,
        button: 0,
        buttons: 0,
        relatedTarget: function(e) {
            return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
        },
        movementX: function(e) {
            return `movementX`in e ? e.movementX : (e !== h && (h && e.type === `mousemove` ? (p = e.screenX - h.screenX,
            m = e.screenY - h.screenY) : m = p = 0,
            h = e),
            p)
        },
        movementY: function(e) {
            return `movementY`in e ? e.movementY : m
        }
    });
    l(g),
    l(r({}, g, {
        dataTransfer: 0
    })),
    l(r({}, f, {
        relatedTarget: 0
    })),
    l(r({}, u, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    })),
    l(r({}, u, {
        clipboardData: function(e) {
            return `clipboardData`in e ? e.clipboardData : window.clipboardData
        }
    })),
    l(r({}, u, {
        data: 0
    }));
    var _ = {
        Esc: `Escape`,
        Spacebar: ` `,
        Left: `ArrowLeft`,
        Up: `ArrowUp`,
        Right: `ArrowRight`,
        Down: `ArrowDown`,
        Del: `Delete`,
        Win: `OS`,
        Menu: `ContextMenu`,
        Apps: `ContextMenu`,
        Scroll: `ScrollLock`,
        MozPrintableKey: `Unidentified`
    }
      , v = {
        8: `Backspace`,
        9: `Tab`,
        12: `Clear`,
        13: `Enter`,
        16: `Shift`,
        17: `Control`,
        18: `Alt`,
        19: `Pause`,
        20: `CapsLock`,
        27: `Escape`,
        32: ` `,
        33: `PageUp`,
        34: `PageDown`,
        35: `End`,
        36: `Home`,
        37: `ArrowLeft`,
        38: `ArrowUp`,
        39: `ArrowRight`,
        40: `ArrowDown`,
        45: `Insert`,
        46: `Delete`,
        112: `F1`,
        113: `F2`,
        114: `F3`,
        115: `F4`,
        116: `F5`,
        117: `F6`,
        118: `F7`,
        119: `F8`,
        120: `F9`,
        121: `F10`,
        122: `F11`,
        123: `F12`,
        144: `NumLock`,
        145: `ScrollLock`,
        224: `Meta`
    }
      , y = {
        Alt: `altKey`,
        Control: `ctrlKey`,
        Meta: `metaKey`,
        Shift: `shiftKey`
    };
    function b(e) {
        var t = this.nativeEvent;
        return t.getModifierState ? t.getModifierState(e) : (e = y[e]) ? !!t[e] : !1
    }
    function x() {
        return b
    }
    l(r({}, f, {
        key: function(e) {
            if (e.key) {
                var t = _[e.key] || e.key;
                if (t !== `Unidentified`)
                    return t
            }
            return e.type === `keypress` ? (e = a(e),
            e === 13 ? `Enter` : String.fromCharCode(e)) : e.type === `keydown` || e.type === `keyup` ? v[e.keyCode] || `Unidentified` : ``
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: x,
        charCode: function(e) {
            return e.type === `keypress` ? a(e) : 0
        },
        keyCode: function(e) {
            return e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0
        },
        which: function(e) {
            return e.type === `keypress` ? a(e) : e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0
        }
    })),
    l(r({}, g, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
    })),
    l(r({}, f, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: x
    })),
    l(r({}, u, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    })),
    l(r({}, g, {
        deltaX: function(e) {
            return `deltaX`in e ? e.deltaX : `wheelDeltaX`in e ? -e.wheelDeltaX : 0
        },
        deltaY: function(e) {
            return `deltaY`in e ? e.deltaY : `wheelDeltaY`in e ? -e.wheelDeltaY : `wheelDelta`in e ? -e.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    }));
    function S(e, t, n, r, i, a, o, s, c) {
        var l = Array.prototype.slice.call(arguments, 3);
        try {
            t.apply(n, l)
        } catch (e) {
            this.onError(e)
        }
    }
    var C = !1
      , w = null
      , T = !1
      , E = null
      , D = {
        onError: function(e) {
            C = !0,
            w = e
        }
    };
    function O(e, t, n, r, i, a, o, s, c) {
        C = !1,
        w = null,
        S.apply(D, arguments)
    }
    function k(e, t, n, r, i, a, o, s, c) {
        if (O.apply(this, arguments),
        C) {
            if (C) {
                var l = w;
                C = !1,
                w = null
            } else
                throw Error(`clearCaughtError was called but no error was captured. This error is likely caused by a bug in React. Please file an issue.`);
            T || (T = !0,
            E = l)
        }
    }
    var A = Array.isArray
      , j = n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.Events
      , M = j[0]
      , ee = j[1]
      , N = j[2]
      , P = j[3]
      , F = j[4]
      , te = t.unstable_act;
    function ne() {}
    function I(e) {
        return !(!e || e.nodeType !== 1 || !e.tagName)
    }
    function re(e) {
        return I(e) ? !1 : e != null && typeof e.render == `function` && typeof e.setState == `function`
    }
    function ie(e, t, n) {
        var r = e.type || `unknown-event`;
        e.currentTarget = ee(n),
        k(r, t, void 0, e),
        e.currentTarget = null
    }
    function ae(e, t, n) {
        for (var r = []; e; ) {
            r.push(e);
            do
                e = e.return;
            while (e && e.tag !== 5);
            e ||= null
        }
        for (e = r.length; 0 < e--; )
            t(r[e], `captured`, n);
        for (e = 0; e < r.length; e++)
            t(r[e], `bubbled`, n)
    }
    function oe(e, t) {
        var n = e.stateNode;
        if (!n)
            return null;
        var r = N(n);
        if (!r)
            return null;
        n = r[t];
        a: switch (t) {
        case `onClick`:
        case `onClickCapture`:
        case `onDoubleClick`:
        case `onDoubleClickCapture`:
        case `onMouseDown`:
        case `onMouseDownCapture`:
        case `onMouseMove`:
        case `onMouseMoveCapture`:
        case `onMouseUp`:
        case `onMouseUpCapture`:
        case `onMouseEnter`:
            (r = !r.disabled) || (e = e.type,
            r = !(e === `button` || e === `input` || e === `select` || e === `textarea`)),
            e = !r;
            break a;
        default:
            e = !1
        }
        if (e)
            return null;
        if (n && typeof n != `function`)
            throw Error("Expected `" + t + "` listener to be a function, instead got a value of `" + typeof n + "` type.");
        return n
    }
    function L(e, t, n) {
        e && n && n._reactName && (t = oe(e, n._reactName)) && (n._dispatchListeners ??= [],
        n._dispatchInstances ??= [],
        n._dispatchListeners.push(t),
        n._dispatchInstances.push(e))
    }
    function se(e, t, n) {
        var r = n._reactName;
        t === `captured` && (r += `Capture`),
        (t = oe(e, r)) && (n._dispatchListeners ??= [],
        n._dispatchInstances ??= [],
        n._dispatchListeners.push(t),
        n._dispatchInstances.push(e))
    }
    var ce = {}
      , le = new Set([`mouseEnter`, `mouseLeave`, `pointerEnter`, `pointerLeave`]);
    function ue(e) {
        return function(i, a) {
            if (t.isValidElement(i))
                throw Error(`TestUtils.Simulate expected a DOM node as the first argument but received a React element. Pass the DOM node you wish to simulate the event on instead. Note that TestUtils.Simulate will not work if you are using shallow rendering.`);
            if (re(i))
                throw Error(`TestUtils.Simulate expected a DOM node as the first argument but received a component instance. Pass the DOM node you wish to simulate the event on instead.`);
            var o = `on` + e[0].toUpperCase() + e.slice(1)
              , s = new ne;
            s.target = i,
            s.type = e.toLowerCase();
            var c = M(i)
              , l = new d(o,s.type,c,s,i);
            l.persist(),
            r(l, a),
            le.has(e) ? l && l._reactName && L(l._targetInst, null, l) : l && l._reactName && ae(l._targetInst, se, l),
            n.unstable_batchedUpdates(function() {
                if (P(i),
                l) {
                    var e = l._dispatchListeners
                      , t = l._dispatchInstances;
                    if (A(e))
                        for (var n = 0; n < e.length && !l.isPropagationStopped(); n++)
                            ie(l, e[n], t[n]);
                    else
                        e && ie(l, e, t);
                    l._dispatchListeners = null,
                    l._dispatchInstances = null,
                    l.isPersistent() || l.constructor.release(l)
                }
                if (T)
                    throw e = E,
                    T = !1,
                    E = null,
                    e
            }),
            F()
        }
    }
    `blur cancel click close contextMenu copy cut auxClick doubleClick dragEnd dragStart drop focus input invalid keyDown keyPress keyUp mouseDown mouseUp paste pause play pointerCancel pointerDown pointerUp rateChange reset resize seeked submit touchCancel touchEnd touchStart volumeChange drag dragEnter dragExit dragLeave dragOver mouseMove mouseOut mouseOver pointerMove pointerOut pointerOver scroll toggle touchMove wheel abort animationEnd animationIteration animationStart canPlay canPlayThrough durationChange emptied encrypted ended error gotPointerCapture load loadedData loadedMetadata loadStart lostPointerCapture playing progress seeking stalled suspend timeUpdate transitionEnd waiting mouseEnter mouseLeave pointerEnter pointerLeave change select beforeInput compositionEnd compositionStart compositionUpdate`.split(` `).forEach(function(e) {
        ce[e] = ue(e)
    }),
    e.act = te
}
))
  , _i = n(( (e, t) => {
    t.exports = gi()
}
));
export {ni as a, Xn as c, fn as d, d as f, i as h, or as i, nn as l, c as m, Hr as n, Kn as o, l as p, qr as r, Jn as s, _i as t, sn as u};
