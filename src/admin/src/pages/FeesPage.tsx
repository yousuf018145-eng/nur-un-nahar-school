import { useState } from "react";
import { useFeePayments, useAddFeePayment, useDeleteFeePayment } from "@/hooks/useAccounts";
import { useStudents } from "@/hooks/useSchool";
import type { FeePaymentInput } from "../../../../src/frontend/src/backend";
import { Plus, Trash2, X, Check } from "lucide-react";

function today() { return new Date().toISOString().split("T")[0]; }

type ModalProps = { students: Array<{ id: bigint; name: string; rollNumber: bigint }>; onSave: (d: FeePaymentInput) => void; onClose: () => void; loading: boolean; };

function FeeModal({ students, onSave, onClose, loading }: ModalProps) {
  const [form, setForm] = useState<FeePaymentInput>({ studentId: BigInt(0), date: today(), description: "", receiptNo: "", amount: BigInt(0) });
  const setStr = (k: keyof FeePaymentInput, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const setBig = (k: keyof FeePaymentInput, v: string) => setForm((f) => ({ ...f, [k]: BigInt(v || 0) }));
  return (
    <div className="fixed inset-0 bg-foreground/30 z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl w-full max-w-md shadow-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">Record Fee Payment</h3>
          <button type="button" onClick={onClose} className="text-muted-foreground hover:text-foreground" data-ocid="fees.close_button"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground">Student *</label>
            <select className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.studentId.toString()} onChange={(e) => setBig("studentId", e.target.value)} data-ocid="fees.select">
              <option value="0">Select student</option>
              {students.map((s) => <option key={s.id.toString()} value={s.id.toString()}>Roll {s.rollNumber.toString()} — {s.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Date *</label>
              <input type="date" className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.date} onChange={(e) => setStr("date", e.target.value)} data-ocid="fees.date_input" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Amount (BDT) *</label>
              <input type="number" className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.amount.toString()} onChange={(e) => setBig("amount", e.target.value)} data-ocid="fees.amount_input" />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Receipt No *</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.receiptNo} onChange={(e) => setStr("receiptNo", e.target.value)} data-ocid="fees.receipt_input" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Description</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.description} onChange={(e) => setStr("description", e.target.value)} data-ocid="fees.input" />
          </div>
        </div>
        <div className="flex justify-end gap-2 px-5 py-4 border-t border-border">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-input hover:bg-muted transition-colors" data-ocid="fees.cancel_button">Cancel</button>
          <button type="button" onClick={() => onSave(form)} disabled={loading || form.studentId === BigInt(0) || !form.receiptNo} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors" data-ocid="fees.submit_button">{loading ? "Saving..." : "Save"}</button>
        </div>
      </div>
    </div>
  );
}

export default function FeesPage() {
  const { data: fees = [], isLoading, isError } = useFeePayments();
  const { data: students = [] } = useStudents();
  const addFee = useAddFeePayment();
  const deleteFee = useDeleteFeePayment();
  const [showModal, setShowModal] = useState(false);
  const [deletingId, setDeletingId] = useState<bigint | null>(null);

  const handleDelete = (id: bigint) => {
    if (deletingId === id) { deleteFee.mutate(id, { onSuccess: () => setDeletingId(null) }); }
    else { setDeletingId(id); setTimeout(() => setDeletingId(null), 3000); }
  };

  const studentMap = new Map(students.map((s) => [s.id.toString(), s]));
  const totalAmount = fees.reduce((sum, f) => sum + Number(f.amount), 0);

  return (
    <div data-ocid="fees.page">
      {showModal && <FeeModal students={students} onSave={(d) => addFee.mutate(d, { onSuccess: () => setShowModal(false) })} onClose={() => setShowModal(false)} loading={addFee.isPending} />}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Fee Payments</h2>
          <p className="text-sm text-muted-foreground mt-1">Record and manage student fee payments</p>
        </div>
        <button type="button" onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" data-ocid="fees.add_button"><Plus size={16} /> Record Payment</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-xs text-muted-foreground">Total Payments</p>
          <p className="text-2xl font-bold text-foreground mt-1">{fees.length}</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-xs text-muted-foreground">Total Collected (BDT)</p>
          <p className="text-2xl font-bold text-foreground mt-1">{totalAmount.toLocaleString()}</p>
        </div>
      </div>
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center" data-ocid="fees.loading_state"><div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" /></div>
        ) : isError ? (
          <div className="p-8 text-center text-sm text-destructive" data-ocid="fees.error_state">Failed to load fee records.</div>
        ) : fees.length === 0 ? (
          <div className="p-8 text-center" data-ocid="fees.empty_state"><p className="text-sm text-muted-foreground">No fee payments recorded yet.</p></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted/40 border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Receipt No</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Student</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Date</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {fees.map((f, i) => {
                  const s = studentMap.get(f.studentId.toString());
                  return (
                    <tr key={f.id.toString()} className="border-b border-border hover:bg-muted/40 transition-colors" data-ocid={`fees.item.${i + 1}`}>
                      <td className="px-4 py-3 text-sm font-mono text-foreground">{f.receiptNo}</td>
                      <td className="px-4 py-3 text-sm text-foreground">{s ? s.name : f.studentId.toString()}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{f.date}</td>
                      <td className="px-4 py-3 text-sm font-medium text-foreground text-right">{Number(f.amount).toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <button type="button" onClick={() => handleDelete(f.id)} disabled={deleteFee.isPending} className={`p-1.5 rounded-md transition-colors ${deletingId === f.id ? "bg-destructive text-destructive-foreground" : "bg-destructive/10 text-destructive hover:bg-destructive/20"}`} data-ocid={`fees.delete_button.${i + 1}`}>
                          {deletingId === f.id ? <Check size={14} /> : <Trash2 size={14} />}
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
