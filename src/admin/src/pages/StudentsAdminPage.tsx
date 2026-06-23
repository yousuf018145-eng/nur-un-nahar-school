import { useState } from "react";
import {
  useStudents,
  useAddStudent,
  useUpdateStudent,
  useDeleteStudent,
  useUpdateStudentPhoto,
} from "@/hooks/useSchool";
import type { Student, StudentInput } from "../../../../src/frontend/src/backend";
import { Plus, Pencil, Trash2, X, Check } from "lucide-react";

const CLASSES = ["Class 1", "Class 2", "Class 3", "Class 4", "Class 5"];

function emptyForm(): StudentInput {
  return { name: "", rollNumber: BigInt(0), schoolClass: "", dateOfBirth: "", photoUrl: undefined };
}

type ModalProps = {
  initial?: StudentInput;
  onSave: (data: StudentInput) => void;
  onClose: () => void;
  loading: boolean;
  title: string;
};

function StudentModal({ initial, onSave, onClose, loading, title }: ModalProps) {
  const [form, setForm] = useState<StudentInput>(initial ?? emptyForm());
  const set = (k: keyof StudentInput, v: string) =>
    setForm((f) => ({ ...f, [k]: k === "rollNumber" ? BigInt(v || 0) : v || undefined }));

  return (
    <div className="fixed inset-0 bg-foreground/30 z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl w-full max-w-md shadow-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">{title}</h3>
          <button type="button" onClick={onClose} className="text-muted-foreground hover:text-foreground" data-ocid="students.close_button"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground">Full Name *</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.name} onChange={(e) => set("name", e.target.value)} data-ocid="students.input" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Roll Number *</label>
              <input type="number" className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.rollNumber.toString()} onChange={(e) => set("rollNumber", e.target.value)} data-ocid="students.roll_input" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Class *</label>
              <select className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.schoolClass} onChange={(e) => set("schoolClass", e.target.value)} data-ocid="students.class_select">
                <option value="">Select class</option>
                {CLASSES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Date of Birth *</label>
            <input type="date" className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.dateOfBirth} onChange={(e) => set("dateOfBirth", e.target.value)} data-ocid="students.dob_input" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Photo URL</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.photoUrl ?? ""} onChange={(e) => set("photoUrl", e.target.value)} placeholder="https://..." data-ocid="students.photo_input" />
          </div>
        </div>
        <div className="flex justify-end gap-2 px-5 py-4 border-t border-border">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-input hover:bg-muted transition-colors" data-ocid="students.cancel_button">Cancel</button>
          <button type="button" onClick={() => onSave(form)} disabled={loading || !form.name || !form.schoolClass} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors" data-ocid="students.submit_button">{loading ? "Saving..." : "Save"}</button>
        </div>
      </div>
    </div>
  );
}

export default function StudentsAdminPage() {
  const [classFilter, setClassFilter] = useState("");
  const { data: students = [], isLoading, isError } = useStudents(classFilter || undefined);
  const addStudent = useAddStudent();
  const updateStudent = useUpdateStudent();
  const deleteStudent = useDeleteStudent();
  const updatePhoto = useUpdateStudentPhoto();
  const [modal, setModal] = useState<{ mode: "add" | "edit"; student?: Student } | null>(null);
  const [deletingId, setDeletingId] = useState<bigint | null>(null);
  const [search, setSearch] = useState("");

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.rollNumber.toString().includes(search)
  );

  const handleSave = (data: StudentInput) => {
    if (modal?.mode === "add") {
      addStudent.mutate(data, { onSuccess: () => setModal(null) });
    } else if (modal?.student) {
      updateStudent.mutate({ id: modal.student.id, input: data }, { onSuccess: () => setModal(null) });
    }
  };

  const handleDelete = (id: bigint) => {
    if (deletingId === id) {
      deleteStudent.mutate(id, { onSuccess: () => setDeletingId(null) });
    } else {
      setDeletingId(id);
      setTimeout(() => setDeletingId(null), 3000);
    }
  };

  return (
    <div data-ocid="students.page">
      {modal && (
        <StudentModal
          title={modal.mode === "add" ? "Add Student" : "Edit Student"}
          initial={modal.student ? { name: modal.student.name, rollNumber: modal.student.rollNumber, schoolClass: modal.student.schoolClass, dateOfBirth: modal.student.dateOfBirth, photoUrl: modal.student.photoUrl } : undefined}
          onSave={handleSave}
          onClose={() => setModal(null)}
          loading={addStudent.isPending || updateStudent.isPending}
        />
      )}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Students</h2>
          <p className="text-sm text-muted-foreground mt-1">Manage student records</p>
        </div>
        <button type="button" onClick={() => setModal({ mode: "add" })} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" data-ocid="students.add_button">
          <Plus size={16} /> Add Student
        </button>
      </div>
      <div className="flex flex-wrap gap-3 mb-4">
        <input type="text" placeholder="Search by name or roll..." className="flex-1 min-w-[200px] max-w-sm px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={search} onChange={(e) => setSearch(e.target.value)} data-ocid="students.search_input" />
        <select className="px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={classFilter} onChange={(e) => setClassFilter(e.target.value)} data-ocid="students.filter.tab">
          <option value="">All Classes</option>
          {CLASSES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center" data-ocid="students.loading_state">
            <div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" />
            <p className="text-sm text-muted-foreground mt-3">Loading students...</p>
          </div>
        ) : isError ? (
          <div className="p-8 text-center text-sm text-destructive" data-ocid="students.error_state">Failed to load students.</div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-center" data-ocid="students.empty_state">
            <p className="text-sm text-muted-foreground">No students found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted/40 border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Roll</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Name</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Class</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Date of Birth</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s, i) => (
                  <tr key={s.id.toString()} className="border-b border-border hover:bg-muted/40 transition-colors" data-ocid={`students.item.${i + 1}`}>
                    <td className="px-4 py-3 text-sm font-mono text-foreground">{s.rollNumber.toString()}</td>
                    <td className="px-4 py-3 text-sm font-medium text-foreground">{s.name}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{s.schoolClass}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{s.dateOfBirth}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => setModal({ mode: "edit", student: s })} className="p-1.5 rounded-md bg-primary/10 text-primary hover:bg-primary/20 transition-colors" data-ocid={`students.edit_button.${i + 1}`}><Pencil size={14} /></button>
                        <button type="button" onClick={() => handleDelete(s.id)} disabled={deleteStudent.isPending} className={`p-1.5 rounded-md transition-colors ${deletingId === s.id ? "bg-destructive text-destructive-foreground" : "bg-destructive/10 text-destructive hover:bg-destructive/20"}`} data-ocid={`students.delete_button.${i + 1}`}>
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
      <p className="text-xs text-muted-foreground mt-3">{filtered.length} student{filtered.length !== 1 ? "s" : ""}</p>
    </div>
  );
}
