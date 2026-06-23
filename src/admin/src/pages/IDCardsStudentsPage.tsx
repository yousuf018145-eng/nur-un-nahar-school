import { useState } from "react";
import { useIDCards, useIssueIDCard } from "@/hooks/useAdmission";
import { IDCardPersonType } from "../../../../src/frontend/src/backend";
import { useStudents } from "@/hooks/useSchool";
import type { IDCardInput } from "../../../../src/frontend/src/backend";
import { CreditCard, Plus, X, Printer } from "lucide-react";

function today() { return new Date().toISOString().split("T")[0]; }

type ModalProps = {
  students: Array<{ id: bigint; name: string; rollNumber: bigint; schoolClass: string }>;
  onSave: (d: IDCardInput) => void;
  onClose: () => void;
  loading: boolean;
};

function IssueModal({ students, onSave, onClose, loading }: ModalProps) {
  const [form, setForm] = useState<IDCardInput>({ personId: BigInt(0), personType: IDCardPersonType.student, cardNumber: "", issueDate: today(), qrData: "" });
  const setBig = (k: keyof IDCardInput, v: string) => setForm((f) => ({ ...f, [k]: BigInt(v || 0) }));
  const setStr = (k: keyof IDCardInput, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const selectedStudent = students.find((s) => s.id === form.personId);

  return (
    <div className="fixed inset-0 bg-foreground/30 z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl w-full max-w-md shadow-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">Issue Student ID Card</h3>
          <button type="button" onClick={onClose} className="text-muted-foreground hover:text-foreground" data-ocid="idcards.students.close_button"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground">Student *</label>
            <select className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.personId.toString()} onChange={(e) => setBig("personId", e.target.value)} data-ocid="idcards.students.select">
              <option value="0">Select student</option>
              {students.map((s) => <option key={s.id.toString()} value={s.id.toString()}>Roll {s.rollNumber.toString()} — {s.name}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Card Number *</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="e.g. STU-2025-001" value={form.cardNumber} onChange={(e) => setStr("cardNumber", e.target.value)} data-ocid="idcards.students.input" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Issue Date</label>
            <input type="date" className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.issueDate} onChange={(e) => setStr("issueDate", e.target.value)} data-ocid="idcards.students.date_input" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">QR Data</label>
            <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Card number or student info" value={form.qrData} onChange={(e) => setStr("qrData", e.target.value)} data-ocid="idcards.students.qr_input" />
          </div>
        </div>
        <div className="flex justify-end gap-2 px-5 py-4 border-t border-border">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-input hover:bg-muted transition-colors" data-ocid="idcards.students.cancel_button">Cancel</button>
          <button type="button" onClick={() => onSave(form)} disabled={loading || form.personId === BigInt(0) || !form.cardNumber} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors" data-ocid="idcards.students.submit_button">{loading ? "Issuing..." : "Issue Card"}</button>
        </div>
      </div>
    </div>
  );
}

export default function IDCardsStudentsPage() {
  const { data: cards = [], isLoading, isError } = useIDCards(IDCardPersonType.student);
  const { data: students = [] } = useStudents();
  const issueCard = useIssueIDCard();
  const [showModal, setShowModal] = useState(false);

  const studentMap = new Map(students.map((s) => [s.id.toString(), s]));

  return (
    <div data-ocid="idcards.students.page">
      {showModal && <IssueModal students={students} onSave={(d) => issueCard.mutate(d, { onSuccess: () => setShowModal(false) })} onClose={() => setShowModal(false)} loading={issueCard.isPending} />}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Student ID Cards</h2>
          <p className="text-sm text-muted-foreground mt-1">Issue and manage student identity cards</p>
        </div>
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => window.print()} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg border border-input hover:bg-muted transition-colors" data-ocid="idcards.students.print_button"><Printer size={16} /> Print</button>
          <button type="button" onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" data-ocid="idcards.students.add_button"><Plus size={16} /> Issue Card</button>
        </div>
      </div>
      {isLoading ? (
        <div className="p-8 text-center bg-card border border-border rounded-xl" data-ocid="idcards.students.loading_state"><div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" /></div>
      ) : isError ? (
        <div className="p-8 text-center text-sm text-destructive bg-card border border-border rounded-xl" data-ocid="idcards.students.error_state">Failed to load ID cards.</div>
      ) : cards.length === 0 ? (
        <div className="p-12 text-center bg-card border border-border rounded-xl" data-ocid="idcards.students.empty_state">
          <CreditCard size={40} className="mx-auto text-muted-foreground/40 mb-3" />
          <p className="text-sm font-medium text-foreground">No student ID cards issued yet</p>
          <p className="text-xs text-muted-foreground mt-1">Click "Issue Card" to create the first one.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map((card, i) => {
            const s = studentMap.get(card.personId.toString());
            return (
              <div key={card.id.toString()} className="bg-card border-2 border-border rounded-xl p-5" data-ocid={`idcards.students.item.${i + 1}`}>
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                    {s?.photoUrl ? <img src={s.photoUrl} alt={s.name} className="w-full h-full object-cover rounded-xl" /> : <CreditCard size={24} className="text-muted-foreground" />}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground truncate">{s ? s.name : "—"}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{s ? s.schoolClass : ""}</p>
                    <p className="text-xs font-mono text-primary mt-1">{card.cardNumber}</p>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-border grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-muted-foreground">Roll: </span>
                    <span className="font-mono text-foreground">{s ? s.rollNumber.toString() : "—"}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Issued: </span>
                    <span className="text-foreground">{card.issueDate}</span>
                  </div>
                  <div className="col-span-2">
                    <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full font-medium ${card.isActive ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>
                      {card.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
