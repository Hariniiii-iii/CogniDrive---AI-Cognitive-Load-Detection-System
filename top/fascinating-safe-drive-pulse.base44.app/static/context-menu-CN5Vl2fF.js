import {o as e, r as t} from "./rolldown-runtime-CMxvf4Kt.js";
import {f as n, h as r} from "./vendor-react-CUzCXWdl.js";
import {Bs as i, St as a, Us as o, Xt as s, _t as c, bt as l, cn as u, ct as d, dn as f, dt as ee, ft as te, gt as ne, ht as re, in as ie, lt as ae, mt as oe, ot as se, pt as ce, rn as le, st as ue, ut as de, vt as fe, ws as pe, xt as me, yt as he} from "./vendor-ui-D2K2tIQo.js";
import {q as p} from "./index-nOeLEfXs.js";
var m = e(r(), 1)
  , h = n()
  , g = `ContextMenu`
  , [ge,_e] = u(g, [a])
  , _ = a()
  , [ve,v] = ge(g)
  , y = e => {
    let {__scopeContextMenu: t, children: n, onOpenChange: r, dir: i, modal: a=!0} = e
      , [o,s] = m.useState(!1)
      , l = _(t)
      , u = le(r)
      , d = m.useCallback(e => {
        s(e),
        u(e)
    }
    , [u]);
    return (0,
    h.jsx)(ve, {
        scope: t,
        open: o,
        onOpenChange: d,
        modal: a,
        children: (0,
        h.jsx)(c, {
            ...l,
            dir: i,
            open: o,
            onOpenChange: d,
            modal: a,
            children: n
        })
    })
}
;
y.displayName = g;
var b = `ContextMenuTrigger`
  , x = m.forwardRef( (e, t) => {
    let {__scopeContextMenu: n, disabled: r=!1, ...i} = e
      , a = v(b, n)
      , o = _(n)
      , s = m.useRef({
        x: 0,
        y: 0
    })
      , c = m.useRef({
        getBoundingClientRect: () => DOMRect.fromRect({
            width: 0,
            height: 0,
            ...s.current
        })
    })
      , l = m.useRef(0)
      , u = m.useCallback( () => window.clearTimeout(l.current), [])
      , d = e => {
        s.current = {
            x: e.clientX,
            y: e.clientY
        },
        a.onOpenChange(!0)
    }
    ;
    return m.useEffect( () => u, [u]),
    m.useEffect( () => void (r && u()), [r, u]),
    (0,
    h.jsxs)(h.Fragment, {
        children: [(0,
        h.jsx)(se, {
            ...o,
            virtualRef: c
        }), (0,
        h.jsx)(ie.span, {
            "data-state": a.open ? `open` : `closed`,
            "data-disabled": r ? `` : void 0,
            ...i,
            ref: t,
            style: {
                WebkitTouchCallout: `none`,
                ...e.style
            },
            onContextMenu: r ? e.onContextMenu : f(e.onContextMenu, e => {
                u(),
                d(e),
                e.preventDefault()
            }
            ),
            onPointerDown: r ? e.onPointerDown : f(e.onPointerDown, I(e => {
                u(),
                l.current = window.setTimeout( () => d(e), 700)
            }
            )),
            onPointerMove: r ? e.onPointerMove : f(e.onPointerMove, I(u)),
            onPointerCancel: r ? e.onPointerCancel : f(e.onPointerCancel, I(u)),
            onPointerUp: r ? e.onPointerUp : f(e.onPointerUp, I(u))
        })]
    })
}
);
x.displayName = b;
var ye = `ContextMenuPortal`
  , S = e => {
    let {__scopeContextMenu: t, ...n} = e
      , r = _(t);
    return (0,
    h.jsx)(oe, {
        ...r,
        ...n
    })
}
;
S.displayName = ye;
var C = `ContextMenuContent`
  , w = m.forwardRef( (e, t) => {
    let {__scopeContextMenu: n, ...r} = e
      , i = v(C, n)
      , a = _(n)
      , o = m.useRef(!1);
    return (0,
    h.jsx)(ae, {
        ...a,
        ...r,
        ref: t,
        side: `right`,
        sideOffset: 2,
        align: `start`,
        onCloseAutoFocus: t => {
            e.onCloseAutoFocus?.(t),
            !t.defaultPrevented && o.current && t.preventDefault(),
            o.current = !1
        }
        ,
        onInteractOutside: t => {
            e.onInteractOutside?.(t),
            !t.defaultPrevented && !i.modal && (o.current = !0)
        }
        ,
        style: {
            ...e.style,
            "--radix-context-menu-content-transform-origin": `var(--radix-popper-transform-origin)`,
            "--radix-context-menu-content-available-width": `var(--radix-popper-available-width)`,
            "--radix-context-menu-content-available-height": `var(--radix-popper-available-height)`,
            "--radix-context-menu-trigger-width": `var(--radix-popper-anchor-width)`,
            "--radix-context-menu-trigger-height": `var(--radix-popper-anchor-height)`
        }
    })
}
);
w.displayName = C;
var be = `ContextMenuGroup`
  , T = m.forwardRef( (e, t) => {
    let {__scopeContextMenu: n, ...r} = e
      , i = _(n);
    return (0,
    h.jsx)(de, {
        ...i,
        ...r,
        ref: t
    })
}
);
T.displayName = be;
var xe = `ContextMenuLabel`
  , E = m.forwardRef( (e, t) => {
    let {__scopeContextMenu: n, ...r} = e
      , i = _(n);
    return (0,
    h.jsx)(ce, {
        ...i,
        ...r,
        ref: t
    })
}
);
E.displayName = xe;
var Se = `ContextMenuItem`
  , D = m.forwardRef( (e, t) => {
    let {__scopeContextMenu: n, ...r} = e
      , i = _(n);
    return (0,
    h.jsx)(ee, {
        ...i,
        ...r,
        ref: t
    })
}
);
D.displayName = Se;
var Ce = `ContextMenuCheckboxItem`
  , O = m.forwardRef( (e, t) => {
    let {__scopeContextMenu: n, ...r} = e
      , i = _(n);
    return (0,
    h.jsx)(d, {
        ...i,
        ...r,
        ref: t
    })
}
);
O.displayName = Ce;
var we = `ContextMenuRadioGroup`
  , k = m.forwardRef( (e, t) => {
    let {__scopeContextMenu: n, ...r} = e
      , i = _(n);
    return (0,
    h.jsx)(re, {
        ...i,
        ...r,
        ref: t
    })
}
);
k.displayName = we;
var Te = `ContextMenuRadioItem`
  , A = m.forwardRef( (e, t) => {
    let {__scopeContextMenu: n, ...r} = e
      , i = _(n);
    return (0,
    h.jsx)(ne, {
        ...i,
        ...r,
        ref: t
    })
}
);
A.displayName = Te;
var Ee = `ContextMenuItemIndicator`
  , j = m.forwardRef( (e, t) => {
    let {__scopeContextMenu: n, ...r} = e
      , i = _(n);
    return (0,
    h.jsx)(te, {
        ...i,
        ...r,
        ref: t
    })
}
);
j.displayName = Ee;
var De = `ContextMenuSeparator`
  , M = m.forwardRef( (e, t) => {
    let {__scopeContextMenu: n, ...r} = e
      , i = _(n);
    return (0,
    h.jsx)(fe, {
        ...i,
        ...r,
        ref: t
    })
}
);
M.displayName = De;
var Oe = `ContextMenuArrow`
  , ke = m.forwardRef( (e, t) => {
    let {__scopeContextMenu: n, ...r} = e
      , i = _(n);
    return (0,
    h.jsx)(ue, {
        ...i,
        ...r,
        ref: t
    })
}
);
ke.displayName = Oe;
var N = `ContextMenuSub`
  , Ae = e => {
    let {__scopeContextMenu: t, children: n, onOpenChange: r, open: i, defaultOpen: a} = e
      , o = _(t)
      , [c,l] = s({
        prop: i,
        defaultProp: a ?? !1,
        onChange: r,
        caller: N
    });
    return (0,
    h.jsx)(he, {
        ...o,
        open: c,
        onOpenChange: l,
        children: n
    })
}
;
Ae.displayName = N;
var je = `ContextMenuSubTrigger`
  , P = m.forwardRef( (e, t) => {
    let {__scopeContextMenu: n, ...r} = e
      , i = _(n);
    return (0,
    h.jsx)(me, {
        ...i,
        ...r,
        ref: t
    })
}
);
P.displayName = je;
var Me = `ContextMenuSubContent`
  , F = m.forwardRef( (e, t) => {
    let {__scopeContextMenu: n, ...r} = e
      , i = _(n);
    return (0,
    h.jsx)(l, {
        ...i,
        ...r,
        ref: t,
        style: {
            ...e.style,
            "--radix-context-menu-content-transform-origin": `var(--radix-popper-transform-origin)`,
            "--radix-context-menu-content-available-width": `var(--radix-popper-available-width)`,
            "--radix-context-menu-content-available-height": `var(--radix-popper-available-height)`,
            "--radix-context-menu-trigger-width": `var(--radix-popper-anchor-width)`,
            "--radix-context-menu-trigger-height": `var(--radix-popper-anchor-height)`
        }
    })
}
);
F.displayName = Me;
function I(e) {
    return t => t.pointerType === `mouse` ? void 0 : e(t)
}
var Ne = y
  , Pe = x
  , L = S
  , R = w
  , Fe = T
  , z = E
  , B = D
  , V = O
  , Ie = k
  , H = A
  , U = j
  , W = M
  , Le = Ae
  , G = P
  , K = F
  , Re = t({
    ContextMenu: () => q,
    ContextMenuCheckboxItem: () => Ge,
    ContextMenuContent: () => Y,
    ContextMenuGroup: () => ze,
    ContextMenuItem: () => X,
    ContextMenuLabel: () => Z,
    ContextMenuPortal: () => Be,
    ContextMenuRadioGroup: () => He,
    ContextMenuRadioItem: () => Ke,
    ContextMenuSeparator: () => Q,
    ContextMenuShortcut: () => $,
    ContextMenuSub: () => Ve,
    ContextMenuSubContent: () => We,
    ContextMenuSubTrigger: () => Ue,
    ContextMenuTrigger: () => J
})
  , q = Ne
  , J = Pe
  , ze = Fe
  , Be = L
  , Ve = Le
  , He = Ie
  , Ue = m.forwardRef( ({className: e, inset: t, children: n, ...r}, a) => (0,
h.jsxs)(G, {
    ref: a,
    className: p(`flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground`, t && `pl-8`, e),
    ...r,
    children: [n, (0,
    h.jsx)(i, {
        className: `ml-auto h-4 w-4`
    })]
}));
Ue.displayName = G.displayName;
var We = m.forwardRef( ({className: e, ...t}, n) => (0,
h.jsx)(K, {
    ref: n,
    className: p(`z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2`, e),
    ...t
}));
We.displayName = K.displayName;
var Y = m.forwardRef( ({className: e, ...t}, n) => (0,
h.jsx)(L, {
    children: (0,
    h.jsx)(R, {
        ref: n,
        className: p(`z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md animate-in fade-in-80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2`, e),
        ...t
    })
}));
Y.displayName = R.displayName;
var X = m.forwardRef( ({className: e, inset: t, ...n}, r) => (0,
h.jsx)(B, {
    ref: r,
    className: p(`relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50`, t && `pl-8`, e),
    ...n
}));
X.displayName = B.displayName;
var Ge = m.forwardRef( ({className: e, children: t, checked: n, ...r}, i) => (0,
h.jsxs)(V, {
    ref: i,
    className: p(`relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50`, e),
    checked: n,
    ...r,
    children: [(0,
    h.jsx)(`span`, {
        className: `absolute left-2 flex h-3.5 w-3.5 items-center justify-center`,
        children: (0,
        h.jsx)(U, {
            children: (0,
            h.jsx)(o, {
                className: `h-4 w-4`
            })
        })
    }), t]
}));
Ge.displayName = V.displayName;
var Ke = m.forwardRef( ({className: e, children: t, ...n}, r) => (0,
h.jsxs)(H, {
    ref: r,
    className: p(`relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50`, e),
    ...n,
    children: [(0,
    h.jsx)(`span`, {
        className: `absolute left-2 flex h-3.5 w-3.5 items-center justify-center`,
        children: (0,
        h.jsx)(U, {
            children: (0,
            h.jsx)(pe, {
                className: `h-2 w-2 fill-current`
            })
        })
    }), t]
}));
Ke.displayName = H.displayName;
var Z = m.forwardRef( ({className: e, inset: t, ...n}, r) => (0,
h.jsx)(z, {
    ref: r,
    className: p(`px-2 py-1.5 text-sm font-semibold text-foreground`, t && `pl-8`, e),
    ...n
}));
Z.displayName = z.displayName;
var Q = m.forwardRef( ({className: e, ...t}, n) => (0,
h.jsx)(W, {
    ref: n,
    className: p(`-mx-1 my-1 h-px bg-border`, e),
    ...t
}));
Q.displayName = W.displayName;
var $ = ({className: e, ...t}) => (0,
h.jsx)(`span`, {
    className: p(`ml-auto text-xs tracking-widest text-muted-foreground`, e),
    ...t
});
$.displayName = `ContextMenuShortcut`;
export {$ as a, Q as i, Y as n, J as o, X as r, Re as s, q as t};
