import { useState } from "react";
import { useNotices, useAddNotice, useUpdateNotice, useDeleteNotice } from "@/hooks/useSchool";
import type { Notice, NoticeInput } from "../../../../src/frontend/src/backend";
import { Plus, Pencil, Trash2, X, Check } from "lucide-react";

function today() { return new Date().toISOString().split("T")[0]; }
function emptyForm(): NoticeInput { return { title: "", content: "", date: today() }; }

type ModalProps = { initial?: NoticeInput; onSave: (d: NoticeInput) => void; onClose: () => void; loading: boolean; title: string; };

function NoticeModal({ initial, onSave, onClose, loading, title }: ModalProps) {
  const [form, setForm] = useState<NoticeInput>(initial ?? emptyForm());
  const set = (k: keyof NoticeInput, v: string) => setForm((f) => ({ ...f, [k]: v }));
  return (
    <div className="fixed inset-0 bg-foreground/30 z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl w-full max-w-lg shadow-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">{title}</h3>
          <button type="button" onClick={onClose} className="text-muted-foreground hover:text-foreground" data-ocid="notices.close_button"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground">Title *</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.title} onChange={(e) => set("title", e.target.value)} data-ocid="notices.input" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Date</label>
            <input type="date" className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.date} onChange={(e) => set("date", e.target.value)} data-ocid="notices.date_input" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Content *</label>
            <textarea rows={5} className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none" value={form.content} onChange={(e) => set("content", e.target.value)} data-ocid="notices.textarea" />
          </div>
        </div>
        <div className="flex justify-end gap-2 px-5 py-4 border-t border-border">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-input hover:bg-muted transition-colors" data-ocid="notices.cancel_button">Cancel</button>
          <button type="button" onClick={() => onSave(form)} disabled={loading || !form.title || !form.content} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors" data-ocid="notices.submit_button">{loading ? "Saving..." : "Save"}</button>
        </div>
      </div>
    </div>
  );
}

export default function NoticesAdminPage() {
  const { data: notices = [], isLoading, isError } = useNotices();
  const addNotice = useAddNotice();
  const updateNotice = useUpdateNotice();
  const deleteNotice = useDeleteNotice();
  const [modal, setModal] = useState<{ mode: "add" | "edit"; notice?: Notice } | null>(null);
  const [deletingId, setDeletingId] = useState<bigint | null>(null);
  const [search, setSearch] = useState("");

  const filtered = notices.filter((n) => n.title.toLowerCase().includes(search.toLowerCase()));

  const handleSave = (data: NoticeInput) => {
    if (modal?.mode === "add") addNotice.mutate(data, { onSuccess: () => setModal(null) });
    else if (modal?.notice) updateNotice.mutate({ id: modal.notice.id, input: data }, { onSuccess: () => setModal(null) });
  };

  const handleDelete = (id: bigint) => {
    if (deletingId === id) { deleteNotice.mutate(id, { onSuccess: () => setDeletingId(null) }); }
    else { setDeletingId(id); setTimeout(() => setDeletingId(null), 3000); }
  };

  return (
    <div data-ocid="notices.page">
      {modal && <NoticeModal title={modal.mode === "add" ? "Add Notice" : "Edit Notice"} initial={modal.notice ? { title: modal.notice.title, content: modal.notice.content, date: modal.notice.date } : undefined} onSave={handleSave} onClose={() => setModal(null)} loading={addNotice.isPending || updateNotice.isPending} />}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Notices</h2>
          <p className="text-sm text-muted-foreground mt-1">Manage school notice board</p>
        </div>
        <button type="button" onClick={() => setModal({ mode: "add" })} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" data-ocid="notices.add_button"><Plus size={16} /> Add Notice</button>
      </div>
      <div className="mb-4">
        <input type="text" placeholder="Search notices..." className="w-full max-w-sm px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={search} onChange={(e) => setSearch(e.target.value)} data-ocid="notices.search_input" />
      </div>
      <div className="space-y-3">
        {isLoading ? (
          <div className="p-8 text-center bg-card border border-border rounded-xl" data-ocid="notices.loading_state"><div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" /></div>
        ) : isError ? (
          <div className="p-8 text-center text-sm text-destructive bg-card border border-border rounded-xl" data-ocid="notices.error_state">Failed to load notices.</div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-center bg-card border border-border rounded-xl" data-ocid="notices.empty_state"><p className="text-sm text-muted-foreground">No notices found.</p></div>
        ) : (
          filtered.map((n, i) => (
            <div key={n.id.toString()} className="bg-card border border-border rounded-xl p-4" data-ocid={`notices.item.${i + 1}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-semibold text-foreground">{n.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{n.date}</p>
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{n.content}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button type="button" onClick={() => setModal({ mode: "edit", notice: n })} className="p-1.5 rounded-md bg-primary/10 text-primary hover:bg-primary/20 transition-colors" data-ocid={`notices.edit_button.${i + 1}`}><Pencil size={14} /></button>
                  <button type="button" onClick={() => handleDelete(n.id)} disabled={deleteNotice.isPending} className={`p-1.5 rounded-md transition-colors ${deletingId === n.id ? "bg-destructive text-destructive-foreground" : "bg-destructive/10 text-destructive hover:bg-destructive/20"}`} data-ocid={`notices.delete_button.${i + 1}`}>
                    {deletingId === n.id ? <Check size={14} /> : <Trash2 size={14} />}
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
