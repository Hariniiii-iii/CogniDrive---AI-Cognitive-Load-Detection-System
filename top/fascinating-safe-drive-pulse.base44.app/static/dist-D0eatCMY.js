import {o as e} from "./rolldown-runtime-CMxvf4Kt.js";
import {f as t, h as n} from "./vendor-react-CUzCXWdl.js";
import {Kt as r, Ot as i, Xt as a, cn as o, dn as s, in as c, kt as l, on as u, un as d, z as f} from "./vendor-ui-D2K2tIQo.js";
var p = e(n(), 1)
  , m = t()
  , h = [`PageUp`, `PageDown`]
  , g = [`ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`]
  , _ = {
    "from-left": [`Home`, `PageDown`, `ArrowDown`, `ArrowLeft`],
    "from-right": [`Home`, `PageDown`, `ArrowDown`, `ArrowRight`],
    "from-bottom": [`Home`, `PageDown`, `ArrowDown`, `ArrowLeft`],
    "from-top": [`Home`, `PageDown`, `ArrowUp`, `ArrowLeft`]
}
  , v = `Slider`
  , [y,b,x] = u(v)
  , [S,C] = o(v, [x])
  , [w,T] = S(v)
  , E = p.forwardRef( (e, t) => {
    let {name: n, min: r=0, max: i=100, step: o=1, orientation: c=`horizontal`, disabled: l=!1, minStepsBetweenThumbs: u=0, defaultValue: d=[r], value: _, onValueChange: v= () => {}
    , onValueCommit: b= () => {}
    , inverted: x=!1, form: S, ...C} = e
      , T = p.useRef(new Set)
      , E = p.useRef(0)
      , D = c === `horizontal` ? k : A
      , [O=[],j] = a({
        prop: _,
        defaultProp: d,
        onChange: e => {
            [...T.current][E.current]?.focus(),
            v(e)
        }
    })
      , M = p.useRef(O);
    function N(e) {
        I(e, W(O, e))
    }
    function P(e) {
        I(e, E.current)
    }
    function F() {
        let e = M.current[E.current];
        O[E.current] !== e && b(O)
    }
    function I(e, t, {commit: n}={
        commit: !1
    }) {
        let a = Y(o)
          , s = f(X(Math.round((e - r) / o) * o + r, a), [r, i]);
        j( (e=[]) => {
            let r = V(e, s, t);
            if (q(r, u * o)) {
                E.current = r.indexOf(s);
                let t = String(r) !== String(e);
                return t && n && b(r),
                t ? r : e
            } else
                return e
        }
        )
    }
    return (0,
    m.jsx)(w, {
        scope: e.__scopeSlider,
        name: n,
        disabled: l,
        min: r,
        max: i,
        valueIndexToChangeRef: E,
        thumbs: T.current,
        values: O,
        orientation: c,
        form: S,
        children: (0,
        m.jsx)(y.Provider, {
            scope: e.__scopeSlider,
            children: (0,
            m.jsx)(y.Slot, {
                scope: e.__scopeSlider,
                children: (0,
                m.jsx)(D, {
                    "aria-disabled": l,
                    "data-disabled": l ? `` : void 0,
                    ...C,
                    ref: t,
                    onPointerDown: s(C.onPointerDown, () => {
                        l || (M.current = O)
                    }
                    ),
                    min: r,
                    max: i,
                    inverted: x,
                    onSlideStart: l ? void 0 : N,
                    onSlideMove: l ? void 0 : P,
                    onSlideEnd: l ? void 0 : F,
                    onHomeKeyDown: () => !l && I(r, 0, {
                        commit: !0
                    }),
                    onEndKeyDown: () => !l && I(i, O.length - 1, {
                        commit: !0
                    }),
                    onStepKeyDown: ({event: e, direction: t}) => {
                        if (!l) {
                            let n = h.includes(e.key) || e.shiftKey && g.includes(e.key) ? 10 : 1
                              , r = E.current
                              , i = O[r];
                            I(i + o * n * t, r, {
                                commit: !0
                            })
                        }
                    }
                })
            })
        })
    })
}
);
E.displayName = v;
var [D,O] = S(v, {
    startEdge: `left`,
    endEdge: `right`,
    size: `width`,
    direction: 1
})
  , k = p.forwardRef( (e, t) => {
    let {min: n, max: r, dir: a, inverted: o, onSlideStart: s, onSlideMove: c, onSlideEnd: l, onStepKeyDown: u, ...f} = e
      , [h,g] = p.useState(null)
      , v = d(t, e => g(e))
      , y = p.useRef(void 0)
      , b = i(a)
      , x = b === `ltr`
      , S = x && !o || !x && o;
    function C(e) {
        let t = y.current || h.getBoundingClientRect()
          , i = J([0, t.width], S ? [n, r] : [r, n]);
        return y.current = t,
        i(e - t.left)
    }
    return (0,
    m.jsx)(D, {
        scope: e.__scopeSlider,
        startEdge: S ? `left` : `right`,
        endEdge: S ? `right` : `left`,
        direction: S ? 1 : -1,
        size: `width`,
        children: (0,
        m.jsx)(j, {
            dir: b,
            "data-orientation": `horizontal`,
            ...f,
            ref: v,
            style: {
                ...f.style,
                "--radix-slider-thumb-transform": `translateX(-50%)`
            },
            onSlideStart: e => {
                let t = C(e.clientX);
                s?.(t)
            }
            ,
            onSlideMove: e => {
                let t = C(e.clientX);
                c?.(t)
            }
            ,
            onSlideEnd: () => {
                y.current = void 0,
                l?.()
            }
            ,
            onStepKeyDown: e => {
                let t = _[S ? `from-left` : `from-right`].includes(e.key);
                u?.({
                    event: e,
                    direction: t ? -1 : 1
                })
            }
        })
    })
}
)
  , A = p.forwardRef( (e, t) => {
    let {min: n, max: r, inverted: i, onSlideStart: a, onSlideMove: o, onSlideEnd: s, onStepKeyDown: c, ...l} = e
      , u = p.useRef(null)
      , f = d(t, u)
      , h = p.useRef(void 0)
      , g = !i;
    function v(e) {
        let t = h.current || u.current.getBoundingClientRect()
          , i = J([0, t.height], g ? [r, n] : [n, r]);
        return h.current = t,
        i(e - t.top)
    }
    return (0,
    m.jsx)(D, {
        scope: e.__scopeSlider,
        startEdge: g ? `bottom` : `top`,
        endEdge: g ? `top` : `bottom`,
        size: `height`,
        direction: g ? 1 : -1,
        children: (0,
        m.jsx)(j, {
            "data-orientation": `vertical`,
            ...l,
            ref: f,
            style: {
                ...l.style,
                "--radix-slider-thumb-transform": `translateY(50%)`
            },
            onSlideStart: e => {
                let t = v(e.clientY);
                a?.(t)
            }
            ,
            onSlideMove: e => {
                let t = v(e.clientY);
                o?.(t)
            }
            ,
            onSlideEnd: () => {
                h.current = void 0,
                s?.()
            }
            ,
            onStepKeyDown: e => {
                let t = _[g ? `from-bottom` : `from-top`].includes(e.key);
                c?.({
                    event: e,
                    direction: t ? -1 : 1
                })
            }
        })
    })
}
)
  , j = p.forwardRef( (e, t) => {
    let {__scopeSlider: n, onSlideStart: r, onSlideMove: i, onSlideEnd: a, onHomeKeyDown: o, onEndKeyDown: l, onStepKeyDown: u, ...d} = e
      , f = T(v, n);
    return (0,
    m.jsx)(c.span, {
        ...d,
        ref: t,
        onKeyDown: s(e.onKeyDown, e => {
            e.key === `Home` ? (o(e),
            e.preventDefault()) : e.key === `End` ? (l(e),
            e.preventDefault()) : h.concat(g).includes(e.key) && (u(e),
            e.preventDefault())
        }
        ),
        onPointerDown: s(e.onPointerDown, e => {
            let t = e.target;
            t.setPointerCapture(e.pointerId),
            e.preventDefault(),
            f.thumbs.has(t) ? t.focus() : r(e)
        }
        ),
        onPointerMove: s(e.onPointerMove, e => {
            e.target.hasPointerCapture(e.pointerId) && i(e)
        }
        ),
        onPointerUp: s(e.onPointerUp, e => {
            let t = e.target;
            t.hasPointerCapture(e.pointerId) && (t.releasePointerCapture(e.pointerId),
            a(e))
        }
        )
    })
}
)
  , M = `SliderTrack`
  , N = p.forwardRef( (e, t) => {
    let {__scopeSlider: n, ...r} = e
      , i = T(M, n);
    return (0,
    m.jsx)(c.span, {
        "data-disabled": i.disabled ? `` : void 0,
        "data-orientation": i.orientation,
        ...r,
        ref: t
    })
}
);
N.displayName = M;
var P = `SliderRange`
  , F = p.forwardRef( (e, t) => {
    let {__scopeSlider: n, ...r} = e
      , i = T(P, n)
      , a = O(P, n)
      , o = d(t, p.useRef(null))
      , s = i.values.length
      , l = i.values.map(e => H(e, i.min, i.max))
      , u = s > 1 ? Math.min(...l) : 0
      , f = 100 - Math.max(...l);
    return (0,
    m.jsx)(c.span, {
        "data-orientation": i.orientation,
        "data-disabled": i.disabled ? `` : void 0,
        ...r,
        ref: o,
        style: {
            ...e.style,
            [a.startEdge]: u + `%`,
            [a.endEdge]: f + `%`
        }
    })
}
);
F.displayName = P;
var I = `SliderThumb`
  , L = p.forwardRef( (e, t) => {
    let n = b(e.__scopeSlider)
      , [r,i] = p.useState(null)
      , a = d(t, e => i(e))
      , o = p.useMemo( () => r ? n().findIndex(e => e.ref.current === r) : -1, [n, r]);
    return (0,
    m.jsx)(R, {
        ...e,
        ref: a,
        index: o
    })
}
)
  , R = p.forwardRef( (e, t) => {
    let {__scopeSlider: n, index: i, name: a, ...o} = e
      , l = T(I, n)
      , u = O(I, n)
      , [f,h] = p.useState(null)
      , g = d(t, e => h(e))
      , _ = f ? l.form || !!f.closest(`form`) : !0
      , v = r(f)
      , b = l.values[i]
      , x = b === void 0 ? 0 : H(b, l.min, l.max)
      , S = U(i, l.values.length)
      , C = v?.[u.size]
      , w = C ? G(C, x, u.direction) : 0;
    return p.useEffect( () => {
        if (f)
            return l.thumbs.add(f),
            () => {
                l.thumbs.delete(f)
            }
    }
    , [f, l.thumbs]),
    (0,
    m.jsxs)(`span`, {
        style: {
            transform: `var(--radix-slider-thumb-transform)`,
            position: `absolute`,
            [u.startEdge]: `calc(${x}% + ${w}px)`
        },
        children: [(0,
        m.jsx)(y.ItemSlot, {
            scope: e.__scopeSlider,
            children: (0,
            m.jsx)(c.span, {
                role: `slider`,
                "aria-label": e[`aria-label`] || S,
                "aria-valuemin": l.min,
                "aria-valuenow": b,
                "aria-valuemax": l.max,
                "aria-orientation": l.orientation,
                "data-orientation": l.orientation,
                "data-disabled": l.disabled ? `` : void 0,
                tabIndex: l.disabled ? void 0 : 0,
                ...o,
                ref: g,
                style: b === void 0 ? {
                    display: `none`
                } : e.style,
                onFocus: s(e.onFocus, () => {
                    l.valueIndexToChangeRef.current = i
                }
                )
            })
        }), _ && (0,
        m.jsx)(B, {
            name: a ?? (l.name ? l.name + (l.values.length > 1 ? `[]` : ``) : void 0),
            form: l.form,
            value: b
        }, i)]
    })
}
);
L.displayName = I;
var z = `RadioBubbleInput`
  , B = p.forwardRef( ({__scopeSlider: e, value: t, ...n}, r) => {
    let i = p.useRef(null)
      , a = d(i, r)
      , o = l(t);
    return p.useEffect( () => {
        let e = i.current;
        if (!e)
            return;
        let n = window.HTMLInputElement.prototype
          , r = Object.getOwnPropertyDescriptor(n, `value`).set;
        if (o !== t && r) {
            let n = new Event(`input`,{
                bubbles: !0
            });
            r.call(e, t),
            e.dispatchEvent(n)
        }
    }
    , [o, t]),
    (0,
    m.jsx)(c.input, {
        style: {
            display: `none`
        },
        ...n,
        ref: a,
        defaultValue: t
    })
}
);
B.displayName = z;
function V(e=[], t, n) {
    let r = [...e];
    return r[n] = t,
    r.sort( (e, t) => e - t)
}
function H(e, t, n) {
    return f(100 / (n - t) * (e - t), [0, 100])
}
function U(e, t) {
    if (t > 2)
        return `Value ${e + 1} of ${t}`;
    if (t === 2)
        return [`Minimum`, `Maximum`][e]
}
function W(e, t) {
    if (e.length === 1)
        return 0;
    let n = e.map(e => Math.abs(e - t))
      , r = Math.min(...n);
    return n.indexOf(r)
}
function G(e, t, n) {
    let r = e / 2;
    return (r - J([0, 50], [0, r])(t) * n) * n
}
function K(e) {
    return e.slice(0, -1).map( (t, n) => e[n + 1] - t)
}
function q(e, t) {
    if (t > 0) {
        let n = K(e);
        return Math.min(...n) >= t
    }
    return !0
}
function J(e, t) {
    return n => {
        if (e[0] === e[1] || t[0] === t[1])
            return t[0];
        let r = (t[1] - t[0]) / (e[1] - e[0]);
        return t[0] + r * (n - e[0])
    }
}
function Y(e) {
    return (String(e).split(`.`)[1] || ``).length
}
function X(e, t) {
    let n = 10 ** t;
    return Math.round(e * n) / n
}
var Z = E
  , Q = N
  , $ = F
  , ee = L;
export {Q as i, Z as n, ee as r, $ as t};
