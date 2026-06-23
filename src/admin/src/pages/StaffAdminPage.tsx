import { useState } from "react";
import { useStaffMembers, useAddStaffMember, useUpdateStaffMember, useDeleteStaffMember } from "@/hooks/useContent";
import type { StaffMember, StaffMemberInput } from "../../../../src/frontend/src/backend";
import { Plus, Pencil, Trash2, X, Check } from "lucide-react";

function emptyForm(): StaffMemberInput { return { name: "", title: "", role: "", bio: "", photoUrl: "" }; }

type ModalProps = { initial?: StaffMemberInput; onSave: (d: StaffMemberInput) => void; onClose: () => void; loading: boolean; modalTitle: string; };

function StaffModal({ initial, onSave, onClose, loading, modalTitle }: ModalProps) {
  const [form, setForm] = useState<StaffMemberInput>(initial ?? emptyForm());
  const set = (k: keyof StaffMemberInput, v: string) => setForm((f) => ({ ...f, [k]: v }));
  return (
    <div className="fixed inset-0 bg-foreground/30 z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl w-full max-w-md shadow-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">{modalTitle}</h3>
          <button type="button" onClick={onClose} className="text-muted-foreground hover:text-foreground" data-ocid="staff.close_button"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground">Full Name *</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.name} onChange={(e) => set("name", e.target.value)} data-ocid="staff.input" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Title *</label>
              <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.title} onChange={(e) => set("title", e.target.value)} data-ocid="staff.title_input" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Role</label>
              <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.role} onChange={(e) => set("role", e.target.value)} data-ocid="staff.role_input" />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Photo URL</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.photoUrl} onChange={(e) => set("photoUrl", e.target.value)} placeholder="https://..." data-ocid="staff.photo_input" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Bio</label>
            <textarea rows={3} className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none" value={form.bio} onChange={(e) => set("bio", e.target.value)} data-ocid="staff.textarea" />
          </div>
        </div>
        <div className="flex justify-end gap-2 px-5 py-4 border-t border-border">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-input hover:bg-muted transition-colors" data-ocid="staff.cancel_button">Cancel</button>
          <button type="button" onClick={() => onSave(form)} disabled={loading || !form.name || !form.title} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors" data-ocid="staff.submit_button">{loading ? "Saving..." : "Save"}</button>
        </div>
      </div>
    </div>
  );
}

export default function StaffAdminPage() {
  const { data: staff = [], isLoading, isError } = useStaffMembers();
  const addStaff = useAddStaffMember();
  const updateStaff = useUpdateStaffMember();
  const deleteStaff = useDeleteStaffMember();
  const [modal, setModal] = useState<{ mode: "add" | "edit"; member?: StaffMember } | null>(null);
  const [deletingId, setDeletingId] = useState<bigint | null>(null);
  const [search, setSearch] = useState("");

  const filtered = staff.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()) || s.role.toLowerCase().includes(search.toLowerCase()));

  const handleSave = (data: StaffMemberInput) => {
    if (modal?.mode === "add") addStaff.mutate(data, { onSuccess: () => setModal(null) });
    else if (modal?.member) updateStaff.mutate({ id: modal.member.id, input: data }, { onSuccess: () => setModal(null) });
  };

  const handleDelete = (id: bigint) => {
    if (deletingId === id) { deleteStaff.mutate(id, { onSuccess: () => setDeletingId(null) }); }
    else { setDeletingId(id); setTimeout(() => setDeletingId(null), 3000); }
  };

  return (
    <div data-ocid="staff.page">
      {modal && <StaffModal modalTitle={modal.mode === "add" ? "Add Staff Member" : "Edit Staff Member"} initial={modal.member ? { name: modal.member.name, title: modal.member.title, role: modal.member.role, bio: modal.member.bio, photoUrl: modal.member.photoUrl } : undefined} onSave={handleSave} onClose={() => setModal(null)} loading={addStaff.isPending || updateStaff.isPending} />}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Staff Members</h2>
          <p className="text-sm text-muted-foreground mt-1">Manage school committee & staff profiles</p>
        </div>
        <button type="button" onClick={() => setModal({ mode: "add" })} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" data-ocid="staff.add_button"><Plus size={16} /> Add Member</button>
      </div>
      <div className="mb-4">
        <input type="text" placeholder="Search by name or role..." className="w-full max-w-sm px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={search} onChange={(e) => setSearch(e.target.value)} data-ocid="staff.search_input" />
      </div>
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center" data-ocid="staff.loading_state"><div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" /></div>
        ) : isError ? (
          <div className="p-8 text-center text-sm text-destructive" data-ocid="staff.error_state">Failed to load staff.</div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-center" data-ocid="staff.empty_state"><p className="text-sm text-muted-foreground">No staff members found.</p></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted/40 border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Name</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Title</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Role</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s, i) => (
                  <tr key={s.id.toString()} className="border-b border-border hover:bg-muted/40 transition-colors" data-ocid={`staff.item.${i + 1}`}>
                    <td className="px-4 py-3 text-sm font-medium text-foreground">{s.name}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{s.title}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{s.role || "—"}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => setModal({ mode: "edit", member: s })} className="p-1.5 rounded-md bg-primary/10 text-primary hover:bg-primary/20 transition-colors" data-ocid={`staff.edit_button.${i + 1}`}><Pencil size={14} /></button>
                        <button type="button" onClick={() => handleDelete(s.id)} className={`p-1.5 rounded-md transition-colors ${deletingId === s.id ? "bg-destructive text-destructive-foreground" : "bg-destructive/10 text-destructive hover:bg-destructive/20"}`} data-ocid={`staff.delete_button.${i + 1}`}>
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
    </div>
  );
}
