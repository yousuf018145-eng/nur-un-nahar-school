import { j as jsxRuntimeExports, S as Skeleton, L as Link } from "./index-ofIKMwah.js";
import { B as Badge } from "./badge-CeEko0q-.js";
import { u as useArticles } from "./useContent-BpiH71n5.js";
import { B as BookOpen } from "./book-open-C6hSU_Zk.js";
import { C as CalendarDays } from "./calendar-days-BjjXjokp.js";
import "./backend-xriq1k0W.js";
import "./createLucideIcon-vISs5kUf.js";
function ArticleCard({ article, index }) {
  const excerpt = article.body.slice(0, 150) + (article.body.length > 150 ? "..." : "");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Link,
    {
      to: "/articles/$id",
      params: { id: article.id.toString() },
      "data-ocid": `articles.item.${index + 1}`,
      className: "block group",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-lg p-5 shadow-subtle hover:border-primary/40 hover:shadow-md transition-smooth", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-5 h-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "border-primary text-primary text-xs mb-2",
                children: "আর্টিকেল"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base leading-snug group-hover:text-primary transition-smooth line-clamp-2", children: article.title })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground line-clamp-3 leading-relaxed mb-4", children: excerpt }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-3.5 h-3.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: article.publishDate })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-primary group-hover:underline", children: "আরো পড়ুন →" })
        ] })
      ] })
    }
  );
}
function ArticlesPage() {
  const { data: articles, isLoading } = useArticles();
  const sorted = [...articles ?? []].sort((a, b) => {
    const da = Number(a.createdAt);
    const db = Number(b.createdAt);
    return db - da;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "articles.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-primary text-primary-foreground py-10",
        "data-ocid": "articles.header.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-6 h-6" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium opacity-80", children: "বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয়" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-display font-bold", children: "আর্টিকেল সমুহ" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 opacity-80 text-sm", children: "সকল প্রকাশিত নিবন্ধ ও লেখাসমূহ" })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-4", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5", children: [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48" }, i)) }) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-20 bg-muted/20 rounded-lg border border-border",
        "data-ocid": "articles.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-12 h-12 text-muted-foreground mx-auto mb-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-display font-semibold text-foreground mb-1", children: "কোনো আর্টিকেল পাওয়া যায়নি" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "এখনো কোনো আর্টিকেল প্রকাশিত হয়নি।" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5", children: sorted.map((article, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      ArticleCard,
      {
        article,
        index: idx
      },
      String(article.id)
    )) }) }) })
  ] });
}
export {
  ArticlesPage as default
};
