import { useState } from "react";
import { useDonations, useAddDonation, useDeleteDonation } from "@/hooks/useAccounts";
import type { DonationInput } from "../../../../src/frontend/src/backend";
import { Plus, Trash2, X, Check } from "lucide-react";

function today() { return new Date().toISOString().split("T")[0]; }

type ModalProps = { onSave: (d: DonationInput) => void; onClose: () => void; loading: boolean; };

function DonationModal({ onSave, onClose, loading }: ModalProps) {
  const [form, setForm] = useState<DonationInput>({ donorName: "", date: today(), description: "", amount: BigInt(0) });
  const setStr = (k: keyof DonationInput, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const setBig = (k: keyof DonationInput, v: string) => setForm((f) => ({ ...f, [k]: BigInt(v || 0) }));
  return (
    <div className="fixed inset-0 bg-foreground/30 z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl w-full max-w-md shadow-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">Record Donation</h3>
          <button type="button" onClick={onClose} className="text-muted-foreground hover:text-foreground" data-ocid="donations.close_button"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground">Donor Name *</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.donorName} onChange={(e) => setStr("donorName", e.target.value)} data-ocid="donations.input" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Date</label>
              <input type="date" className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.date} onChange={(e) => setStr("date", e.target.value)} data-ocid="donations.date_input" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Amount (BDT) *</label>
              <input type="number" className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.amount.toString()} onChange={(e) => setBig("amount", e.target.value)} data-ocid="donations.amount_input" />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Description</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.description} onChange={(e) => setStr("description", e.target.value)} data-ocid="donations.desc_input" />
          </div>
        </div>
        <div className="flex justify-end gap-2 px-5 py-4 border-t border-border">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-input hover:bg-muted transition-colors" data-ocid="donations.cancel_button">Cancel</button>
          <button type="button" onClick={() => onSave(form)} disabled={loading || !form.donorName} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors" data-ocid="donations.submit_button">{loading ? "Saving..." : "Save"}</button>
        </div>
      </div>
    </div>
  );
}

export default function DonationsPage() {
  const { data: donations = [], isLoading, isError } = useDonations();
  const addDonation = useAddDonation();
  const deleteDonation = useDeleteDonation();
  const [showModal, setShowModal] = useState(false);
  const [deletingId, setDeletingId] = useState<bigint | null>(null);

  const handleDelete = (id: bigint) => {
    if (deletingId === id) { deleteDonation.mutate(id, { onSuccess: () => setDeletingId(null) }); }
    else { setDeletingId(id); setTimeout(() => setDeletingId(null), 3000); }
  };

  const total = donations.reduce((sum, d) => sum + Number(d.amount), 0);

  return (
    <div data-ocid="donations.page">
      {showModal && <DonationModal onSave={(d) => addDonation.mutate(d, { onSuccess: () => setShowModal(false) })} onClose={() => setShowModal(false)} loading={addDonation.isPending} />}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Donations</h2>
          <p className="text-sm text-muted-foreground mt-1">Track donations and contributions</p>
        </div>
        <button type="button" onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" data-ocid="donations.add_button"><Plus size={16} /> Record Donation</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-xs text-muted-foreground">Total Donations</p>
          <p className="text-2xl font-bold text-foreground mt-1">{donations.length}</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-xs text-muted-foreground">Total Amount (BDT)</p>
          <p className="text-2xl font-bold text-foreground mt-1">{total.toLocaleString()}</p>
        </div>
      </div>
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center" data-ocid="donations.loading_state"><div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" /></div>
        ) : isError ? (
          <div className="p-8 text-center text-sm text-destructive" data-ocid="donations.error_state">Failed to load donations.</div>
        ) : donations.length === 0 ? (
          <div className="p-8 text-center" data-ocid="donations.empty_state"><p className="text-sm text-muted-foreground">No donations recorded yet.</p></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted/40 border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Donor</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Description</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">Amount (BDT)</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {donations.map((d, i) => (
                  <tr key={d.id.toString()} className="border-b border-border hover:bg-muted/40 transition-colors" data-ocid={`donations.item.${i + 1}`}>
                    <td className="px-4 py-3 text-sm font-medium text-foreground">{d.donorName}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{d.date}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{d.description || "—"}</td>
                    <td className="px-4 py-3 text-sm font-medium text-foreground text-right">{Number(d.amount).toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <button type="button" onClick={() => handleDelete(d.id)} disabled={deleteDonation.isPending} className={`p-1.5 rounded-md transition-colors ${deletingId === d.id ? "bg-destructive text-destructive-foreground" : "bg-destructive/10 text-destructive hover:bg-destructive/20"}`} data-ocid={`donations.delete_button.${i + 1}`}>
                        {deletingId === d.id ? <Check size={14} /> : <Trash2 size={14} />}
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
