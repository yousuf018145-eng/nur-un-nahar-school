import type { Faq, FaqInput } from "@/backend";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useAddFaq,
  useDeleteFaq,
  useFaqs,
  useUpdateFaq,
} from "@/hooks/useContent";
import { HelpCircle, Pencil, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";

const EMPTY: FaqInput = { question: "", answer: "" };

function FaqForm({
  initial,
  onSave,
  onCancel,
  loading,
}: {
  initial: FaqInput;
  onSave: (v: FaqInput) => void;
  onCancel: () => void;
  loading: boolean;
}) {
  const [form, setForm] = useState<FaqInput>(initial);
  const set = (k: keyof FaqInput, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  return (
    <div
      className="bg-secondary/30 border border-border rounded-lg p-5 space-y-4"
      data-ocid="admin.faq.form"
    >
      <div className="space-y-1.5">
        <Label htmlFor="faq-q">প্রশ্ন</Label>
        <Textarea
          id="faq-q"
          value={form.question}
          onChange={(e) => set("question", e.target.value)}
          placeholder="জিজ্ঞাসার প্রশ্নটি লিখুন"
          rows={2}
          data-ocid="admin.faq.question_input"
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="faq-a">উত্তর</Label>
        <Textarea
          id="faq-a"
          value={form.answer}
          onChange={(e) => set("answer", e.target.value)}
          placeholder="প্রশ্নের উত্তর লিখুন"
          rows={4}
          data-ocid="admin.faq.answer_input"
        />
      </div>
      <div className="flex gap-2 justify-end">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onCancel}
          data-ocid="admin.faq.cancel_button"
        >
          <X className="w-4 h-4 mr-1" /> বাতিল
        </Button>
        <Button
          type="button"
          size="sm"
          onClick={() => onSave(form)}
          disabled={loading || !form.question || !form.answer}
          data-ocid="admin.faq.save_button"
        >
          {loading ? "সংরক্ষণ হচ্ছে..." : "সংরক্ষণ করুন"}
        </Button>
      </div>
    </div>
  );
}

export default function AdminFaqPage() {
  const { data: faqs, isLoading } = useFaqs();
  const addMutation = useAddFaq();
  const updateMutation = useUpdateFaq();
  const deleteMutation = useDeleteFaq();

  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [expandedId, setExpandedId] = useState<bigint | null>(null);

  const handleAdd = (input: FaqInput) =>
    addMutation.mutate(input, { onSuccess: () => setShowAdd(false) });

  const handleUpdate = (id: bigint, input: FaqInput) =>
    updateMutation.mutate(
      { id, input },
      { onSuccess: () => setEditingId(null) },
    );

  const handleDelete = (id: bigint) => {
    if (confirm("এই প্রশ্নটি মুছে ফেলবেন?")) deleteMutation.mutate(id);
  };

  return (
    <div data-ocid="admin.faq.page">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-display font-bold text-foreground">
            সচরাচর জিজ্ঞাসা ব্যবস্থাপনা
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            প্রশ্ন ও উত্তর যোগ, সম্পাদনা ও মুছে ফেলুন
          </p>
        </div>
        <Button
          type="button"
          size="sm"
          onClick={() => {
            setShowAdd(true);
            setEditingId(null);
          }}
          data-ocid="admin.faq.add_button"
        >
          <Plus className="w-4 h-4 mr-1" /> নতুন যোগ করুন
        </Button>
      </div>

      {showAdd && (
        <div className="mb-6">
          <FaqForm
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
      ) : (faqs ?? []).length === 0 ? (
        <div
          className="text-center py-16 bg-muted/20 rounded-lg border border-border"
          data-ocid="admin.faq.empty_state"
        >
          <HelpCircle className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="font-display font-semibold text-foreground mb-1">
            কোনো প্রশ্ন নেই
          </p>
          <p className="text-sm text-muted-foreground">
            উপরের বোতাম দিয়ে প্রশ্ন যোগ করুন
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {(faqs ?? []).map((faq: Faq, idx: number) => (
            <div key={String(faq.id)} data-ocid={`admin.faq.item.${idx + 1}`}>
              {editingId === faq.id ? (
                <FaqForm
                  initial={{ question: faq.question, answer: faq.answer }}
                  onSave={(input) => handleUpdate(faq.id, input)}
                  onCancel={() => setEditingId(null)}
                  loading={updateMutation.isPending}
                />
              ) : (
                <div className="bg-card border border-border rounded-lg shadow-subtle overflow-hidden">
                  <button
                    type="button"
                    className="w-full px-4 py-3 flex items-start gap-3 text-left hover:bg-muted/20 transition-colors"
                    onClick={() =>
                      setExpandedId(expandedId === faq.id ? null : faq.id)
                    }
                    data-ocid={`admin.faq.toggle.${idx + 1}`}
                  >
                    <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <HelpCircle className="w-4 h-4 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-sm text-foreground">
                        {faq.question}
                      </p>
                      {expandedId === faq.id && (
                        <p className="text-xs text-muted-foreground mt-1.5">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                    <div
                      className="flex gap-1.5 flex-shrink-0"
                      onClick={(e) => e.stopPropagation()}
                      onKeyDown={(e) => e.stopPropagation()}
                    >
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        aria-label="সম্পাদনা"
                        onClick={() => setEditingId(faq.id)}
                        data-ocid={`admin.faq.edit_button.${idx + 1}`}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        aria-label="মুছুন"
                        onClick={() => handleDelete(faq.id)}
                        data-ocid={`admin.faq.delete_button.${idx + 1}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
