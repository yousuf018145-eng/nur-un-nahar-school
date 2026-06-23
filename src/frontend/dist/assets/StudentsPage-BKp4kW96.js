import { r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-ofIKMwah.js";
import { B as Badge } from "./badge-CeEko0q-.js";
import { I as Input } from "./input-BY7NDNhY.js";
import { u as useStudents } from "./useSchool-B_1APomx.js";
import { c as createLucideIcon } from "./createLucideIcon-vISs5kUf.js";
import { G as GraduationCap } from "./graduation-cap-CLudibvs.js";
import { B as BookOpen } from "./book-open-C6hSU_Zk.js";
import "./backend-xriq1k0W.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode);
const CLASSES = ["সব", "১ম", "২য়", "৩য়", "৪র্থ", "৫ম"];
const CLASS_VALUES = {
  সব: "",
  "১ম": "1",
  "২য়": "2",
  "৩য়": "3",
  "৪র্থ": "4",
  "৫ম": "5"
};
function StudentsPage() {
  const [selectedClass, setSelectedClass] = reactExports.useState("");
  const [search, setSearch] = reactExports.useState("");
  const { data: students, isLoading } = useStudents(selectedClass || void 0);
  const filtered = (students ?? []).filter(
    (s) => s.name.toLowerCase().includes(search.toLowerCase())
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 py-8", "data-ocid": "students.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground mb-1", children: "শিক্ষার্থী তালিকা" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয়ের সকল শিক্ষার্থী" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "search",
            placeholder: "নাম দিয়ে খুঁজুন...",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "pl-9",
            "data-ocid": "students.search_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", "data-ocid": "students.class_filter", children: CLASSES.map((cls) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setSelectedClass(CLASS_VALUES[cls]),
          className: `px-3 py-1.5 rounded-md text-sm font-medium transition-smooth ${selectedClass === CLASS_VALUES[cls] ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-primary/10"}`,
          "data-ocid": `students.filter.${cls}.tab`,
          children: cls
        },
        cls
      )) })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32" }, i)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-16 bg-muted/20 rounded-lg border border-border",
        "data-ocid": "students.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-12 h-12 text-muted-foreground mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-display font-semibold text-foreground mb-1", children: "কোনো শিক্ষার্থী পাওয়া যায়নি" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: search ? "ভিন্ন নামে অনুসন্ধান করুন" : "এখনো কোনো শিক্ষার্থী যোগ করা হয়নি" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: filtered.map((student, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "bg-card border border-border rounded-lg p-4 shadow-subtle hover:border-primary/40 transition-smooth",
        "data-ocid": `students.item.${idx + 1}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-5 h-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground truncate", children: student.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs", children: [
                "শ্রেণি: ",
                student.schoolClass
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-xs", children: [
                "রোল: ",
                String(student.rollNumber)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
              "জন্ম: ",
              student.dateOfBirth
            ] })
          ] })
        ] })
      },
      String(student.id)
    )) })
  ] });
}
export {
  StudentsPage as default
};
