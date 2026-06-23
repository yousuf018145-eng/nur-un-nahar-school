import { r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-ofIKMwah.js";
import { b as useGalleryImages } from "./useContent-BpiH71n5.js";
import { c as createLucideIcon } from "./createLucideIcon-vISs5kUf.js";
import "./backend-xriq1k0W.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
];
const Image = createLucideIcon("image", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
];
const ZoomIn = createLucideIcon("zoom-in", __iconNode);
function LightboxModal({
  image,
  onClose
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "dialog",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center bg-foreground/80 p-4 m-0 max-w-full max-h-full w-full h-full border-0",
      "data-ocid": "gallery.dialog",
      onClick: onClose,
      onKeyDown: (e) => e.key === "Escape" && onClose(),
      "aria-label": image.title,
      open: true,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "relative bg-card rounded-lg shadow-xl max-w-3xl w-full overflow-hidden",
          onClick: (e) => e.stopPropagation(),
          onKeyDown: (e) => e.stopPropagation(),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: onClose,
                "aria-label": "বন্ধ করুন",
                className: "absolute top-3 right-3 z-10 bg-card/90 border border-border rounded-full w-9 h-9 flex items-center justify-center hover:bg-muted transition-smooth",
                "data-ocid": "gallery.close_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4 text-foreground" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/30 min-h-64 flex items-center justify-center", children: image.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: image.imageUrl,
                alt: image.title,
                className: "w-full max-h-[70vh] object-contain"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2 py-16 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-12 h-12" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: "ছবি পাওয়া যায়নি" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-lg text-foreground mb-1", children: image.title }),
              image.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: image.description })
            ] })
          ]
        }
      )
    }
  );
}
function GalleryCard({
  image,
  index,
  onSelect
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: () => onSelect(image),
      className: "group relative block w-full aspect-square rounded-lg overflow-hidden bg-muted/30 border border-border shadow-subtle hover:border-primary/40 hover:shadow-md transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      "aria-label": `ছবি দেখুন: ${image.title}`,
      "data-ocid": `gallery.item.${index + 1}`,
      children: [
        image.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: image.imageUrl,
            alt: image.title,
            className: "w-full h-full object-cover group-hover:scale-105 transition-smooth"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-10 h-10" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 bg-foreground/0 group-hover:bg-foreground/50 transition-smooth flex flex-col items-center justify-end p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "opacity-0 group-hover:opacity-100 transition-smooth flex items-center gap-1.5 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomIn, { className: "w-4 h-4 text-white" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-white font-medium", children: "বড় করে দেখুন" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white text-xs font-medium line-clamp-1 opacity-0 group-hover:opacity-100 transition-smooth", children: image.title })
        ] })
      ]
    }
  );
}
function GalleryPage() {
  const { data: images, isLoading } = useGalleryImages();
  const [selected, setSelected] = reactExports.useState(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "gallery.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-primary text-primary-foreground py-10",
        "data-ocid": "gallery.header.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-6 h-6" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium opacity-80", children: "বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয়" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-display font-bold", children: "ফটো গ্যালারী" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 opacity-80 text-sm", children: "বিদ্যালয়ের বিভিন্ন মুহূর্তের ছবিসমূহ" })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-4", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4", children: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-square rounded-lg" }, i)) }) : (images ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-20 bg-muted/20 rounded-lg border border-border",
        "data-ocid": "gallery.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-12 h-12 text-muted-foreground mx-auto mb-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-display font-semibold text-foreground mb-1", children: "কোনো ছবি পাওয়া যায়নি" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "এখনো কোনো ছবি যোগ করা হয়নি।" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4", children: (images ?? []).map((img, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      GalleryCard,
      {
        image: img,
        index: idx,
        onSelect: setSelected
      },
      String(img.id)
    )) }) }) }),
    selected && /* @__PURE__ */ jsxRuntimeExports.jsx(LightboxModal, { image: selected, onClose: () => setSelected(null) })
  ] });
}
export {
  GalleryPage as default
};
