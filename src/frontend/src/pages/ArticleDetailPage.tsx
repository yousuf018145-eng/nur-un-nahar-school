import { Skeleton } from "@/components/ui/skeleton";
import { useArticle } from "@/hooks/useContent";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, CalendarDays, FileQuestion } from "lucide-react";

export default function ArticleDetailPage() {
  const { id } = useParams({ from: "/articles/$id" });
  const articleId = BigInt(id);
  const { data: article, isLoading } = useArticle(articleId);

  if (isLoading) {
    return (
      <div
        className="max-w-3xl mx-auto px-4 py-10 space-y-5"
        data-ocid="article-detail.loading_state"
      >
        <Skeleton className="h-6 w-24" />
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-4/5" />
      </div>
    );
  }

  if (!article) {
    return (
      <div
        className="max-w-3xl mx-auto px-4 py-20 text-center"
        data-ocid="article-detail.error_state"
      >
        <FileQuestion className="w-14 h-14 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-xl font-display font-bold text-foreground mb-2">
          আর্টিকেলটি পাওয়া যায়নি
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          এই আর্টিকেলটি মুছে ফেলা হয়েছে অথবা আর বিদ্যমান নেই।
        </p>
        <Link
          to="/articles"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-md font-medium hover:bg-primary/90 transition-smooth"
          data-ocid="article-detail.back_button"
        >
          <ArrowLeft className="w-4 h-4" />
          আর্টিকেল তালিকায় ফিরুন
        </Link>
      </div>
    );
  }

  return (
    <div data-ocid="article-detail.page">
      {/* Page header bar */}
      <section className="bg-primary text-primary-foreground py-8">
        <div className="max-w-3xl mx-auto px-4">
          <Link
            to="/articles"
            className="inline-flex items-center gap-1.5 text-sm opacity-80 hover:opacity-100 transition-smooth mb-4"
            data-ocid="article-detail.back_button"
          >
            <ArrowLeft className="w-4 h-4" />
            আর্টিকেল তালিকায় ফিরুন
          </Link>
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="w-5 h-5" />
            <span className="text-sm opacity-80">আর্টিকেল</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-display font-bold leading-snug">
            {article.title}
          </h1>
        </div>
      </section>

      {/* Article body */}
      <section className="bg-background py-10">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-card border border-border rounded-lg shadow-subtle overflow-hidden">
            <div className="p-6 border-b border-border bg-muted/30">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CalendarDays className="w-4 h-4" />
                <span>প্রকাশিত: {article.publishDate}</span>
              </div>
            </div>
            <div className="p-6">
              <div
                className="text-foreground leading-loose text-base whitespace-pre-wrap font-body"
                data-ocid="article-detail.content"
              >
                {article.body}
              </div>
            </div>
          </div>

          <div className="mt-8">
            <Link
              to="/articles"
              className="inline-flex items-center gap-2 border border-border text-foreground px-5 py-2.5 rounded-md font-medium hover:bg-muted/30 transition-smooth"
              data-ocid="article-detail.back_button_bottom"
            >
              <ArrowLeft className="w-4 h-4" />
              আর্টিকেল তালিকায় ফিরুন
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
