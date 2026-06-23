import { useState } from "react";
import { useDailyIncomes, useAddDailyIncome, useDeleteDailyIncome } from "@/hooks/useAccounts";
import type { DailyIncomeInput } from "../../../../src/frontend/src/backend";
import { Plus, Trash2, X, Check } from "lucide-react";

function today() { return new Date().toISOString().split("T")[0]; }

type ModalProps = { onSave: (d: DailyIncomeInput) => void; onClose: () => void; loading: boolean; };

function IncomeModal({ onSave, onClose, loading }: ModalProps) {
  const [form, setForm] = useState<DailyIncomeInput>({ date: today(), description: "", category: "", amount: BigInt(0) });
  const setStr = (k: keyof DailyIncomeInput, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const setBig = (k: keyof DailyIncomeInput, v: string) => setForm((f) => ({ ...f, [k]: BigInt(v || 0) }));
  return (
    <div className="fixed inset-0 bg-foreground/30 z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl w-full max-w-md shadow-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">Record Daily Income</h3>
          <button type="button" onClick={onClose} className="text-muted-foreground hover:text-foreground" data-ocid="income.close_button"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Date</label>
              <input type="date" className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.date} onChange={(e) => setStr("date", e.target.value)} data-ocid="income.date_input" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Amount (BDT) *</label>
              <input type="number" className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.amount.toString()} onChange={(e) => setBig("amount", e.target.value)} data-ocid="income.amount_input" />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Category</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="e.g. Tuition, Government Grant" value={form.category} onChange={(e) => setStr("category", e.target.value)} data-ocid="income.category_input" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Description</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.description} onChange={(e) => setStr("description", e.target.value)} data-ocid="income.input" />
          </div>
        </div>
        <div className="flex justify-end gap-2 px-5 py-4 border-t border-border">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-input hover:bg-muted transition-colors" data-ocid="income.cancel_button">Cancel</button>
          <button type="button" onClick={() => onSave(form)} disabled={loading || form.amount === BigInt(0)} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors" data-ocid="income.submit_button">{loading ? "Saving..." : "Save"}</button>
        </div>
      </div>
    </div>
  );
}

export default function IncomePage() {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const { data: incomes = [], isLoading, isError } = useDailyIncomes(fromDate || undefined, toDate || undefined);
  const addIncome = useAddDailyIncome();
  const deleteIncome = useDeleteDailyIncome();
  const [showModal, setShowModal] = useState(false);
  const [deletingId, setDeletingId] = useState<bigint | null>(null);

  const handleDelete = (id: bigint) => {
    if (deletingId === id) { deleteIncome.mutate(id, { onSuccess: () => setDeletingId(null) }); }
    else { setDeletingId(id); setTimeout(() => setDeletingId(null), 3000); }
  };

  const total = incomes.reduce((sum, i) => sum + Number(i.amount), 0);

  return (
    <div data-ocid="income.page">
      {showModal && <IncomeModal onSave={(d) => addIncome.mutate(d, { onSuccess: () => setShowModal(false) })} onClose={() => setShowModal(false)} loading={addIncome.isPending} />}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Daily Income</h2>
          <p className="text-sm text-muted-foreground mt-1">Track daily income entries</p>
        </div>
        <button type="button" onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" data-ocid="income.add_button"><Plus size={16} /> Add Income</button>
      </div>
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="flex items-center gap-2">
          <label className="text-xs text-muted-foreground">From:</label>
          <input type="date" className="px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={fromDate} onChange={(e) => setFromDate(e.target.value)} data-ocid="income.from_input" />
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs text-muted-foreground">To:</label>
          <input type="date" className="px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={toDate} onChange={(e) => setToDate(e.target.value)} data-ocid="income.to_input" />
        </div>
        {(fromDate || toDate) && <button type="button" onClick={() => { setFromDate(""); setToDate(""); }} className="text-xs px-3 py-2 rounded-lg border border-input hover:bg-muted transition-colors" data-ocid="income.clear_button">Clear Filter</button>}
      </div>
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 mb-4">
        <p className="text-xs text-muted-foreground">Total (filtered)</p>
        <p className="text-xl font-bold text-foreground">৳{total.toLocaleString()}</p>
      </div>
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center" data-ocid="income.loading_state"><div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" /></div>
        ) : isError ? (
          <div className="p-8 text-center text-sm text-destructive" data-ocid="income.error_state">Failed to load income records.</div>
        ) : incomes.length === 0 ? (
          <div className="p-8 text-center" data-ocid="income.empty_state"><p className="text-sm text-muted-foreground">No income records found.</p></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted/40 border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Category</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Description</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">Amount (BDT)</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {incomes.map((inc, i) => (
                  <tr key={inc.id.toString()} className="border-b border-border hover:bg-muted/40 transition-colors" data-ocid={`income.item.${i + 1}`}>
                    <td className="px-4 py-3 text-sm text-foreground">{inc.date}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{inc.category || "—"}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{inc.description || "—"}</td>
                    <td className="px-4 py-3 text-sm font-medium text-foreground text-right">{Number(inc.amount).toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <button type="button" onClick={() => handleDelete(inc.id)} disabled={deleteIncome.isPending} className={`p-1.5 rounded-md transition-colors ${deletingId === inc.id ? "bg-destructive text-destructive-foreground" : "bg-destructive/10 text-destructive hover:bg-destructive/20"}`} data-ocid={`income.delete_button.${i + 1}`}>
                        {deletingId === inc.id ? <Check size={14} /> : <Trash2 size={14} />}
                      </button>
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
