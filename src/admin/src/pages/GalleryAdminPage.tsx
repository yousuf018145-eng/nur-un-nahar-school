import { useState } from "react";
import { useGalleryImages, useAddGalleryImage, useUpdateGalleryImage, useDeleteGalleryImage } from "@/hooks/useContent";
import type { GalleryImage, GalleryImageInput } from "../../../../src/frontend/src/backend";
import { Plus, Pencil, Trash2, X, Check, Image } from "lucide-react";

function emptyForm(): GalleryImageInput { return { title: "", description: "", imageUrl: "" }; }

type ModalProps = { initial?: GalleryImageInput; onSave: (d: GalleryImageInput) => void; onClose: () => void; loading: boolean; title: string; };

function GalleryModal({ initial, onSave, onClose, loading, title }: ModalProps) {
  const [form, setForm] = useState<GalleryImageInput>(initial ?? emptyForm());
  const set = (k: keyof GalleryImageInput, v: string) => setForm((f) => ({ ...f, [k]: v }));
  return (
    <div className="fixed inset-0 bg-foreground/30 z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl w-full max-w-md shadow-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">{title}</h3>
          <button type="button" onClick={onClose} className="text-muted-foreground hover:text-foreground" data-ocid="gallery.close_button"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground">Title *</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.title} onChange={(e) => set("title", e.target.value)} data-ocid="gallery.input" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Image URL *</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="https://..." value={form.imageUrl} onChange={(e) => set("imageUrl", e.target.value)} data-ocid="gallery.url_input" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Description</label>
            <textarea rows={3} className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none" value={form.description} onChange={(e) => set("description", e.target.value)} data-ocid="gallery.textarea" />
          </div>
        </div>
        <div className="flex justify-end gap-2 px-5 py-4 border-t border-border">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-input hover:bg-muted transition-colors" data-ocid="gallery.cancel_button">Cancel</button>
          <button type="button" onClick={() => onSave(form)} disabled={loading || !form.title || !form.imageUrl} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors" data-ocid="gallery.submit_button">{loading ? "Saving..." : "Save"}</button>
        </div>
      </div>
    </div>
  );
}

export default function GalleryAdminPage() {
  const { data: images = [], isLoading, isError } = useGalleryImages();
  const addImage = useAddGalleryImage();
  const updateImage = useUpdateGalleryImage();
  const deleteImage = useDeleteGalleryImage();
  const [modal, setModal] = useState<{ mode: "add" | "edit"; image?: GalleryImage } | null>(null);
  const [deletingId, setDeletingId] = useState<bigint | null>(null);

  const handleSave = (data: GalleryImageInput) => {
    if (modal?.mode === "add") addImage.mutate(data, { onSuccess: () => setModal(null) });
    else if (modal?.image) updateImage.mutate({ id: modal.image.id, input: data }, { onSuccess: () => setModal(null) });
  };

  const handleDelete = (id: bigint) => {
    if (deletingId === id) { deleteImage.mutate(id, { onSuccess: () => setDeletingId(null) }); }
    else { setDeletingId(id); setTimeout(() => setDeletingId(null), 3000); }
  };

  return (
    <div data-ocid="gallery.page">
      {modal && <GalleryModal title={modal.mode === "add" ? "Add Image" : "Edit Image"} initial={modal.image ? { title: modal.image.title, description: modal.image.description, imageUrl: modal.image.imageUrl } : undefined} onSave={handleSave} onClose={() => setModal(null)} loading={addImage.isPending || updateImage.isPending} />}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Photo Gallery</h2>
          <p className="text-sm text-muted-foreground mt-1">Manage school photo gallery</p>
        </div>
        <button type="button" onClick={() => setModal({ mode: "add" })} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" data-ocid="gallery.add_button"><Plus size={16} /> Add Image</button>
      </div>
      {isLoading ? (
        <div className="p-8 text-center bg-card border border-border rounded-xl" data-ocid="gallery.loading_state"><div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" /></div>
      ) : isError ? (
        <div className="p-8 text-center text-sm text-destructive bg-card border border-border rounded-xl" data-ocid="gallery.error_state">Failed to load gallery.</div>
      ) : images.length === 0 ? (
        <div className="p-12 text-center bg-card border border-border rounded-xl" data-ocid="gallery.empty_state">
          <Image size={40} className="mx-auto text-muted-foreground/40 mb-3" />
          <p className="text-sm text-muted-foreground">No images yet. Add your first photo.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <div key={img.id.toString()} className="group relative bg-card border border-border rounded-xl overflow-hidden" data-ocid={`gallery.item.${i + 1}`}>
              <div className="aspect-square bg-muted">
                <img src={img.imageUrl} alt={img.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-2">
                <p className="text-xs font-medium text-foreground truncate">{img.title}</p>
              </div>
              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button type="button" onClick={() => setModal({ mode: "edit", image: img })} className="p-1.5 rounded-md bg-card/90 text-primary hover:bg-card shadow-sm" data-ocid={`gallery.edit_button.${i + 1}`}><Pencil size={12} /></button>
                <button type="button" onClick={() => handleDelete(img.id)} className={`p-1.5 rounded-md shadow-sm transition-colors ${deletingId === img.id ? "bg-destructive text-destructive-foreground" : "bg-card/90 text-destructive hover:bg-card"}`} data-ocid={`gallery.delete_button.${i + 1}`}>
                  {deletingId === img.id ? <Check size={12} /> : <Trash2 size={12} />}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
