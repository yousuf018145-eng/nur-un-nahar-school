import { r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-ofIKMwah.js";
import { c as useFaqs } from "./useContent-BpiH71n5.js";
import { c as createLucideIcon } from "./createLucideIcon-vISs5kUf.js";
import "./backend-xriq1k0W.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const CircleHelp = createLucideIcon("circle-help", __iconNode);
function FaqItem({
  faq,
  index,
  isOpen,
  onToggle
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card border border-border rounded-lg overflow-hidden shadow-subtle",
      "data-ocid": `faq.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: onToggle,
            "aria-expanded": isOpen,
            className: "w-full flex items-center justify-between p-5 text-left hover:bg-muted/30 transition-smooth",
            "data-ocid": `faq.toggle.${index + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-primary", children: index + 1 }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground text-base leading-snug", children: faq.question })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ChevronDown,
                {
                  className: `w-5 h-5 text-muted-foreground flex-shrink-0 ml-3 transition-smooth ${isOpen ? "rotate-180" : "rotate-0"}`
                }
              )
            ]
          }
        ),
        isOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 pb-5 pt-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-10 border-l-2 border-primary/30 pl-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-loose whitespace-pre-wrap", children: faq.answer }) }) })
      ]
    }
  );
}
function FaqPage() {
  const { data: faqs, isLoading } = useFaqs();
  const [openIndex, setOpenIndex] = reactExports.useState(0);
  const toggleItem = (idx) => {
    setOpenIndex((prev) => prev === idx ? -1 : idx);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "faq.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-primary text-primary-foreground py-10",
        "data-ocid": "faq.header.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleHelp, { className: "w-6 h-6" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium opacity-80", children: "বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয়" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-display font-bold", children: "সচরাচর জিজ্ঞাসা" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 opacity-80 text-sm", children: "প্রায়ই জিজ্ঞাসিত প্রশ্ন ও উত্তরসমূহ" })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto px-4", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16" }, i)) }) : (faqs ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-20 bg-muted/20 rounded-lg border border-border",
        "data-ocid": "faq.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleHelp, { className: "w-12 h-12 text-muted-foreground mx-auto mb-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-display font-semibold text-foreground mb-1", children: "কোনো প্রশ্ন পাওয়া যায়নি" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "এখনো কোনো প্রশ্নোত্তর যোগ করা হয়নি।" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "faq.list", children: (faqs ?? []).map((faq, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      FaqItem,
      {
        faq,
        index: idx,
        isOpen: openIndex === idx,
        onToggle: () => toggleItem(idx)
      },
      String(faq.id)
    )) }) }) })
  ] });
}
export {
  FaqPage as default
};
