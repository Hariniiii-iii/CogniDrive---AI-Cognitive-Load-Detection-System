import {o as e, r as t} from "./rolldown-runtime-CMxvf4Kt.js";
import {f as n, h as r} from "./vendor-react-CUzCXWdl.js";
import {v as i, y as a} from "./code-input-BU_beyRc.js";
import {q as o} from "./index-nOeLEfXs.js";
var s = t({
    Progress: () => u
})
  , c = e(r())
  , l = n()
  , u = c.forwardRef( ({className: e, value: t, ...n}, r) => (0,
l.jsx)(a, {
    ref: r,
    className: o(`relative h-4 w-full overflow-hidden rounded-full bg-secondary`, e),
    ...n,
    children: (0,
    l.jsx)(i, {
        className: `h-full w-full flex-1 bg-primary transition-all`,
        style: {
            transform: `translateX(-${100 - (t || 0)}%)`
        }
    })
}));
u.displayName = a.displayName;
export {s as n, u as t};
