import type { ExamResultInput } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddExamResult,
  useDeleteExamResult,
  useExamResults,
  useExams,
} from "@/hooks/useExams";
import { useStudents } from "@/hooks/useSchool";
import { Plus, Save, Trash2, X } from "lucide-react";
import { useState } from "react";

function calcGrade(marks: number, total: number): string {
  if (total === 0) return "";
  const pct = (marks / total) * 100;
  if (pct >= 80) return "A+";
  if (pct >= 70) return "A";
  if (pct >= 60) return "B";
  if (pct >= 50) return "C";
  if (pct >= 33) return "D";
  return "F";
}

const GRADE_COLOR: Record<string, string> = {
  "A+": "text-emerald-600 bg-emerald-50",
  A: "text-green-600 bg-green-50",
  B: "text-blue-600 bg-blue-50",
  C: "text-yellow-600 bg-yellow-50",
  D: "text-orange-600 bg-orange-50",
  F: "text-destructive bg-destructive/10",
};

const SUBJECTS = [
  "বাংলা",
  "English",
  "গণিত",
  "পরিবেশ পরিচিতি",
  "ধর্ম ও নৈতিক শিক্ষা",
  "বাংলাদেশ ও বিশ্বপরিচয়",
];

export default function AdminExamResultsPage() {
  const { data: exams = [], isLoading: examsLoading } = useExams();
  const [selectedExamId, setSelectedExamId] = useState<bigint | null>(null);

  const selectedExam = exams.find((e) => e.id === selectedExamId);
  const { data: results = [], isLoading: resultsLoading } = useExamResults(
    selectedExamId ?? undefined,
  );
  const { data: students = [] } = useStudents();
  const addResult = useAddExamResult();
  const deleteResult = useDeleteExamResult();

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    studentId: "",
    subject: "",
    marks: "",
    totalMarks: "100",
  });

  const autoGrade =
    form.marks && form.totalMarks
      ? calcGrade(Number(form.marks), Number(form.totalMarks))
      : "";

  function closeForm() {
    setShowForm(false);
    setForm({ studentId: "", subject: "", marks: "", totalMarks: "100" });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedExamId) return;
    const input: ExamResultInput = {
      examId: selectedExamId,
      studentId: BigInt(form.studentId),
      subject: form.subject,
      marks: BigInt(form.marks),
      totalMarks: BigInt(form.totalMarks),
      grade: autoGrade,
    };
    await addResult.mutateAsync(input);
    closeForm();
  }

  async function handleDelete(id: bigint) {
    if (confirm("এই ফলাফল মুছে দিতে চান?")) {
      await deleteResult.mutateAsync(id);
    }
  }

  function getStudentName(id: bigint) {
    return students.find((s) => s.id === id)?.name ?? id.toString();
  }

  return (
    <div className="space-y-5" data-ocid="results.page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            পরীক্ষার ফলাফল
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">Exam Results</p>
        </div>
        {selectedExamId && (
          <Button
            onClick={() => setShowForm(true)}
            data-ocid="results.add_button"
          >
            <Plus className="w-4 h-4 mr-1.5" /> ফলাফল যোগ করুন
          </Button>
        )}
      </div>

      {/* Exam Selector */}
      <div className="bg-card border border-border rounded-lg p-4">
        <Label
          htmlFor="select-exam"
          className="text-sm font-semibold mb-2 block"
        >
          পরীক্ষা বেছে নিন
        </Label>
        {examsLoading ? (
          <Skeleton className="h-9 w-64" data-ocid="results.loading_state" />
        ) : (
          <select
            id="select-exam"
            value={selectedExamId?.toString() ?? ""}
            onChange={(e) => {
              setSelectedExamId(e.target.value ? BigInt(e.target.value) : null);
              setShowForm(false);
            }}
            data-ocid="results.select"
            className="flex h-9 w-full max-w-xs rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <option value="">-- পরীক্ষা বেছে নিন --</option>
            {exams.map((exam) => (
              <option key={exam.id.toString()} value={exam.id.toString()}>
                {exam.name} — {exam.schoolClass} ({exam.year.toString()})
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Add Form */}
      {showForm && selectedExamId && (
        <div
          className="bg-card border border-border rounded-lg p-5"
          data-ocid="results.dialog"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-foreground">
              ফলাফল যোগ করুন — {selectedExam?.name}
            </h2>
            <button
              type="button"
              onClick={closeForm}
              data-ocid="results.close_button"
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
              <Label htmlFor="res-student">
                শিক্ষার্থী <span className="text-destructive">*</span>
              </Label>
              <select
                id="res-student"
                value={form.studentId}
                onChange={(e) =>
                  setForm({ ...form, studentId: e.target.value })
                }
                required
                data-ocid="results.input"
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="">শিক্ষার্থী বেছে নিন</option>
                {students.map((s) => (
                  <option key={s.id.toString()} value={s.id.toString()}>
                    {s.name} (রোল: {s.rollNumber.toString()})
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="res-subject">
                বিষয় <span className="text-destructive">*</span>
              </Label>
              <select
                id="res-subject"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                required
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="">বিষয় বেছে নিন</option>
                {SUBJECTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="res-marks">
                প্রাপ্ত নম্বর <span className="text-destructive">*</span>
              </Label>
              <Input
                id="res-marks"
                type="number"
                value={form.marks}
                onChange={(e) => setForm({ ...form, marks: e.target.value })}
                min={0}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="res-total">
                পূর্ণ নম্বর <span className="text-destructive">*</span>
              </Label>
              <Input
                id="res-total"
                type="number"
                value={form.totalMarks}
                onChange={(e) =>
                  setForm({ ...form, totalMarks: e.target.value })
                }
                min={1}
                required
              />
            </div>
            {autoGrade && (
              <div className="sm:col-span-2">
                <span className="text-sm text-muted-foreground">
                  স্বয়ংক্রিয় গ্রেড:{" "}
                </span>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ml-1 ${
                    GRADE_COLOR[autoGrade] ?? ""
                  }`}
                >
                  {autoGrade}
                </span>
              </div>
            )}
            <div className="sm:col-span-2 flex gap-2 justify-end pt-1">
              <Button
                type="button"
                variant="outline"
                onClick={closeForm}
                data-ocid="results.cancel_button"
              >
                বাতিল
              </Button>
              <Button
                type="submit"
                disabled={addResult.isPending}
                data-ocid="results.submit_button"
              >
                <Save className="w-4 h-4 mr-1.5" />
                {addResult.isPending ? "সংরক্ষণ হচ্ছে..." : "সংরক্ষণ করুন"}
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Results Table */}
      {selectedExamId && (
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          {resultsLoading ? (
            <div className="p-6 space-y-3" data-ocid="results.loading_state">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : results.length === 0 ? (
            <div className="p-12 text-center" data-ocid="results.empty_state">
              <p className="text-3xl mb-3">🏆</p>
              <p className="text-muted-foreground text-sm">
                এই পরীক্ষার কোনো ফলাফল এখনও যোগ করা হয়নি।
              </p>
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className="bg-muted/40 border-b border-border">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                    শিক্ষার্থী
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                    বিষয়
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                    নম্বর
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                    পূর্ণ নম্বর
                  </th>
                  <th className="text-center px-4 py-3 font-semibold text-muted-foreground">
                    গ্রেড
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                    কার্যক্রম
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {results.map((r, idx) => (
                  <tr
                    key={r.id.toString()}
                    className="hover:bg-muted/20 transition-smooth"
                    data-ocid={`results.item.${idx + 1}`}
                  >
                    <td className="px-4 py-3 font-medium">
                      {getStudentName(r.studentId)}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {r.subject}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">
                      {r.marks.toString()}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">
                      {r.totalMarks.toString()}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${
                          GRADE_COLOR[r.grade] ?? ""
                        }`}
                      >
                        {r.grade}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(r.id)}
                        data-ocid={`results.delete_button.${idx + 1}`}
                        className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                        aria-label="মুছুন"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
