import { useState } from "react";
import { useExams, useAddExam, useUpdateExam, useDeleteExam } from "@/hooks/useExams";
import type { Exam, ExamInput } from "../../../../src/frontend/src/backend";
import { Plus, Pencil, Trash2, X, Check } from "lucide-react";

const CLASSES = ["Class 1", "Class 2", "Class 3", "Class 4", "Class 5"];
function emptyForm(): ExamInput { return { name: "", schoolClass: "", startDate: "", endDate: "", year: BigInt(new Date().getFullYear()) }; }

type ModalProps = { initial?: ExamInput; onSave: (d: ExamInput) => void; onClose: () => void; loading: boolean; title: string; };

function ExamModal({ initial, onSave, onClose, loading, title }: ModalProps) {
  const [form, setForm] = useState<ExamInput>(initial ?? emptyForm());
  const setStr = (k: keyof ExamInput, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const setBig = (k: keyof ExamInput, v: string) => setForm((f) => ({ ...f, [k]: BigInt(v || 0) }));
  return (
    <div className="fixed inset-0 bg-foreground/30 z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl w-full max-w-md shadow-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">{title}</h3>
          <button type="button" onClick={onClose} className="text-muted-foreground hover:text-foreground" data-ocid="exams.close_button"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground">Exam Name *</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.name} onChange={(e) => setStr("name", e.target.value)} data-ocid="exams.input" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Class *</label>
              <select className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.schoolClass} onChange={(e) => setStr("schoolClass", e.target.value)} data-ocid="exams.class_select">
                <option value="">Select class</option>
                {CLASSES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Year</label>
              <input type="number" className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.year.toString()} onChange={(e) => setBig("year", e.target.value)} data-ocid="exams.year_input" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Start Date</label>
              <input type="date" className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.startDate} onChange={(e) => setStr("startDate", e.target.value)} data-ocid="exams.start_input" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">End Date</label>
              <input type="date" className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.endDate} onChange={(e) => setStr("endDate", e.target.value)} data-ocid="exams.end_input" />
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-2 px-5 py-4 border-t border-border">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-input hover:bg-muted transition-colors" data-ocid="exams.cancel_button">Cancel</button>
          <button type="button" onClick={() => onSave(form)} disabled={loading || !form.name || !form.schoolClass} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors" data-ocid="exams.submit_button">{loading ? "Saving..." : "Save"}</button>
        </div>
      </div>
    </div>
  );
}

export default function ExamsPage() {
  const [classFilter, setClassFilter] = useState("");
  const { data: exams = [], isLoading, isError } = useExams(classFilter || undefined);
  const addExam = useAddExam();
  const updateExam = useUpdateExam();
  const deleteExam = useDeleteExam();
  const [modal, setModal] = useState<{ mode: "add" | "edit"; exam?: Exam } | null>(null);
  const [deletingId, setDeletingId] = useState<bigint | null>(null);

  const handleSave = (data: ExamInput) => {
    if (modal?.mode === "add") addExam.mutate(data, { onSuccess: () => setModal(null) });
    else if (modal?.exam) updateExam.mutate({ id: modal.exam.id, input: data }, { onSuccess: () => setModal(null) });
  };

  const handleDelete = (id: bigint) => {
    if (deletingId === id) { deleteExam.mutate(id, { onSuccess: () => setDeletingId(null) }); }
    else { setDeletingId(id); setTimeout(() => setDeletingId(null), 3000); }
  };

  return (
    <div data-ocid="exams.page">
      {modal && <ExamModal title={modal.mode === "add" ? "Add Exam" : "Edit Exam"} initial={modal.exam ? { name: modal.exam.name, schoolClass: modal.exam.schoolClass, startDate: modal.exam.startDate, endDate: modal.exam.endDate, year: modal.exam.year } : undefined} onSave={handleSave} onClose={() => setModal(null)} loading={addExam.isPending || updateExam.isPending} />}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Manage Exams</h2>
          <p className="text-sm text-muted-foreground mt-1">Create and manage school examinations</p>
        </div>
        <button type="button" onClick={() => setModal({ mode: "add" })} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" data-ocid="exams.add_button"><Plus size={16} /> Add Exam</button>
      </div>
      <div className="mb-4">
        <select className="px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={classFilter} onChange={(e) => setClassFilter(e.target.value)} data-ocid="exams.filter.tab">
          <option value="">All Classes</option>
          {CLASSES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center" data-ocid="exams.loading_state"><div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" /></div>
        ) : isError ? (
          <div className="p-8 text-center text-sm text-destructive" data-ocid="exams.error_state">Failed to load exams.</div>
        ) : exams.length === 0 ? (
          <div className="p-8 text-center" data-ocid="exams.empty_state"><p className="text-sm text-muted-foreground">No exams found.</p></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted/40 border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Exam Name</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Class</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Year</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Start Date</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">End Date</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {exams.map((exam, i) => (
                  <tr key={exam.id.toString()} className="border-b border-border hover:bg-muted/40 transition-colors" data-ocid={`exams.item.${i + 1}`}>
                    <td className="px-4 py-3 text-sm font-medium text-foreground">{exam.name}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{exam.schoolClass}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{exam.year.toString()}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{exam.startDate}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{exam.endDate}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => setModal({ mode: "edit", exam })} className="p-1.5 rounded-md bg-primary/10 text-primary hover:bg-primary/20 transition-colors" data-ocid={`exams.edit_button.${i + 1}`}><Pencil size={14} /></button>
                        <button type="button" onClick={() => handleDelete(exam.id)} disabled={deleteExam.isPending} className={`p-1.5 rounded-md transition-colors ${deletingId === exam.id ? "bg-destructive text-destructive-foreground" : "bg-destructive/10 text-destructive hover:bg-destructive/20"}`} data-ocid={`exams.delete_button.${i + 1}`}>
                          {deletingId === exam.id ? <Check size={14} /> : <Trash2 size={14} />}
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
