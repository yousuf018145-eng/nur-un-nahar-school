import type { Article, ArticleInput } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useAddArticle,
  useArticles,
  useDeleteArticle,
  useUpdateArticle,
} from "@/hooks/useContent";
import { FileText, Pencil, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";

const EMPTY: ArticleInput = { title: "", body: "", publishDate: "" };

function ArticleForm({
  initial,
  onSave,
  onCancel,
  loading,
}: {
  initial: ArticleInput;
  onSave: (v: ArticleInput) => void;
  onCancel: () => void;
  loading: boolean;
}) {
  const [form, setForm] = useState<ArticleInput>(initial);
  const set = (k: keyof ArticleInput, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  return (
    <div
      className="bg-secondary/30 border border-border rounded-lg p-5 space-y-4"
      data-ocid="admin.articles.form"
    >
      <div className="space-y-1.5">
        <Label htmlFor="art-title">শিরোনাম</Label>
        <Input
          id="art-title"
          value={form.title}
          onChange={(e) => set("title", e.target.value)}
          placeholder="আর্টিকেলের শিরোনাম"
          data-ocid="admin.articles.title_input"
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="art-date">প্রকাশের তারিখ</Label>
        <Input
          id="art-date"
          type="date"
          value={form.publishDate}
          onChange={(e) => set("publishDate", e.target.value)}
          data-ocid="admin.articles.date_input"
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="art-body">বিষয়বস্তু</Label>
        <Textarea
          id="art-body"
          value={form.body}
          onChange={(e) => set("body", e.target.value)}
          placeholder="আর্টিকেলের বিষয়বস্তু লিখুন"
          rows={5}
          data-ocid="admin.articles.body_input"
        />
      </div>
      <div className="flex gap-2 justify-end">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onCancel}
          data-ocid="admin.articles.cancel_button"
        >
          <X className="w-4 h-4 mr-1" /> বাতিল
        </Button>
        <Button
          type="button"
          size="sm"
          onClick={() => onSave(form)}
          disabled={loading || !form.title || !form.body}
          data-ocid="admin.articles.save_button"
        >
          {loading ? "সংরক্ষণ হচ্ছে..." : "সংরক্ষণ করুন"}
        </Button>
      </div>
    </div>
  );
}

export default function AdminArticlesPage() {
  const { data: articles, isLoading } = useArticles();
  const addMutation = useAddArticle();
  const updateMutation = useUpdateArticle();
  const deleteMutation = useDeleteArticle();

  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<bigint | null>(null);

  const handleAdd = (input: ArticleInput) =>
    addMutation.mutate(input, { onSuccess: () => setShowAdd(false) });

  const handleUpdate = (id: bigint, input: ArticleInput) =>
    updateMutation.mutate(
      { id, input },
      { onSuccess: () => setEditingId(null) },
    );

  const handleDelete = (id: bigint) => {
    if (confirm("এই আর্টিকেলটি মুছে ফেলবেন?")) deleteMutation.mutate(id);
  };

  return (
    <div data-ocid="admin.articles.page">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-display font-bold text-foreground">
            আর্টিকেল ব্যবস্থাপনা
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            আর্টিকেল যোগ, সম্পাদনা ও মুছে ফেলুন
          </p>
        </div>
        <Button
          type="button"
          size="sm"
          onClick={() => {
            setShowAdd(true);
            setEditingId(null);
          }}
          data-ocid="admin.articles.add_button"
        >
          <Plus className="w-4 h-4 mr-1" /> নতুন যোগ করুন
        </Button>
      </div>

      {showAdd && (
        <div className="mb-6">
          <ArticleForm
            initial={EMPTY}
            onSave={handleAdd}
            onCancel={() => setShowAdd(false)}
            loading={addMutation.isPending}
          />
        </div>
      )}

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-16" />
          ))}
        </div>
      ) : (articles ?? []).length === 0 ? (
        <div
          className="text-center py-16 bg-muted/20 rounded-lg border border-border"
          data-ocid="admin.articles.empty_state"
        >
          <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="font-display font-semibold text-foreground mb-1">
            কোনো আর্টিকেল নেই
          </p>
          <p className="text-sm text-muted-foreground">
            উপরের বোতাম দিয়ে আর্টিকেল যোগ করুন
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {(articles ?? []).map((article: Article, idx: number) => (
            <div
              key={String(article.id)}
              data-ocid={`admin.articles.item.${idx + 1}`}
            >
              {editingId === article.id ? (
                <ArticleForm
                  initial={{
                    title: article.title,
                    body: article.body,
                    publishDate: article.publishDate,
                  }}
                  onSave={(input) => handleUpdate(article.id, input)}
                  onCancel={() => setEditingId(null)}
                  loading={updateMutation.isPending}
                />
              ) : (
                <div className="bg-card border border-border rounded-lg px-4 py-3 flex items-start gap-3 shadow-subtle">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <FileText className="w-4 h-4 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-sm text-foreground">
                      {article.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      প্রকাশিত: {article.publishDate}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {article.body}
                    </p>
                  </div>
                  <div className="flex gap-1.5 flex-shrink-0">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      aria-label="সম্পাদনা"
                      onClick={() => setEditingId(article.id)}
                      data-ocid={`admin.articles.edit_button.${idx + 1}`}
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      aria-label="মুছুন"
                      onClick={() => handleDelete(article.id)}
                      data-ocid={`admin.articles.delete_button.${idx + 1}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
