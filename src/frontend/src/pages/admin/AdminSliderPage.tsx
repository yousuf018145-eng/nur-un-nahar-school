import type { SliderImage, SliderImageInput } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddSliderImage,
  useDeleteSliderImage,
  useSliderImages,
  useUpdateSliderImage,
} from "@/hooks/useContent";
import { ImageIcon, Pencil, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";

const EMPTY: SliderImageInput = {
  title: "",
  caption: "",
  displayOrder: BigInt(0),
  imageUrl: "",
};

function SliderForm({
  initial,
  onSave,
  onCancel,
  loading,
}: {
  initial: SliderImageInput;
  onSave: (v: SliderImageInput) => void;
  onCancel: () => void;
  loading: boolean;
}) {
  const [form, setForm] = useState<SliderImageInput>(initial);
  const setStr = (k: keyof SliderImageInput, v: string) =>
    setForm((f) => ({
      ...f,
      [k]: k === "displayOrder" ? BigInt(v || "0") : v,
    }));

  return (
    <div
      className="bg-secondary/30 border border-border rounded-lg p-5 space-y-4"
      data-ocid="admin.slider.form"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="sl-title">শিরোনাম</Label>
          <Input
            id="sl-title"
            value={form.title}
            onChange={(e) => setStr("title", e.target.value)}
            placeholder="স্লাইডারের শিরোনাম"
            data-ocid="admin.slider.title_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="sl-order">ক্রম</Label>
          <Input
            id="sl-order"
            type="number"
            value={String(form.displayOrder)}
            onChange={(e) => setStr("displayOrder", e.target.value)}
            placeholder="প্রদর্শনের ক্রম"
            data-ocid="admin.slider.order_input"
          />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="sl-caption">বিবরণ</Label>
          <Input
            id="sl-caption"
            value={form.caption}
            onChange={(e) => setStr("caption", e.target.value)}
            placeholder="ছবির সংক্ষিপ্ত বিবরণ"
            data-ocid="admin.slider.caption_input"
          />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="sl-url">ছবির URL</Label>
          <Input
            id="sl-url"
            value={form.imageUrl}
            onChange={(e) => setStr("imageUrl", e.target.value)}
            placeholder="https://example.com/image.jpg"
            data-ocid="admin.slider.image_input"
          />
          {form.imageUrl && (
            <img
              src={form.imageUrl}
              alt="প্রিভিউ"
              className="mt-2 h-24 w-full object-cover rounded-md border border-border"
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
          data-ocid="admin.slider.cancel_button"
        >
          <X className="w-4 h-4 mr-1" /> বাতিল
        </Button>
        <Button
          type="button"
          size="sm"
          onClick={() => onSave(form)}
          disabled={loading || !form.title || !form.imageUrl}
          data-ocid="admin.slider.save_button"
        >
          {loading ? "সংরক্ষণ হচ্ছে..." : "সংরক্ষণ করুন"}
        </Button>
      </div>
    </div>
  );
}

export default function AdminSliderPage() {
  const { data: sliders, isLoading } = useSliderImages();
  const addMutation = useAddSliderImage();
  const updateMutation = useUpdateSliderImage();
  const deleteMutation = useDeleteSliderImage();

  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<bigint | null>(null);

  const handleAdd = (input: SliderImageInput) =>
    addMutation.mutate(input, { onSuccess: () => setShowAdd(false) });

  const handleUpdate = (id: bigint, input: SliderImageInput) =>
    updateMutation.mutate(
      { id, input },
      { onSuccess: () => setEditingId(null) },
    );

  const handleDelete = (id: bigint) => {
    if (confirm("এই স্লাইডারটি মুছে ফেলবেন?")) deleteMutation.mutate(id);
  };

  return (
    <div data-ocid="admin.slider.page">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-display font-bold text-foreground">
            স্লাইডার ব্যবস্থাপনা
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            হোম পেজ স্লাইডারের ছবি যোগ ও পরিচালনা করুন
          </p>
        </div>
        <Button
          type="button"
          size="sm"
          onClick={() => {
            setShowAdd(true);
            setEditingId(null);
          }}
          data-ocid="admin.slider.add_button"
        >
          <Plus className="w-4 h-4 mr-1" /> নতুন যোগ করুন
        </Button>
      </div>

      {showAdd && (
        <div className="mb-6">
          <SliderForm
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
            <Skeleton key={i} className="h-20" />
          ))}
        </div>
      ) : (sliders ?? []).length === 0 ? (
        <div
          className="text-center py-16 bg-muted/20 rounded-lg border border-border"
          data-ocid="admin.slider.empty_state"
        >
          <ImageIcon className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="font-display font-semibold text-foreground mb-1">
            কোনো স্লাইডার নেই
          </p>
          <p className="text-sm text-muted-foreground">
            উপরের বোতাম দিয়ে স্লাইডার ছবি যোগ করুন
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {(sliders ?? [])
            .slice()
            .sort((a, b) => Number(a.displayOrder) - Number(b.displayOrder))
            .map((slider: SliderImage, idx: number) => (
              <div
                key={String(slider.id)}
                data-ocid={`admin.slider.item.${idx + 1}`}
              >
                {editingId === slider.id ? (
                  <SliderForm
                    initial={{
                      title: slider.title,
                      caption: slider.caption,
                      displayOrder: slider.displayOrder,
                      imageUrl: slider.imageUrl,
                    }}
                    onSave={(input) => handleUpdate(slider.id, input)}
                    onCancel={() => setEditingId(null)}
                    loading={updateMutation.isPending}
                  />
                ) : (
                  <div className="bg-card border border-border rounded-lg overflow-hidden flex items-center gap-3 shadow-subtle">
                    {slider.imageUrl ? (
                      <img
                        src={slider.imageUrl}
                        alt={slider.title}
                        className="w-24 h-16 object-cover flex-shrink-0"
                      />
                    ) : (
                      <div className="w-24 h-16 bg-muted flex items-center justify-center flex-shrink-0">
                        <ImageIcon className="w-6 h-6 text-muted-foreground" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1 py-2">
                      <p className="font-medium text-sm text-foreground">
                        {slider.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        ক্রম: {String(slider.displayOrder)}
                        {slider.caption && ` | ${slider.caption}`}
                      </p>
                    </div>
                    <div className="flex gap-1.5 pr-3">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        aria-label="সম্পাদনা"
                        onClick={() => setEditingId(slider.id)}
                        data-ocid={`admin.slider.edit_button.${idx + 1}`}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        aria-label="মুছুন"
                        onClick={() => handleDelete(slider.id)}
                        data-ocid={`admin.slider.delete_button.${idx + 1}`}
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
