import { useState } from "react";
import { useSalaries, useAddSalary, useDeleteSalary } from "@/hooks/useAccounts";
import { useTeachers } from "@/hooks/useSchool";
import { SalaryPersonType } from "../../../../src/frontend/src/backend";
import type { SalaryInput } from "../../../../src/frontend/src/backend";
import { Plus, Trash2, X, Check } from "lucide-react";

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
function today() { return new Date().toISOString().split("T")[0]; }

type ModalProps = { teachers: Array<{ id: bigint; name: string }>; onSave: (d: SalaryInput) => void; onClose: () => void; loading: boolean; };

function SalaryModal({ teachers, onSave, onClose, loading }: ModalProps) {
  const now = new Date();
  const [form, setForm] = useState<SalaryInput>({ personId: BigInt(0), personType: SalaryPersonType.teacher, year: BigInt(now.getFullYear()), month: BigInt(now.getMonth() + 1), amount: BigInt(0), paidDate: today() });
  const setBig = (k: keyof SalaryInput, v: string) => setForm((f) => ({ ...f, [k]: BigInt(v || 0) }));
  const setStr = (k: keyof SalaryInput, v: string) => setForm((f) => ({ ...f, [k]: v }));
  return (
    <div className="fixed inset-0 bg-foreground/30 z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl w-full max-w-md shadow-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">Record Salary Payment</h3>
          <button type="button" onClick={onClose} className="text-muted-foreground hover:text-foreground" data-ocid="salaries.close_button"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground">Teacher *</label>
            <select className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.personId.toString()} onChange={(e) => setBig("personId", e.target.value)} data-ocid="salaries.select">
              <option value="0">Select teacher</option>
              {teachers.map((t) => <option key={t.id.toString()} value={t.id.toString()}>{t.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Month</label>
              <select className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.month.toString()} onChange={(e) => setBig("month", e.target.value)} data-ocid="salaries.month_select">
                {MONTHS.map((m, idx) => <option key={m} value={idx + 1}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Year</label>
              <input type="number" className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.year.toString()} onChange={(e) => setBig("year", e.target.value)} data-ocid="salaries.year_input" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Amount (BDT) *</label>
              <input type="number" className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.amount.toString()} onChange={(e) => setBig("amount", e.target.value)} data-ocid="salaries.input" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Paid Date</label>
              <input type="date" className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.paidDate} onChange={(e) => setStr("paidDate", e.target.value)} data-ocid="salaries.date_input" />
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-2 px-5 py-4 border-t border-border">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-input hover:bg-muted transition-colors" data-ocid="salaries.cancel_button">Cancel</button>
          <button type="button" onClick={() => onSave(form)} disabled={loading || form.personId === BigInt(0)} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors" data-ocid="salaries.submit_button">{loading ? "Saving..." : "Save"}</button>
        </div>
      </div>
    </div>
  );
}

export default function SalariesPage() {
  const { data: salaries = [], isLoading, isError } = useSalaries();
  const { data: teachers = [] } = useTeachers();
  const addSalary = useAddSalary();
  const deleteSalary = useDeleteSalary();
  const [showModal, setShowModal] = useState(false);
  const [deletingId, setDeletingId] = useState<bigint | null>(null);

  const handleDelete = (id: bigint) => {
    if (deletingId === id) { deleteSalary.mutate(id, { onSuccess: () => setDeletingId(null) }); }
    else { setDeletingId(id); setTimeout(() => setDeletingId(null), 3000); }
  };

  const teacherMap = new Map(teachers.map((t) => [t.id.toString(), t]));
  const totalAmount = salaries.reduce((sum, s) => sum + Number(s.amount), 0);

  return (
    <div data-ocid="salaries.page">
      {showModal && <SalaryModal teachers={teachers} onSave={(d) => addSalary.mutate(d, { onSuccess: () => setShowModal(false) })} onClose={() => setShowModal(false)} loading={addSalary.isPending} />}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Salaries</h2>
          <p className="text-sm text-muted-foreground mt-1">Manage teacher and staff salary payments</p>
        </div>
        <button type="button" onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" data-ocid="salaries.add_button"><Plus size={16} /> Record Salary</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-xs text-muted-foreground">Total Records</p>
          <p className="text-2xl font-bold text-foreground mt-1">{salaries.length}</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-xs text-muted-foreground">Total Paid (BDT)</p>
          <p className="text-2xl font-bold text-foreground mt-1">{totalAmount.toLocaleString()}</p>
        </div>
      </div>
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center" data-ocid="salaries.loading_state"><div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" /></div>
        ) : isError ? (
          <div className="p-8 text-center text-sm text-destructive" data-ocid="salaries.error_state">Failed to load salary records.</div>
        ) : salaries.length === 0 ? (
          <div className="p-8 text-center" data-ocid="salaries.empty_state"><p className="text-sm text-muted-foreground">No salary payments recorded yet.</p></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted/40 border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Person</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Month/Year</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Paid Date</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {salaries.map((s, i) => {
                  const t = teacherMap.get(s.personId.toString());
                  return (
                    <tr key={s.id.toString()} className="border-b border-border hover:bg-muted/40 transition-colors" data-ocid={`salaries.item.${i + 1}`}>
                      <td className="px-4 py-3 text-sm font-medium text-foreground">{t ? t.name : s.personId.toString()}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{MONTHS[Number(s.month) - 1]} {s.year.toString()}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{s.paidDate}</td>
                      <td className="px-4 py-3 text-sm font-medium text-foreground text-right">{Number(s.amount).toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <button type="button" onClick={() => handleDelete(s.id)} disabled={deleteSalary.isPending} className={`p-1.5 rounded-md transition-colors ${deletingId === s.id ? "bg-destructive text-destructive-foreground" : "bg-destructive/10 text-destructive hover:bg-destructive/20"}`} data-ocid={`salaries.delete_button.${i + 1}`}>
                          {deletingId === s.id ? <Check size={14} /> : <Trash2 size={14} />}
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
