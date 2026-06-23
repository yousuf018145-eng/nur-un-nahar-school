import type { Notice, NoticeInput } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useAddNotice,
  useDeleteNotice,
  useNotices,
  useUpdateNotice,
} from "@/hooks/useSchool";
import { Bell, Pencil, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";

const EMPTY_INPUT: NoticeInput = { title: "", content: "", date: "" };

function NoticeForm({
  initial,
  onSave,
  onCancel,
  loading,
}: {
  initial: NoticeInput;
  onSave: (v: NoticeInput) => void;
  onCancel: () => void;
  loading: boolean;
}) {
  const [form, setForm] = useState<NoticeInput>(initial);
  const set = (k: keyof NoticeInput, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  return (
    <div
      className="bg-secondary/30 border border-border rounded-lg p-5 space-y-4"
      data-ocid="admin.notices.form"
    >
      <div className="space-y-1.5">
        <Label htmlFor="n-title">শিরোনাম</Label>
        <Input
          id="n-title"
          value={form.title}
          onChange={(e) => set("title", e.target.value)}
          placeholder="নোটিশের শিরোনাম"
          data-ocid="admin.notices.title_input"
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="n-date">তারিখ</Label>
        <Input
          id="n-date"
          value={form.date}
          onChange={(e) => set("date", e.target.value)}
          placeholder="যেমন: ২০২৬-০৫-১৭"
          data-ocid="admin.notices.date_input"
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="n-content">বিবরণ</Label>
        <Textarea
          id="n-content"
          value={form.content}
          onChange={(e) => set("content", e.target.value)}
          placeholder="নোটিশের বিস্তারিত বিবরণ..."
          rows={4}
          data-ocid="admin.notices.content_textarea"
        />
      </div>
      <div className="flex gap-2 justify-end">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onCancel}
          data-ocid="admin.notices.cancel_button"
        >
          <X className="w-4 h-4 mr-1" /> বাতিল
        </Button>
        <Button
          type="button"
          size="sm"
          onClick={() => onSave(form)}
          disabled={loading || !form.title || !form.date}
          data-ocid="admin.notices.save_button"
        >
          {loading ? "সংরক্ষণ হচ্ছে..." : "সংরক্ষণ করুন"}
        </Button>
      </div>
    </div>
  );
}

export default function AdminNoticesPage() {
  const { data: notices, isLoading } = useNotices();
  const addMutation = useAddNotice();
  const updateMutation = useUpdateNotice();
  const deleteMutation = useDeleteNotice();

  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<bigint | null>(null);

  const handleAdd = (input: NoticeInput) => {
    addMutation.mutate(input, { onSuccess: () => setShowAdd(false) });
  };

  const handleUpdate = (id: bigint, input: NoticeInput) => {
    updateMutation.mutate(
      { id, input },
      { onSuccess: () => setEditingId(null) },
    );
  };

  const handleDelete = (id: bigint) => {
    if (confirm("এই নোটিশটি মুছে ফেলবেন?")) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div data-ocid="admin.notices.page">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-display font-bold text-foreground">
            নোটিশ ব্যবস্থাপনা
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            নোটিশ যোগ, সম্পাদনা ও মুছে ফেলুন
          </p>
        </div>
        <Button
          type="button"
          size="sm"
          onClick={() => {
            setShowAdd(true);
            setEditingId(null);
          }}
          data-ocid="admin.notices.add_button"
        >
          <Plus className="w-4 h-4 mr-1" /> নতুন যোগ করুন
        </Button>
      </div>

      {showAdd && (
        <div className="mb-6">
          <NoticeForm
            initial={EMPTY_INPUT}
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
      ) : (notices ?? []).length === 0 ? (
        <div
          className="text-center py-16 bg-muted/20 rounded-lg border border-border"
          data-ocid="admin.notices.empty_state"
        >
          <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="font-display font-semibold text-foreground mb-1">
            কোনো নোটিশ নেই
          </p>
          <p className="text-sm text-muted-foreground">
            উপরের বোতাম দিয়ে নোটিশ যোগ করুন
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {(notices ?? []).map((notice: Notice, idx: number) => (
            <div
              key={String(notice.id)}
              data-ocid={`admin.notices.item.${idx + 1}`}
            >
              {editingId === notice.id ? (
                <NoticeForm
                  initial={{
                    title: notice.title,
                    content: notice.content,
                    date: notice.date,
                  }}
                  onSave={(input) => handleUpdate(notice.id, input)}
                  onCancel={() => setEditingId(null)}
                  loading={updateMutation.isPending}
                />
              ) : (
                <div className="bg-card border border-border rounded-lg px-4 py-3 flex items-start gap-3 shadow-subtle">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bell className="w-4 h-4 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-sm text-foreground">
                      {notice.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {notice.date}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {notice.content}
                    </p>
                  </div>
                  <div className="flex gap-1.5 flex-shrink-0">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      aria-label="সম্পাদনা"
                      onClick={() => setEditingId(notice.id)}
                      data-ocid={`admin.notices.edit_button.${idx + 1}`}
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      aria-label="মুছুন"
                      onClick={() => handleDelete(notice.id)}
                      data-ocid={`admin.notices.delete_button.${idx + 1}`}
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
