import type { Exam, ExamInput } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddExam,
  useDeleteExam,
  useExams,
  useUpdateExam,
} from "@/hooks/useExams";
import { Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { useState } from "react";

const CLASSES = ["প্রথম", "দ্বিতীয়", "তৃতীয়", "চতুর্থ", "পঞ্চম"];

const EMPTY_FORM: ExamInput = {
  name: "",
  schoolClass: "",
  year: BigInt(new Date().getFullYear()),
  startDate: "",
  endDate: "",
};

export default function AdminExamsPage() {
  const { data: exams = [], isLoading } = useExams();
  const addExam = useAddExam();
  const updateExam = useUpdateExam();
  const deleteExam = useDeleteExam();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [form, setForm] = useState<ExamInput>(EMPTY_FORM);

  function openAdd() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  }

  function openEdit(exam: Exam) {
    setEditingId(exam.id);
    setForm({
      name: exam.name,
      schoolClass: exam.schoolClass,
      year: exam.year,
      startDate: exam.startDate,
      endDate: exam.endDate,
    });
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (editingId !== null) {
      await updateExam.mutateAsync({ id: editingId, input: form });
    } else {
      await addExam.mutateAsync(form);
    }
    closeForm();
  }

  async function handleDelete(id: bigint) {
    if (confirm("এই পরীক্ষাটি মুছে দিতে চান?")) {
      await deleteExam.mutateAsync(id);
    }
  }

  const isSaving = addExam.isPending || updateExam.isPending;

  return (
    <div className="space-y-5" data-ocid="exams.page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            পরীক্ষা তালিকা
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Exam Management
          </p>
        </div>
        <Button onClick={openAdd} data-ocid="exams.add_button">
          <Plus className="w-4 h-4 mr-1.5" /> নতুন পরীক্ষা
        </Button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div
          className="bg-card border border-border rounded-lg p-5"
          data-ocid="exams.dialog"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-foreground">
              {editingId ? "পরীক্ষা সম্পাদনা" : "নতুন পরীক্ষা যোগ করুন"}
            </h2>
            <button
              type="button"
              onClick={closeForm}
              data-ocid="exams.close_button"
              className="text-muted-foreground hover:text-foreground transition-smooth"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="space-y-1.5">
              <Label htmlFor="exam-name">
                পরীক্ষার নাম <span className="text-destructive">*</span>
              </Label>
              <Input
                id="exam-name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="বার্ষিক পরীক্ষা ২০২৫"
                required
                data-ocid="exams.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="exam-class">
                শ্রেণি <span className="text-destructive">*</span>
              </Label>
              <select
                id="exam-class"
                value={form.schoolClass}
                onChange={(e) =>
                  setForm({ ...form, schoolClass: e.target.value })
                }
                required
                data-ocid="exams.select"
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="">শ্রেণি বেছে নিন</option>
                {CLASSES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="exam-year">
                বছর <span className="text-destructive">*</span>
              </Label>
              <Input
                id="exam-year"
                type="number"
                value={Number(form.year)}
                onChange={(e) =>
                  setForm({ ...form, year: BigInt(e.target.value || 0) })
                }
                min={2000}
                max={2100}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="exam-start">
                শুরুর তারিখ <span className="text-destructive">*</span>
              </Label>
              <Input
                id="exam-start"
                type="date"
                value={form.startDate}
                onChange={(e) =>
                  setForm({ ...form, startDate: e.target.value })
                }
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="exam-end">
                শেষের তারিখ <span className="text-destructive">*</span>
              </Label>
              <Input
                id="exam-end"
                type="date"
                value={form.endDate}
                onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                required
              />
            </div>
            <div className="sm:col-span-2 flex gap-2 justify-end pt-1">
              <Button
                type="button"
                variant="outline"
                onClick={closeForm}
                data-ocid="exams.cancel_button"
              >
                বাতিল
              </Button>
              <Button
                type="submit"
                disabled={isSaving}
                data-ocid="exams.submit_button"
              >
                <Save className="w-4 h-4 mr-1.5" />
                {isSaving ? "সংরক্ষণ হচ্ছে..." : "সংরক্ষণ করুন"}
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        {isLoading ? (
          <div className="p-6 space-y-3" data-ocid="exams.loading_state">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-10 w-full" />
            ))}
          </div>
        ) : exams.length === 0 ? (
          <div className="p-12 text-center" data-ocid="exams.empty_state">
            <p className="text-3xl mb-3">📝</p>
            <p className="text-muted-foreground text-sm">
              কোনো পরীক্ষা যোগ করা হয়নি।
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-3"
              onClick={openAdd}
            >
              প্রথম পরীক্ষা যোগ করুন
            </Button>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-muted/40 border-b border-border">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  পরীক্ষার নাম
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  শ্রেণি
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  বছর
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  শুরু
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  শেষ
                </th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                  কার্যক্রম
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {exams.map((exam, idx) => (
                <tr
                  key={exam.id.toString()}
                  className="hover:bg-muted/20 transition-smooth"
                  data-ocid={`exams.item.${idx + 1}`}
                >
                  <td className="px-4 py-3 font-medium text-foreground">
                    {exam.name}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {exam.schoolClass}
                  </td>
                  <td className="px-4 py-3 tabular-nums">
                    {exam.year.toString()}
                  </td>
                  <td className="px-4 py-3 tabular-nums">{exam.startDate}</td>
                  <td className="px-4 py-3 tabular-nums">{exam.endDate}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(exam)}
                        data-ocid={`exams.edit_button.${idx + 1}`}
                        className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
                        aria-label="সম্পাদনা"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(exam.id)}
                        data-ocid={`exams.delete_button.${idx + 1}`}
                        className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                        aria-label="মুছুন"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
