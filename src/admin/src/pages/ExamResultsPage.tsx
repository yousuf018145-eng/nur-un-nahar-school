import { useState } from "react";
import { useExams } from "@/hooks/useExams";
import { useExamResults, useAddExamResult, useDeleteExamResult } from "@/hooks/useExams";
import { useStudents } from "@/hooks/useSchool";
import type { ExamResultInput } from "../../../../src/frontend/src/backend";
import { Plus, Trash2, X, Check } from "lucide-react";

const GRADES = ["A+", "A", "A-", "B", "C", "D", "F"];

type ModalProps = {
  exams: Array<{ id: bigint; name: string; schoolClass: string }>;
  students: Array<{ id: bigint; name: string; rollNumber: bigint }>;
  onSave: (d: ExamResultInput) => void;
  onClose: () => void;
  loading: boolean;
};

function ResultModal({ exams, students, onSave, onClose, loading }: ModalProps) {
  const [form, setForm] = useState<ExamResultInput>({ examId: BigInt(0), studentId: BigInt(0), subject: "", marks: BigInt(0), totalMarks: BigInt(100), grade: "A" });
  const setBig = (k: keyof ExamResultInput, v: string) => setForm((f) => ({ ...f, [k]: BigInt(v || 0) }));
  const setStr = (k: keyof ExamResultInput, v: string) => setForm((f) => ({ ...f, [k]: v }));
  return (
    <div className="fixed inset-0 bg-foreground/30 z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl w-full max-w-md shadow-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">Add Exam Result</h3>
          <button type="button" onClick={onClose} className="text-muted-foreground hover:text-foreground" data-ocid="results.close_button"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground">Exam *</label>
            <select className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.examId.toString()} onChange={(e) => setBig("examId", e.target.value)} data-ocid="results.exam_select">
              <option value="0">Select exam</option>
              {exams.map((e) => <option key={e.id.toString()} value={e.id.toString()}>{e.name} — {e.schoolClass}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Student *</label>
            <select className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.studentId.toString()} onChange={(e) => setBig("studentId", e.target.value)} data-ocid="results.student_select">
              <option value="0">Select student</option>
              {students.map((s) => <option key={s.id.toString()} value={s.id.toString()}>Roll {s.rollNumber.toString()} — {s.name}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Subject *</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.subject} onChange={(e) => setStr("subject", e.target.value)} data-ocid="results.input" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Marks</label>
              <input type="number" className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.marks.toString()} onChange={(e) => setBig("marks", e.target.value)} data-ocid="results.marks_input" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Total</label>
              <input type="number" className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.totalMarks.toString()} onChange={(e) => setBig("totalMarks", e.target.value)} data-ocid="results.total_input" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Grade</label>
              <select className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.grade} onChange={(e) => setStr("grade", e.target.value)} data-ocid="results.grade_select">
                {GRADES.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-2 px-5 py-4 border-t border-border">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-input hover:bg-muted transition-colors" data-ocid="results.cancel_button">Cancel</button>
          <button type="button" onClick={() => onSave(form)} disabled={loading || form.examId === BigInt(0) || form.studentId === BigInt(0) || !form.subject} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors" data-ocid="results.submit_button">{loading ? "Saving..." : "Save"}</button>
        </div>
      </div>
    </div>
  );
}

export default function ExamResultsPage() {
  const { data: exams = [] } = useExams();
  const { data: students = [] } = useStudents();
  const [selectedExam, setSelectedExam] = useState("");
  const { data: results = [], isLoading, isError } = useExamResults(selectedExam ? BigInt(selectedExam) : undefined);
  const addResult = useAddExamResult();
  const deleteResult = useDeleteExamResult();
  const [showModal, setShowModal] = useState(false);
  const [deletingId, setDeletingId] = useState<bigint | null>(null);

  const handleDelete = (id: bigint) => {
    if (deletingId === id) { deleteResult.mutate(id, { onSuccess: () => setDeletingId(null) }); }
    else { setDeletingId(id); setTimeout(() => setDeletingId(null), 3000); }
  };

  const studentMap = new Map(students.map((s) => [s.id.toString(), s]));
  const examMap = new Map(exams.map((e) => [e.id.toString(), e]));

  return (
    <div data-ocid="results.page">
      {showModal && <ResultModal exams={exams} students={students} onSave={(d) => addResult.mutate(d, { onSuccess: () => setShowModal(false) })} onClose={() => setShowModal(false)} loading={addResult.isPending} />}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Exam Results</h2>
          <p className="text-sm text-muted-foreground mt-1">Enter and manage student exam results</p>
        </div>
        <button type="button" onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" data-ocid="results.add_button"><Plus size={16} /> Add Result</button>
      </div>
      <div className="mb-4">
        <select className="px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={selectedExam} onChange={(e) => setSelectedExam(e.target.value)} data-ocid="results.filter.tab">
          <option value="">All Exams</option>
          {exams.map((e) => <option key={e.id.toString()} value={e.id.toString()}>{e.name} — {e.schoolClass}</option>)}
        </select>
      </div>
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center" data-ocid="results.loading_state"><div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" /></div>
        ) : isError ? (
          <div className="p-8 text-center text-sm text-destructive" data-ocid="results.error_state">Failed to load results.</div>
        ) : results.length === 0 ? (
          <div className="p-8 text-center" data-ocid="results.empty_state"><p className="text-sm text-muted-foreground">No results found.</p></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted/40 border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Student</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Exam</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Subject</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">Marks</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider">Grade</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r, i) => {
                  const s = studentMap.get(r.studentId.toString());
                  const ex = examMap.get(r.examId.toString());
                  return (
                    <tr key={r.id.toString()} className="border-b border-border hover:bg-muted/40 transition-colors" data-ocid={`results.item.${i + 1}`}>
                      <td className="px-4 py-3 text-sm font-medium text-foreground">{s ? s.name : r.studentId.toString()}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{ex ? ex.name : r.examId.toString()}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{r.subject}</td>
                      <td className="px-4 py-3 text-sm font-mono text-foreground text-right">{r.marks.toString()}/{r.totalMarks.toString()}</td>
                      <td className="px-4 py-3 text-center">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">{r.grade}</span>
                      </td>
                      <td className="px-4 py-3">
                        <button type="button" onClick={() => handleDelete(r.id)} disabled={deleteResult.isPending} className={`p-1.5 rounded-md transition-colors ${deletingId === r.id ? "bg-destructive text-destructive-foreground" : "bg-destructive/10 text-destructive hover:bg-destructive/20"}`} data-ocid={`results.delete_button.${i + 1}`}>
                          {deletingId === r.id ? <Check size={14} /> : <Trash2 size={14} />}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
