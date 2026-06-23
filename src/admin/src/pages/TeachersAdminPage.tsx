import { useState } from "react";
import { useTeachers, useAddTeacher, useUpdateTeacher, useDeleteTeacher } from "@/hooks/useSchool";
import type { Teacher, TeacherInput } from "../../../../src/frontend/src/backend";
import { Plus, Pencil, Trash2, X, Check } from "lucide-react";

function emptyForm(): TeacherInput {
  return { name: "", designation: "", subject: "", contact: "" };
}

type ModalProps = {
  initial?: TeacherInput;
  onSave: (data: TeacherInput) => void;
  onClose: () => void;
  loading: boolean;
  title: string;
};

function TeacherModal({ initial, onSave, onClose, loading, title }: ModalProps) {
  const [form, setForm] = useState<TeacherInput>(initial ?? emptyForm());
  const set = (k: keyof TeacherInput, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="fixed inset-0 bg-foreground/30 z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl w-full max-w-md shadow-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">{title}</h3>
          <button type="button" onClick={onClose} className="text-muted-foreground hover:text-foreground" data-ocid="teachers.close_button"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground">Full Name *</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.name} onChange={(e) => set("name", e.target.value)} data-ocid="teachers.input" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Designation *</label>
              <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.designation} onChange={(e) => set("designation", e.target.value)} data-ocid="teachers.designation_input" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Subject</label>
              <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.subject} onChange={(e) => set("subject", e.target.value)} data-ocid="teachers.subject_input" />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Contact</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.contact} onChange={(e) => set("contact", e.target.value)} data-ocid="teachers.contact_input" />
          </div>
        </div>
        <div className="flex justify-end gap-2 px-5 py-4 border-t border-border">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-input hover:bg-muted transition-colors" data-ocid="teachers.cancel_button">Cancel</button>
          <button type="button" onClick={() => onSave(form)} disabled={loading || !form.name || !form.designation} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors" data-ocid="teachers.submit_button">{loading ? "Saving..." : "Save"}</button>
        </div>
      </div>
    </div>
  );
}

export default function TeachersAdminPage() {
  const { data: teachers = [], isLoading, isError } = useTeachers();
  const addTeacher = useAddTeacher();
  const updateTeacher = useUpdateTeacher();
  const deleteTeacher = useDeleteTeacher();
  const [modal, setModal] = useState<{ mode: "add" | "edit"; teacher?: Teacher } | null>(null);
  const [deletingId, setDeletingId] = useState<bigint | null>(null);
  const [search, setSearch] = useState("");

  const filtered = teachers.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.designation.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = (data: TeacherInput) => {
    if (modal?.mode === "add") {
      addTeacher.mutate(data, { onSuccess: () => setModal(null) });
    } else if (modal?.teacher) {
      updateTeacher.mutate({ id: modal.teacher.id, input: data }, { onSuccess: () => setModal(null) });
    }
  };

  const handleDelete = (id: bigint) => {
    if (deletingId === id) {
      deleteTeacher.mutate(id, { onSuccess: () => setDeletingId(null) });
    } else {
      setDeletingId(id);
      setTimeout(() => setDeletingId(null), 3000);
    }
  };

  return (
    <div data-ocid="teachers.page">
      {modal && (
        <TeacherModal
          title={modal.mode === "add" ? "Add Teacher" : "Edit Teacher"}
          initial={modal.teacher ? { name: modal.teacher.name, designation: modal.teacher.designation, subject: modal.teacher.subject, contact: modal.teacher.contact } : undefined}
          onSave={handleSave}
          onClose={() => setModal(null)}
          loading={addTeacher.isPending || updateTeacher.isPending}
        />
      )}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Teachers</h2>
          <p className="text-sm text-muted-foreground mt-1">Manage teaching staff records</p>
        </div>
        <button type="button" onClick={() => setModal({ mode: "add" })} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" data-ocid="teachers.add_button">
          <Plus size={16} /> Add Teacher
        </button>
      </div>
      <div className="mb-4">
        <input type="text" placeholder="Search by name or designation..." className="w-full max-w-sm px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={search} onChange={(e) => setSearch(e.target.value)} data-ocid="teachers.search_input" />
      </div>
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center" data-ocid="teachers.loading_state"><div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" /></div>
        ) : isError ? (
          <div className="p-8 text-center text-sm text-destructive" data-ocid="teachers.error_state">Failed to load teachers.</div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-center" data-ocid="teachers.empty_state"><p className="text-sm text-muted-foreground">No teachers found.</p></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted/40 border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Name</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Designation</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Subject</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Contact</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((t, i) => (
                  <tr key={t.id.toString()} className="border-b border-border hover:bg-muted/40 transition-colors" data-ocid={`teachers.item.${i + 1}`}>
                    <td className="px-4 py-3 text-sm font-medium text-foreground">{t.name}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{t.designation}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{t.subject || "—"}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{t.contact || "—"}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => setModal({ mode: "edit", teacher: t })} className="p-1.5 rounded-md bg-primary/10 text-primary hover:bg-primary/20 transition-colors" data-ocid={`teachers.edit_button.${i + 1}`}><Pencil size={14} /></button>
                        <button type="button" onClick={() => handleDelete(t.id)} disabled={deleteTeacher.isPending} className={`p-1.5 rounded-md transition-colors ${deletingId === t.id ? "bg-destructive text-destructive-foreground" : "bg-destructive/10 text-destructive hover:bg-destructive/20"}`} data-ocid={`teachers.delete_button.${i + 1}`}>
                          {deletingId === t.id ? <Check size={14} /> : <Trash2 size={14} />}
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
      <p className="text-xs text-muted-foreground mt-3">{filtered.length} teacher{filtered.length !== 1 ? "s" : ""}</p>
    </div>
  );
}
