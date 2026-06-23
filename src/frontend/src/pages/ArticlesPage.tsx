import type { Article } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useArticles } from "@/hooks/useContent";
import { Link } from "@tanstack/react-router";
import { BookOpen, CalendarDays } from "lucide-react";

function ArticleCard({ article, index }: { article: Article; index: number }) {
  const excerpt =
    article.body.slice(0, 150) + (article.body.length > 150 ? "..." : "");
  return (
    <Link
      to="/articles/$id"
      params={{ id: article.id.toString() }}
      data-ocid={`articles.item.${index + 1}`}
      className="block group"
    >
      <div className="bg-card border border-border rounded-lg p-5 shadow-subtle hover:border-primary/40 hover:shadow-md transition-smooth">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
            <BookOpen className="w-5 h-5 text-primary" />
          </div>
          <div className="min-w-0 flex-1">
            <Badge
              variant="outline"
              className="border-primary text-primary text-xs mb-2"
            >
              আর্টিকেল
            </Badge>
            <h3 className="font-display font-semibold text-foreground text-base leading-snug group-hover:text-primary transition-smooth line-clamp-2">
              {article.title}
            </h3>
          </div>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed mb-4">
          {excerpt}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <CalendarDays className="w-3.5 h-3.5" />
            <span>{article.publishDate}</span>
          </div>
          <span className="text-xs font-medium text-primary group-hover:underline">
            আরো পড়ুন →
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function ArticlesPage() {
  const { data: articles, isLoading } = useArticles();

  const sorted = [...(articles ?? [])].sort((a, b) => {
    const da = Number(a.createdAt);
    const db = Number(b.createdAt);
    return db - da;
  });

  return (
    <div data-ocid="articles.page">
      {/* Page header */}
      <section
        className="bg-primary text-primary-foreground py-10"
        data-ocid="articles.header.section"
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <BookOpen className="w-6 h-6" />
            <p className="text-sm font-medium opacity-80">
              বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয়
            </p>
          </div>
          <h1 className="text-3xl font-display font-bold">আর্টিকেল সমুহ</h1>
          <p className="mt-2 opacity-80 text-sm">সকল প্রকাশিত নিবন্ধ ও লেখাসমূহ</p>
        </div>
      </section>

      {/* Content */}
      <section className="bg-background py-10">
        <div className="max-w-6xl mx-auto px-4">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Skeleton key={i} className="h-48" />
              ))}
            </div>
          ) : sorted.length === 0 ? (
            <div
              className="text-center py-20 bg-muted/20 rounded-lg border border-border"
              data-ocid="articles.empty_state"
            >
              <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-lg font-display font-semibold text-foreground mb-1">
                কোনো আর্টিকেল পাওয়া যায়নি
              </p>
              <p className="text-sm text-muted-foreground">
                এখনো কোনো আর্টিকেল প্রকাশিত হয়নি।
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {sorted.map((article, idx) => (
                <ArticleCard
                  key={String(article.id)}
                  article={article}
                  index={idx}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
