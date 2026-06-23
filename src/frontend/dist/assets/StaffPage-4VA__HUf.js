import { j as jsxRuntimeExports, S as Skeleton } from "./index-ofIKMwah.js";
import { B as Badge } from "./badge-CeEko0q-.js";
import { d as useStaffMembers } from "./useContent-BpiH71n5.js";
import { U as Users } from "./users-BOuaLX8q.js";
import "./backend-xriq1k0W.js";
import "./createLucideIcon-vISs5kUf.js";
const ROLE_LABELS = {
  chairman: "সভাপতি",
  president: "সভাপতি",
  director: "পরিচালক",
  teacher: "শিক্ষক",
  member: "সদস্য",
  officer: "কর্মকর্তা",
  staff: "কর্মচারী"
};
function roleLabel(role) {
  const lower = role.toLowerCase();
  return ROLE_LABELS[lower] ?? role;
}
function StaffCard({ member, index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card border border-border rounded-lg p-5 shadow-subtle hover:border-primary/40 hover:shadow-md transition-smooth flex flex-col items-center text-center",
      "data-ocid": `staff.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full overflow-hidden border-2 border-primary/20 mb-4 flex-shrink-0", children: member.photoUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: member.photoUrl,
            alt: member.name,
            className: "w-full h-full object-cover"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-8 h-8 text-primary" }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "border-primary text-primary text-xs mb-2",
            children: roleLabel(member.role)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-base mb-0.5", children: member.name }),
        member.title && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-2", children: member.title }),
        member.bio && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed line-clamp-3 mt-1", children: member.bio })
      ]
    }
  );
}
function StaffPage() {
  const { data: staff, isLoading } = useStaffMembers();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "staff.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-primary text-primary-foreground py-10",
        "data-ocid": "staff.header.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-6 h-6" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium opacity-80", children: "বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয়" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-display font-bold", children: "ব্যক্তিবর্গ" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 opacity-80 text-sm", children: "বিদ্যালয়ের সভাপতি, পরিচালক ও কর্মকর্তাবৃন্দ" })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-4", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5", children: [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 rounded-lg" }, i)) }) : (staff ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-20 bg-muted/20 rounded-lg border border-border",
        "data-ocid": "staff.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-12 h-12 text-muted-foreground mx-auto mb-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-display font-semibold text-foreground mb-1", children: "কোনো তথ্য পাওয়া যায়নি" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "এখনো কোনো ব্যক্তির তথ্য যোগ করা হয়নি।" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5", children: (staff ?? []).map((member, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      StaffCard,
      {
        member,
        index: idx
      },
      String(member.id)
    )) }) }) })
  ] });
}
export {
  StaffPage as default
};
