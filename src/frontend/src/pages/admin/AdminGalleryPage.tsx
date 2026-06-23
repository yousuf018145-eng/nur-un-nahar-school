import type { GalleryImage, GalleryImageInput } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddGalleryImage,
  useDeleteGalleryImage,
  useGalleryImages,
  useUpdateGalleryImage,
} from "@/hooks/useContent";
import { GalleryHorizontal, Pencil, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";

const EMPTY: GalleryImageInput = { title: "", description: "", imageUrl: "" };

function GalleryForm({
  initial,
  onSave,
  onCancel,
  loading,
}: {
  initial: GalleryImageInput;
  onSave: (v: GalleryImageInput) => void;
  onCancel: () => void;
  loading: boolean;
}) {
  const [form, setForm] = useState<GalleryImageInput>(initial);
  const set = (k: keyof GalleryImageInput, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  return (
    <div
      className="bg-secondary/30 border border-border rounded-lg p-5 space-y-4"
      data-ocid="admin.gallery.form"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="gal-title">শিরোনাম</Label>
          <Input
            id="gal-title"
            value={form.title}
            onChange={(e) => set("title", e.target.value)}
            placeholder="ছবির শিরোনাম"
            data-ocid="admin.gallery.title_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="gal-desc">বিবরণ</Label>
          <Input
            id="gal-desc"
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
            placeholder="ছবির বিবরণ"
            data-ocid="admin.gallery.description_input"
          />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="gal-url">ছবির URL</Label>
          <Input
            id="gal-url"
            value={form.imageUrl}
            onChange={(e) => set("imageUrl", e.target.value)}
            placeholder="https://example.com/image.jpg"
            data-ocid="admin.gallery.image_input"
          />
          {form.imageUrl && (
            <img
              src={form.imageUrl}
              alt="প্রিভিউ"
              className="mt-2 h-32 w-full object-cover rounded-md border border-border"
            />
          )}
        </div>
      </div>
      <div className="flex gap-2 justify-end">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onCancel}
          data-ocid="admin.gallery.cancel_button"
        >
          <X className="w-4 h-4 mr-1" /> বাতিল
        </Button>
        <Button
          type="button"
          size="sm"
          onClick={() => onSave(form)}
          disabled={loading || !form.title || !form.imageUrl}
          data-ocid="admin.gallery.save_button"
        >
          {loading ? "সংরক্ষণ হচ্ছে..." : "সংরক্ষণ করুন"}
        </Button>
      </div>
    </div>
  );
}

export default function AdminGalleryPage() {
  const { data: images, isLoading } = useGalleryImages();
  const addMutation = useAddGalleryImage();
  const updateMutation = useUpdateGalleryImage();
  const deleteMutation = useDeleteGalleryImage();

  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<bigint | null>(null);

  const handleAdd = (input: GalleryImageInput) =>
    addMutation.mutate(input, { onSuccess: () => setShowAdd(false) });

  const handleUpdate = (id: bigint, input: GalleryImageInput) =>
    updateMutation.mutate(
      { id, input },
      { onSuccess: () => setEditingId(null) },
    );

  const handleDelete = (id: bigint) => {
    if (confirm("এই ছবিটি গ্যালারি থেকে মুছে ফেলবেন?")) deleteMutation.mutate(id);
  };

  return (
    <div data-ocid="admin.gallery.page">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-display font-bold text-foreground">
            ফটো গ্যালারি ব্যবস্থাপনা
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            গ্যালারির ছবি যোগ, সম্পাদনা ও মুছে ফেলুন
          </p>
        </div>
        <Button
          type="button"
          size="sm"
          onClick={() => {
            setShowAdd(true);
            setEditingId(null);
          }}
          data-ocid="admin.gallery.add_button"
        >
          <Plus className="w-4 h-4 mr-1" /> নতুন যোগ করুন
        </Button>
      </div>

      {showAdd && (
        <div className="mb-6">
          <GalleryForm
            initial={EMPTY}
            onSave={handleAdd}
            onCancel={() => setShowAdd(false)}
            loading={addMutation.isPending}
          />
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="aspect-square rounded-lg" />
          ))}
        </div>
      ) : (images ?? []).length === 0 ? (
        <div
          className="text-center py-16 bg-muted/20 rounded-lg border border-border"
          data-ocid="admin.gallery.empty_state"
        >
          <GalleryHorizontal className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="font-display font-semibold text-foreground mb-1">
            কোনো ছবি নেই
          </p>
          <p className="text-sm text-muted-foreground">
            উপরের বোতাম দিয়ে গ্যালারিতে ছবি যোগ করুন
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {(images ?? []).map((image: GalleryImage, idx: number) => (
            <div
              key={String(image.id)}
              data-ocid={`admin.gallery.item.${idx + 1}`}
            >
              {editingId === image.id ? (
                <GalleryForm
                  initial={{
                    title: image.title,
                    description: image.description,
                    imageUrl: image.imageUrl,
                  }}
                  onSave={(input) => handleUpdate(image.id, input)}
                  onCancel={() => setEditingId(null)}
                  loading={updateMutation.isPending}
                />
              ) : (
                <div className="bg-card border border-border rounded-lg overflow-hidden flex items-center gap-3 shadow-subtle">
                  {image.imageUrl ? (
                    <img
                      src={image.imageUrl}
                      alt={image.title}
                      className="w-20 h-20 object-cover flex-shrink-0"
                    />
                  ) : (
                    <div className="w-20 h-20 bg-muted flex items-center justify-center flex-shrink-0">
                      <GalleryHorizontal className="w-6 h-6 text-muted-foreground" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1 py-2">
                    <p className="font-medium text-sm text-foreground">
                      {image.title}
                    </p>
                    {image.description && (
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                        {image.description}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-1.5 pr-3">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      aria-label="সম্পাদনা"
                      onClick={() => setEditingId(image.id)}
                      data-ocid={`admin.gallery.edit_button.${idx + 1}`}
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      aria-label="মুছুন"
                      onClick={() => handleDelete(image.id)}
                      data-ocid={`admin.gallery.delete_button.${idx + 1}`}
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
