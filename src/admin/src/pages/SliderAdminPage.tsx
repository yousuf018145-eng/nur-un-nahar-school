import { useState } from "react";
import { useSliderImages, useAddSliderImage, useUpdateSliderImage, useDeleteSliderImage } from "@/hooks/useContent";
import type { SliderImage, SliderImageInput } from "../../../../src/frontend/src/backend";
import { Plus, Pencil, Trash2, X, Check } from "lucide-react";

function emptyForm(): SliderImageInput { return { title: "", caption: "", imageUrl: "", displayOrder: BigInt(0) }; }

type ModalProps = { initial?: SliderImageInput; onSave: (d: SliderImageInput) => void; onClose: () => void; loading: boolean; title: string; };

function SliderModal({ initial, onSave, onClose, loading, title }: ModalProps) {
  const [form, setForm] = useState<SliderImageInput>(initial ?? emptyForm());
  const setStr = (k: keyof SliderImageInput, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const setOrder = (v: string) => setForm((f) => ({ ...f, displayOrder: BigInt(v || 0) }));
  return (
    <div className="fixed inset-0 bg-foreground/30 z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl w-full max-w-md shadow-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">{title}</h3>
          <button type="button" onClick={onClose} className="text-muted-foreground hover:text-foreground" data-ocid="slider.close_button"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground">Title *</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.title} onChange={(e) => setStr("title", e.target.value)} data-ocid="slider.input" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Image URL *</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="https://..." value={form.imageUrl} onChange={(e) => setStr("imageUrl", e.target.value)} data-ocid="slider.url_input" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Caption</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.caption} onChange={(e) => setStr("caption", e.target.value)} data-ocid="slider.caption_input" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Display Order</label>
            <input type="number" className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.displayOrder.toString()} onChange={(e) => setOrder(e.target.value)} data-ocid="slider.order_input" />
          </div>
        </div>
        <div className="flex justify-end gap-2 px-5 py-4 border-t border-border">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-input hover:bg-muted transition-colors" data-ocid="slider.cancel_button">Cancel</button>
          <button type="button" onClick={() => onSave(form)} disabled={loading || !form.title || !form.imageUrl} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors" data-ocid="slider.submit_button">{loading ? "Saving..." : "Save"}</button>
        </div>
      </div>
    </div>
  );
}

export default function SliderAdminPage() {
  const { data: slides = [], isLoading, isError } = useSliderImages();
  const addSlide = useAddSliderImage();
  const updateSlide = useUpdateSliderImage();
  const deleteSlide = useDeleteSliderImage();
  const [modal, setModal] = useState<{ mode: "add" | "edit"; slide?: SliderImage } | null>(null);
  const [deletingId, setDeletingId] = useState<bigint | null>(null);

  const sorted = [...slides].sort((a, b) => Number(a.displayOrder - b.displayOrder));

  const handleSave = (data: SliderImageInput) => {
    if (modal?.mode === "add") addSlide.mutate(data, { onSuccess: () => setModal(null) });
    else if (modal?.slide) updateSlide.mutate({ id: modal.slide.id, input: data }, { onSuccess: () => setModal(null) });
  };

  const handleDelete = (id: bigint) => {
    if (deletingId === id) { deleteSlide.mutate(id, { onSuccess: () => setDeletingId(null) }); }
    else { setDeletingId(id); setTimeout(() => setDeletingId(null), 3000); }
  };

  return (
    <div data-ocid="slider.page">
      {modal && <SliderModal title={modal.mode === "add" ? "Add Slide" : "Edit Slide"} initial={modal.slide ? { title: modal.slide.title, caption: modal.slide.caption, imageUrl: modal.slide.imageUrl, displayOrder: modal.slide.displayOrder } : undefined} onSave={handleSave} onClose={() => setModal(null)} loading={addSlide.isPending || updateSlide.isPending} />}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Slider</h2>
          <p className="text-sm text-muted-foreground mt-1">Manage homepage slider images</p>
        </div>
        <button type="button" onClick={() => setModal({ mode: "add" })} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" data-ocid="slider.add_button"><Plus size={16} /> Add Slide</button>
      </div>
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center" data-ocid="slider.loading_state"><div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" /></div>
        ) : isError ? (
          <div className="p-8 text-center text-sm text-destructive" data-ocid="slider.error_state">Failed to load slides.</div>
        ) : sorted.length === 0 ? (
          <div className="p-8 text-center" data-ocid="slider.empty_state"><p className="text-sm text-muted-foreground">No slides yet.</p></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted/40 border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Order</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Title</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Caption</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((s, i) => (
                  <tr key={s.id.toString()} className="border-b border-border hover:bg-muted/40 transition-colors" data-ocid={`slider.item.${i + 1}`}>
                    <td className="px-4 py-3 text-sm font-mono text-foreground">{s.displayOrder.toString()}</td>
                    <td className="px-4 py-3 text-sm font-medium text-foreground">{s.title}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{s.caption || "—"}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => setModal({ mode: "edit", slide: s })} className="p-1.5 rounded-md bg-primary/10 text-primary hover:bg-primary/20 transition-colors" data-ocid={`slider.edit_button.${i + 1}`}><Pencil size={14} /></button>
                        <button type="button" onClick={() => handleDelete(s.id)} className={`p-1.5 rounded-md transition-colors ${deletingId === s.id ? "bg-destructive text-destructive-foreground" : "bg-destructive/10 text-destructive hover:bg-destructive/20"}`} data-ocid={`slider.delete_button.${i + 1}`}>
                          {deletingId === s.id ? <Check size={14} /> : <Trash2 size={14} />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
