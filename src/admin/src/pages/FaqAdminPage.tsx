import { useState } from "react";
import { useFaqs, useAddFaq, useUpdateFaq, useDeleteFaq } from "@/hooks/useContent";
import type { Faq, FaqInput } from "../../../../src/frontend/src/backend";
import { Plus, Pencil, Trash2, X, Check } from "lucide-react";

function emptyForm(): FaqInput { return { question: "", answer: "" }; }

type ModalProps = { initial?: FaqInput; onSave: (d: FaqInput) => void; onClose: () => void; loading: boolean; title: string; };

function FaqModal({ initial, onSave, onClose, loading, title }: ModalProps) {
  const [form, setForm] = useState<FaqInput>(initial ?? emptyForm());
  const set = (k: keyof FaqInput, v: string) => setForm((f) => ({ ...f, [k]: v }));
  return (
    <div className="fixed inset-0 bg-foreground/30 z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl w-full max-w-lg shadow-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">{title}</h3>
          <button type="button" onClick={onClose} className="text-muted-foreground hover:text-foreground" data-ocid="faq.close_button"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground">Question *</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.question} onChange={(e) => set("question", e.target.value)} data-ocid="faq.input" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Answer *</label>
            <textarea rows={5} className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none" value={form.answer} onChange={(e) => set("answer", e.target.value)} data-ocid="faq.textarea" />
          </div>
        </div>
        <div className="flex justify-end gap-2 px-5 py-4 border-t border-border">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-input hover:bg-muted transition-colors" data-ocid="faq.cancel_button">Cancel</button>
          <button type="button" onClick={() => onSave(form)} disabled={loading || !form.question || !form.answer} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors" data-ocid="faq.submit_button">{loading ? "Saving..." : "Save"}</button>
        </div>
      </div>
    </div>
  );
}

export default function FaqAdminPage() {
  const { data: faqs = [], isLoading, isError } = useFaqs();
  const addFaq = useAddFaq();
  const updateFaq = useUpdateFaq();
  const deleteFaq = useDeleteFaq();
  const [modal, setModal] = useState<{ mode: "add" | "edit"; faq?: Faq } | null>(null);
  const [deletingId, setDeletingId] = useState<bigint | null>(null);

  const handleSave = (data: FaqInput) => {
    if (modal?.mode === "add") addFaq.mutate(data, { onSuccess: () => setModal(null) });
    else if (modal?.faq) updateFaq.mutate({ id: modal.faq.id, input: data }, { onSuccess: () => setModal(null) });
  };

  const handleDelete = (id: bigint) => {
    if (deletingId === id) { deleteFaq.mutate(id, { onSuccess: () => setDeletingId(null) }); }
    else { setDeletingId(id); setTimeout(() => setDeletingId(null), 3000); }
  };

  return (
    <div data-ocid="faq.page">
      {modal && <FaqModal title={modal.mode === "add" ? "Add FAQ" : "Edit FAQ"} initial={modal.faq ? { question: modal.faq.question, answer: modal.faq.answer } : undefined} onSave={handleSave} onClose={() => setModal(null)} loading={addFaq.isPending || updateFaq.isPending} />}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">FAQ</h2>
          <p className="text-sm text-muted-foreground mt-1">Manage frequently asked questions</p>
        </div>
        <button type="button" onClick={() => setModal({ mode: "add" })} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" data-ocid="faq.add_button"><Plus size={16} /> Add FAQ</button>
      </div>
      <div className="space-y-3">
        {isLoading ? (
          <div className="p-8 text-center bg-card border border-border rounded-xl" data-ocid="faq.loading_state"><div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" /></div>
        ) : isError ? (
          <div className="p-8 text-center text-sm text-destructive bg-card border border-border rounded-xl" data-ocid="faq.error_state">Failed to load FAQs.</div>
        ) : faqs.length === 0 ? (
          <div className="p-8 text-center bg-card border border-border rounded-xl" data-ocid="faq.empty_state"><p className="text-sm text-muted-foreground">No FAQs yet.</p></div>
        ) : (
          faqs.map((f, i) => (
            <div key={f.id.toString()} className="bg-card border border-border rounded-xl p-4" data-ocid={`faq.item.${i + 1}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-semibold text-foreground">{f.question}</p>
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{f.answer}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button type="button" onClick={() => setModal({ mode: "edit", faq: f })} className="p-1.5 rounded-md bg-primary/10 text-primary hover:bg-primary/20 transition-colors" data-ocid={`faq.edit_button.${i + 1}`}><Pencil size={14} /></button>
                  <button type="button" onClick={() => handleDelete(f.id)} disabled={deleteFaq.isPending} className={`p-1.5 rounded-md transition-colors ${deletingId === f.id ? "bg-destructive text-destructive-foreground" : "bg-destructive/10 text-destructive hover:bg-destructive/20"}`} data-ocid={`faq.delete_button.${i + 1}`}>
                    {deletingId === f.id ? <Check size={14} /> : <Trash2 size={14} />}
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
