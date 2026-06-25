import {o as e, r as t} from "./rolldown-runtime-CMxvf4Kt.js";
import {f as n, h as r} from "./vendor-react-CUzCXWdl.js";
import {Ar as i, Dr as a, Er as o, Jn as s, Tr as c, jr as l} from "./code-input-BU_beyRc.js";
import {Kr as u} from "./vendor-ui-D2K2tIQo.js";
import {q as d} from "./index-nOeLEfXs.js";
var f = t({
    Collapsible: () => p,
    CollapsibleContent: () => h,
    CollapsibleTrigger: () => m
})
  , p = a
  , m = o
  , h = c
  , g = t({
    Command: () => y,
    CommandDialog: () => b,
    CommandEmpty: () => C,
    CommandGroup: () => w,
    CommandInput: () => x,
    CommandItem: () => E,
    CommandList: () => S,
    CommandSeparator: () => T,
    CommandShortcut: () => D
})
  , _ = e(r())
  , v = n()
  , y = _.forwardRef( ({className: e, ...t}, n) => (0,
v.jsx)(s, {
    ref: n,
    className: d(`flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground`, e),
    ...t
}));
y.displayName = s.displayName;
var b = ({children: e, ...t}) => (0,
v.jsx)(i, {
    ...t,
    children: (0,
    v.jsx)(l, {
        className: `overflow-hidden p-0 shadow-lg`,
        children: (0,
        v.jsx)(y, {
            className: `[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5`,
            children: e
        })
    })
})
  , x = _.forwardRef( ({className: e, ...t}, n) => (0,
v.jsxs)(`div`, {
    className: `flex items-center border-b px-3`,
    "cmdk-input-wrapper": ``,
    children: [(0,
    v.jsx)(u, {
        className: `mr-2 h-4 w-4 shrink-0 opacity-50`
    }), (0,
    v.jsx)(s.Input, {
        ref: n,
        className: d(`flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50`, e),
        ...t
    })]
}));
x.displayName = s.Input.displayName;
var S = _.forwardRef( ({className: e, ...t}, n) => (0,
v.jsx)(s.List, {
    ref: n,
    className: d(`max-h-[300px] overflow-y-auto overflow-x-hidden`, e),
    ...t
}));
S.displayName = s.List.displayName;
var C = _.forwardRef( (e, t) => (0,
v.jsx)(s.Empty, {
    ref: t,
    className: `py-6 text-center text-sm`,
    ...e
}));
C.displayName = s.Empty.displayName;
var w = _.forwardRef( ({className: e, ...t}, n) => (0,
v.jsx)(s.Group, {
    ref: n,
    className: d(`overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground`, e),
    ...t
}));
w.displayName = s.Group.displayName;
var T = _.forwardRef( ({className: e, ...t}, n) => (0,
v.jsx)(s.Separator, {
    ref: n,
    className: d(`-mx-1 h-px bg-border`, e),
    ...t
}));
T.displayName = s.Separator.displayName;
var E = _.forwardRef( ({className: e, ...t}, n) => (0,
v.jsx)(s.Item, {
    ref: n,
    className: d(`relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled=true]:pointer-events-none data-[selected='true']:bg-accent data-[selected=true]:text-accent-foreground data-[disabled=true]:opacity-50`, e),
    ...t
}));
E.displayName = s.Item.displayName;
var D = ({className: e, ...t}) => (0,
v.jsx)(`span`, {
    className: d(`ml-auto text-xs tracking-widest text-muted-foreground`, e),
    ...t
});
D.displayName = `CommandShortcut`;
export {E as a, p as c, f as d, x as i, h as l, C as n, S as o, w as r, g as s, y as t, m as u};
