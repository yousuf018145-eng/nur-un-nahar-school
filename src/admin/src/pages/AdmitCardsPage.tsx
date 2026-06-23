import { useState } from "react";
import { useExams, useAdmitCards, useAddAdmitCard } from "@/hooks/useExams";
import { useStudents } from "@/hooks/useSchool";
import type { AdmitCardInput } from "../../../../src/frontend/src/backend";
import { Plus, X, Printer } from "lucide-react";

type ModalProps = {
  examId: bigint;
  students: Array<{ id: bigint; name: string; rollNumber: bigint }>;
  onSave: (d: AdmitCardInput) => void;
  onClose: () => void;
  loading: boolean;
};

function AdmitCardModal({ examId, students, onSave, onClose, loading }: ModalProps) {
  const today = new Date().toISOString().split("T")[0];
  const [form, setForm] = useState<AdmitCardInput>({ examId, studentId: BigInt(0), examDate: today, roomNumber: "", seatNumber: "" });
  const setBig = (k: keyof AdmitCardInput, v: string) => setForm((f) => ({ ...f, [k]: BigInt(v || 0) }));
  const setStr = (k: keyof AdmitCardInput, v: string) => setForm((f) => ({ ...f, [k]: v }));
  return (
    <div className="fixed inset-0 bg-foreground/30 z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl w-full max-w-md shadow-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">Generate Admit Card</h3>
          <button type="button" onClick={onClose} className="text-muted-foreground hover:text-foreground" data-ocid="admitcards.close_button"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground">Student *</label>
            <select className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.studentId.toString()} onChange={(e) => setBig("studentId", e.target.value)} data-ocid="admitcards.select">
              <option value="0">Select student</option>
              {students.map((s) => <option key={s.id.toString()} value={s.id.toString()}>Roll {s.rollNumber.toString()} — {s.name}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Exam Date</label>
            <input type="date" className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.examDate} onChange={(e) => setStr("examDate", e.target.value)} data-ocid="admitcards.date_input" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Room Number</label>
              <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.roomNumber} onChange={(e) => setStr("roomNumber", e.target.value)} data-ocid="admitcards.room_input" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Seat Number</label>
              <input className="mt-1 w-full px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={form.seatNumber} onChange={(e) => setStr("seatNumber", e.target.value)} data-ocid="admitcards.seat_input" />
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-2 px-5 py-4 border-t border-border">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-input hover:bg-muted transition-colors" data-ocid="admitcards.cancel_button">Cancel</button>
          <button type="button" onClick={() => onSave(form)} disabled={loading || form.studentId === BigInt(0)} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors" data-ocid="admitcards.submit_button">{loading ? "Saving..." : "Generate"}</button>
        </div>
      </div>
    </div>
  );
}

export default function AdmitCardsPage() {
  const { data: exams = [] } = useExams();
  const { data: students = [] } = useStudents();
  const [selectedExam, setSelectedExam] = useState("");
  const examId = selectedExam ? BigInt(selectedExam) : BigInt(0);
  const { data: cards = [], isLoading } = useAdmitCards(examId);
  const addCard = useAddAdmitCard();
  const [showModal, setShowModal] = useState(false);

  const studentMap = new Map(students.map((s) => [s.id.toString(), s]));
  const selectedExamObj = exams.find((e) => e.id === examId);

  const handlePrint = () => window.print();

  return (
    <div data-ocid="admitcards.page">
      {showModal && selectedExam && (
        <AdmitCardModal
          examId={examId}
          students={students}
          onSave={(d) => addCard.mutate(d, { onSuccess: () => setShowModal(false) })}
          onClose={() => setShowModal(false)}
          loading={addCard.isPending}
        />
      )}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Admit Cards</h2>
          <p className="text-sm text-muted-foreground mt-1">Generate and manage exam admit cards</p>
        </div>
        <div className="flex items-center gap-3">
          <button type="button" onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg border border-input hover:bg-muted transition-colors" data-ocid="admitcards.print_button"><Printer size={16} /> Print</button>
          <button type="button" onClick={() => setShowModal(true)} disabled={!selectedExam} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors" data-ocid="admitcards.add_button"><Plus size={16} /> Generate Card</button>
        </div>
      </div>
      <div className="mb-4">
        <select className="px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={selectedExam} onChange={(e) => setSelectedExam(e.target.value)} data-ocid="admitcards.filter.tab">
          <option value="">Select Exam</option>
          {exams.map((e) => <option key={e.id.toString()} value={e.id.toString()}>{e.name} — {e.schoolClass}</option>)}
        </select>
      </div>
      {!selectedExam ? (
        <div className="p-12 text-center bg-card border border-border rounded-xl" data-ocid="admitcards.empty_state">
          <p className="text-sm text-muted-foreground">Select an exam to view and manage admit cards.</p>
        </div>
      ) : isLoading ? (
        <div className="p-8 text-center bg-card border border-border rounded-xl" data-ocid="admitcards.loading_state"><div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" /></div>
      ) : cards.length === 0 ? (
        <div className="p-8 text-center bg-card border border-border rounded-xl" data-ocid="admitcards.empty_state"><p className="text-sm text-muted-foreground">No admit cards generated for this exam yet.</p></div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map((card, i) => {
            const s = studentMap.get(card.studentId.toString());
            return (
              <div key={card.id.toString()} className="bg-card border-2 border-border rounded-xl p-5 space-y-3" data-ocid={`admitcards.item.${i + 1}`}>
                <div className="text-center border-b border-border pb-3">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Begum Nur Un Nahar Govt Primary School</p>
                  <p className="font-bold text-foreground mt-1">{selectedExamObj?.name ?? "Exam"}</p>
                  <p className="text-xs text-muted-foreground">{selectedExamObj?.schoolClass}</p>
                </div>
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Student:</span>
                    <span className="font-medium text-foreground">{s ? s.name : "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Roll No:</span>
                    <span className="font-mono text-foreground">{s ? s.rollNumber.toString() : "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Exam Date:</span>
                    <span className="text-foreground">{card.examDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Room:</span>
                    <span className="text-foreground">{card.roomNumber || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Seat:</span>
                    <span className="font-mono text-foreground">{card.seatNumber || "—"}</span>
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
