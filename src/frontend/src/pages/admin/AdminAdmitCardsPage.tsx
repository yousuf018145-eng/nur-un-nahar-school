import type { AdmitCard, AdmitCardInput } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useAddAdmitCard, useAdmitCards, useExams } from "@/hooks/useExams";
import { useStudents } from "@/hooks/useSchool";
import { Plus, Printer, Save, X } from "lucide-react";
import { useRef, useState } from "react";

const SCHOOL_NAME = "বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয়";
const SCHOOL_META = "১৮৫ নং | পূর্ব পোলমগরা, মীরসরাই, চট্টগ্রাম";

interface PrintCardProps {
  card: AdmitCard;
  studentName: string;
  rollNumber: string;
  schoolClass: string;
  examName: string;
  onClose: () => void;
}

function PrintCard({
  card,
  studentName,
  rollNumber,
  schoolClass,
  examName,
  onClose,
}: PrintCardProps) {
  const printRef = useRef<HTMLDivElement>(null);

  function handlePrint() {
    const content = printRef.current?.innerHTML ?? "";
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(`
      <html>
        <head>
          <title>প্রবেশপত্র — ${examName}</title>
          <style>
            body { font-family: sans-serif; margin: 0; padding: 20px; }
            .card { border: 2px solid #333; border-radius: 8px; padding: 20px; max-width: 400px; margin: auto; }
            .school { text-align: center; border-bottom: 1px solid #999; padding-bottom: 12px; margin-bottom: 12px; }
            .school h1 { font-size: 15px; margin: 0 0 4px 0; }
            .school p { font-size: 11px; margin: 0; color: #555; }
            .badge { background: #1a5c32; color: white; text-align: center; padding: 6px; border-radius: 4px; font-size: 14px; font-weight: bold; margin-bottom: 12px; }
            .row { display: flex; justify-content: space-between; padding: 5px 0; border-bottom: 1px dotted #ddd; font-size: 13px; }
            .row .label { color: #555; }
            .row .value { font-weight: 600; }
            .footer { text-align: center; font-size: 11px; color: #777; margin-top: 12px; }
          </style>
        </head>
        <body>${content}</body>
      </html>
    `);
    win.document.close();
    win.focus();
    win.print();
    win.close();
  }

  const rows = [
    ["পরীক্ষার নাম", examName],
    ["শিক্ষার্থীর নাম", studentName],
    ["রোল নম্বর", rollNumber],
    ["শ্রেণি", schoolClass],
    ["আসন নং", card.seatNumber],
    ["কক্ষ নং", card.roomNumber],
    ["পরীক্ষার তারিখ", card.examDate],
  ] as const;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      data-ocid="admit.dialog"
    >
      <div className="bg-card rounded-lg shadow-lg w-full max-w-md">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="font-semibold text-foreground">প্রবেশপত্র প্রিভিউ</h3>
          <button
            type="button"
            onClick={onClose}
            data-ocid="admit.close_button"
            className="text-muted-foreground hover:text-foreground transition-smooth"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-4">
          <div ref={printRef} className="border-2 border-border rounded-lg p-4">
            <div className="text-center border-b border-border pb-3 mb-3">
              <p className="font-bold text-base text-foreground">
                {SCHOOL_NAME}
              </p>
              <p className="text-xs text-muted-foreground">{SCHOOL_META}</p>
            </div>
            <div className="bg-primary/10 text-primary text-center py-1.5 rounded text-sm font-bold mb-3">
              প্রবেশপত্র
            </div>
            {rows.map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between py-1.5 border-b border-border/50 text-sm last:border-0"
              >
                <span className="text-muted-foreground">{label}</span>
                <span className="font-semibold text-foreground">{value}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-end gap-2 p-4 border-t border-border">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            data-ocid="admit.cancel_button"
          >
            বন্ধ করুন
          </Button>
          <Button
            type="button"
            onClick={handlePrint}
            data-ocid="admit.confirm_button"
          >
            <Printer className="w-4 h-4 mr-1.5" /> প্রিন্ট করুন
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function AdminAdmitCardsPage() {
  const { data: exams = [], isLoading: examsLoading } = useExams();
  const [selectedExamId, setSelectedExamId] = useState<bigint | null>(null);
  const selectedExam = exams.find((e) => e.id === selectedExamId);

  const { data: cards = [], isLoading: cardsLoading } = useAdmitCards(
    selectedExamId ?? BigInt(0),
  );
  const { data: students = [] } = useStudents();
  const addCard = useAddAdmitCard();

  const [showForm, setShowForm] = useState(false);
  const [printCard, setPrintCard] = useState<AdmitCard | null>(null);
  const [form, setForm] = useState({
    studentId: "",
    seatNumber: "",
    roomNumber: "",
    examDate: "",
  });

  function closeForm() {
    setShowForm(false);
    setForm({ studentId: "", seatNumber: "", roomNumber: "", examDate: "" });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedExamId) return;
    const input: AdmitCardInput = {
      examId: selectedExamId,
      studentId: BigInt(form.studentId),
      seatNumber: form.seatNumber,
      roomNumber: form.roomNumber,
      examDate: form.examDate,
    };
    await addCard.mutateAsync(input);
    closeForm();
  }

  function getStudent(id: bigint) {
    return students.find((s) => s.id === id);
  }

  return (
    <div className="space-y-5" data-ocid="admit.page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            প্রবেশ পত্র
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">Admit Cards</p>
        </div>
        {selectedExamId && (
          <Button
            onClick={() => setShowForm(true)}
            data-ocid="admit.add_button"
          >
            <Plus className="w-4 h-4 mr-1.5" /> নতুন প্রবেশপত্র
          </Button>
        )}
      </div>

      {/* Exam Selector */}
      <div className="bg-card border border-border rounded-lg p-4">
        <Label
          htmlFor="admit-exam"
          className="text-sm font-semibold mb-2 block"
        >
          পরীক্ষা বেছে নিন
        </Label>
        {examsLoading ? (
          <Skeleton className="h-9 w-64" />
        ) : (
          <select
            id="admit-exam"
            value={selectedExamId?.toString() ?? ""}
            onChange={(e) => {
              setSelectedExamId(e.target.value ? BigInt(e.target.value) : null);
              setShowForm(false);
            }}
            data-ocid="admit.select"
            className="flex h-9 w-full max-w-xs rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <option value="">-- পরীক্ষা বেছে নিন --</option>
            {exams.map((exam) => (
              <option key={exam.id.toString()} value={exam.id.toString()}>
                {exam.name} — {exam.schoolClass} ({exam.year.toString()})
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Add Form */}
      {showForm && selectedExamId && (
        <div
          className="bg-card border border-border rounded-lg p-5"
          data-ocid="admit.dialog"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-foreground">
              প্রবেশপত্র তৈরি করুন — {selectedExam?.name}
            </h2>
            <button
              type="button"
              onClick={closeForm}
              data-ocid="admit.close_button"
              className="text-muted-foreground hover:text-foreground transition-smooth"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="space-y-1.5">
              <Label htmlFor="ac-student">
                শিক্ষার্থী <span className="text-destructive">*</span>
              </Label>
              <select
                id="ac-student"
                value={form.studentId}
                onChange={(e) =>
                  setForm({ ...form, studentId: e.target.value })
                }
                required
                data-ocid="admit.input"
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="">শিক্ষার্থী বেছে নিন</option>
                {students.map((s) => (
                  <option key={s.id.toString()} value={s.id.toString()}>
                    {s.name} (রোল: {s.rollNumber.toString()})
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ac-seat">
                আসন নং <span className="text-destructive">*</span>
              </Label>
              <Input
                id="ac-seat"
                value={form.seatNumber}
                onChange={(e) =>
                  setForm({ ...form, seatNumber: e.target.value })
                }
                placeholder="যেমন: A-01"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ac-room">
                কক্ষ নং <span className="text-destructive">*</span>
              </Label>
              <Input
                id="ac-room"
                value={form.roomNumber}
                onChange={(e) =>
                  setForm({ ...form, roomNumber: e.target.value })
                }
                placeholder="যেমন: ১০১"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ac-date">
                পরীক্ষার তারিখ <span className="text-destructive">*</span>
              </Label>
              <Input
                id="ac-date"
                type="date"
                value={form.examDate}
                onChange={(e) => setForm({ ...form, examDate: e.target.value })}
                required
              />
            </div>
            <div className="sm:col-span-2 flex gap-2 justify-end pt-1">
              <Button
                type="button"
                variant="outline"
                onClick={closeForm}
                data-ocid="admit.cancel_button"
              >
                বাতিল
              </Button>
              <Button
                type="submit"
                disabled={addCard.isPending}
                data-ocid="admit.submit_button"
              >
                <Save className="w-4 h-4 mr-1.5" />
                {addCard.isPending ? "সংরক্ষণ হচ্ছে..." : "সংরক্ষণ করুন"}
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Cards Table */}
      {selectedExamId && (
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          {cardsLoading ? (
            <div className="p-6 space-y-3" data-ocid="admit.loading_state">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : cards.length === 0 ? (
            <div className="p-12 text-center" data-ocid="admit.empty_state">
              <p className="text-3xl mb-3">🪪</p>
              <p className="text-muted-foreground text-sm">
                এই পরীক্ষার কোনো প্রবেশপত্র তৈরি হয়নি।
              </p>
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className="bg-muted/40 border-b border-border">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                    শিক্ষার্থী
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                    রোল
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                    আসন নং
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                    কক্ষ নং
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                    তারিখ
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                    প্রিন্ট
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {cards.map((card, idx) => {
                  const student = getStudent(card.studentId);
                  return (
                    <tr
                      key={card.id.toString()}
                      className="hover:bg-muted/20 transition-smooth"
                      data-ocid={`admit.item.${idx + 1}`}
                    >
                      <td className="px-4 py-3 font-medium">
                        {student?.name ?? card.studentId.toString()}
                      </td>
                      <td className="px-4 py-3 tabular-nums text-muted-foreground">
                        {student?.rollNumber.toString() ?? "—"}
                      </td>
                      <td className="px-4 py-3">{card.seatNumber}</td>
                      <td className="px-4 py-3">{card.roomNumber}</td>
                      <td className="px-4 py-3 tabular-nums">
                        {card.examDate}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => setPrintCard(card)}
                          data-ocid={`admit.open_modal_button.${idx + 1}`}
                          className="p-1.5 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth"
                          aria-label="প্রিন্ট"
                        >
                          <Printer className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Print Modal */}
      {printCard &&
        (() => {
          const student = getStudent(printCard.studentId);
          return (
            <PrintCard
              card={printCard}
              studentName={student?.name ?? ""}
              rollNumber={student?.rollNumber.toString() ?? ""}
              schoolClass={
                student?.schoolClass ?? selectedExam?.schoolClass ?? ""
              }
              examName={selectedExam?.name ?? ""}
              onClose={() => setPrintCard(null)}
            />
          );
        })()}
    </div>
  );
}
