import { useState } from "react";
import { useArticles, useAddArticle, useUpdateArticle, useDeleteArticle } from "@/hooks/useContent";
import type { Article, ArticleInput } from "../../../../src/frontend/src/backend";
import { Plus, Pencil, Trash2, X, Check } from "lucide-react";

function today() { return new Date().toISOString().split("T")[0]; }
function emptyForm(): ArticleInput { return { title: "", body: "", publishDate: today() }; }

type ModalProps = { initial?: ArticleInput; onSave: (d: ArticleInput) => void; onClose: () => void; loading: boolean; title: string; };

function ArticleModal({ initial, onSave, onClose, loading, title }: ModalProps) {
  const [form, setForm] = useState<ArticleInput>(initial ?? emptyForm());
  const set = (k: keyof ArticleInput, v: string) => setForm((f) => ({ ...f, [k]: v }));
  return (
    <div className="fixed inset-0 bg-foreground/30 z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl w-full max-w-2xl shadow-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">{title}</h3>
          <button type="button" onClick={onClose} className="text-muted-foreground hover:text-foreground" data-ocid="articles.close_button"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground">Title *</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.title} onChange={(e) => set("title", e.target.value)} data-ocid="articles.input" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Publish Date</label>
            <input type="date" className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.publishDate} onChange={(e) => set("publishDate", e.target.value)} data-ocid="articles.date_input" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Body *</label>
            <textarea rows={8} className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none" value={form.body} onChange={(e) => set("body", e.target.value)} data-ocid="articles.textarea" />
          </div>
        </div>
        <div className="flex justify-end gap-2 px-5 py-4 border-t border-border">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-input hover:bg-muted transition-colors" data-ocid="articles.cancel_button">Cancel</button>
          <button type="button" onClick={() => onSave(form)} disabled={loading || !form.title || !form.body} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors" data-ocid="articles.submit_button">{loading ? "Saving..." : "Save"}</button>
        </div>
      </div>
    </div>
  );
}

export default function ArticlesAdminPage() {
  const { data: articles = [], isLoading, isError } = useArticles();
  const addArticle = useAddArticle();
  const updateArticle = useUpdateArticle();
  const deleteArticle = useDeleteArticle();
  const [modal, setModal] = useState<{ mode: "add" | "edit"; article?: Article } | null>(null);
  const [deletingId, setDeletingId] = useState<bigint | null>(null);

  const handleSave = (data: ArticleInput) => {
    if (modal?.mode === "add") addArticle.mutate(data, { onSuccess: () => setModal(null) });
    else if (modal?.article) updateArticle.mutate({ id: modal.article.id, input: data }, { onSuccess: () => setModal(null) });
  };

  const handleDelete = (id: bigint) => {
    if (deletingId === id) { deleteArticle.mutate(id, { onSuccess: () => setDeletingId(null) }); }
    else { setDeletingId(id); setTimeout(() => setDeletingId(null), 3000); }
  };

  return (
    <div data-ocid="articles.page">
      {modal && <ArticleModal title={modal.mode === "add" ? "Add Article" : "Edit Article"} initial={modal.article ? { title: modal.article.title, body: modal.article.body, publishDate: modal.article.publishDate } : undefined} onSave={handleSave} onClose={() => setModal(null)} loading={addArticle.isPending || updateArticle.isPending} />}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Articles</h2>
          <p className="text-sm text-muted-foreground mt-1">Manage school articles and news</p>
        </div>
        <button type="button" onClick={() => setModal({ mode: "add" })} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" data-ocid="articles.add_button"><Plus size={16} /> Add Article</button>
      </div>
      <div className="space-y-3">
        {isLoading ? (
          <div className="p-8 text-center bg-card border border-border rounded-xl" data-ocid="articles.loading_state"><div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" /></div>
        ) : isError ? (
          <div className="p-8 text-center text-sm text-destructive bg-card border border-border rounded-xl" data-ocid="articles.error_state">Failed to load articles.</div>
        ) : articles.length === 0 ? (
          <div className="p-8 text-center bg-card border border-border rounded-xl" data-ocid="articles.empty_state"><p className="text-sm text-muted-foreground">No articles yet.</p></div>
        ) : (
          articles.map((a, i) => (
            <div key={a.id.toString()} className="bg-card border border-border rounded-xl p-4" data-ocid={`articles.item.${i + 1}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-semibold text-foreground">{a.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{a.publishDate}</p>
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{a.body}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button type="button" onClick={() => setModal({ mode: "edit", article: a })} className="p-1.5 rounded-md bg-primary/10 text-primary hover:bg-primary/20 transition-colors" data-ocid={`articles.edit_button.${i + 1}`}><Pencil size={14} /></button>
                  <button type="button" onClick={() => handleDelete(a.id)} disabled={deleteArticle.isPending} className={`p-1.5 rounded-md transition-colors ${deletingId === a.id ? "bg-destructive text-destructive-foreground" : "bg-destructive/10 text-destructive hover:bg-destructive/20"}`} data-ocid={`articles.delete_button.${i + 1}`}>
                    {deletingId === a.id ? <Check size={14} /> : <Trash2 size={14} />}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
