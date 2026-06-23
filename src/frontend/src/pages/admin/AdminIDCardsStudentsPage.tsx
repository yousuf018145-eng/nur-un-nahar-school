import type { AdmissionApplication, IDCard, Student } from "@/backend";
import { IDCardPersonType } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAdmissionApplications,
  useIDCards,
  useIssueIDCard,
} from "@/hooks/useAdmission";
import { useStudents } from "@/hooks/useSchool";
import { CreditCard, Printer, Search, User } from "lucide-react";
import { useMemo, useState } from "react";

const NAVY = "#1a2657";
const GREEN = "#16a34a";

interface CardProps {
  student: Student;
  admission: AdmissionApplication | undefined;
}

function StudentIDCardFront({ student, admission }: CardProps) {
  return (
    <div
      id="id-card-front"
      style={{
        width: 340,
        height: 210,
        backgroundColor: "white",
        overflow: "hidden",
        border: "1px solid #d1d5db",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        fontFamily: "'Noto Sans Bengali', Arial, sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          height: 50,
          backgroundColor: NAVY,
          display: "flex",
          alignItems: "center",
          paddingLeft: 8,
          paddingRight: 8,
          gap: 4,
          flexShrink: 0,
        }}
      >
        <img
          src="/assets/images/school-seal.jpg"
          alt="seal"
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />
        <div style={{ flex: 1, textAlign: "center" }}>
          <div style={{ color: "white", fontWeight: "bold", fontSize: 10 }}>
            বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয়
          </div>
          <div style={{ color: "#e5e7eb", fontSize: 7.5 }}>
            স্থাপিত: ২০০২ ইং | পূর্ব পোলমগরা, মীরসরাই, চট্টগ্রাম
          </div>
        </div>
        <img
          src="/assets/images/school-seal.jpg"
          alt="seal"
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Body */}
      <div
        style={{
          display: "flex",
          paddingLeft: 10,
          paddingRight: 10,
          paddingTop: 6,
          paddingBottom: 6,
          gap: 6,
          flex: 1,
        }}
      >
        {/* Photo */}
        <div
          style={{
            width: "25%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 70,
              height: 70,
              borderRadius: "50%",
              border: `3px solid ${GREEN}`,
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#f3f4f6",
            }}
          >
            {student.photoUrl ? (
              <img
                src={student.photoUrl}
                alt={student.name}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              <span
                style={{ color: "#6b7280", fontSize: 20, fontWeight: "bold" }}
              >
                {student.name.charAt(0)}
              </span>
            )}
          </div>
        </div>

        {/* Info */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 3,
            justifyContent: "center",
          }}
        >
          {(
            [
              ["নাম", student.name],
              ["পিতার নাম", admission?.fatherName ?? "—"],
              ["রোল নং", String(student.rollNumber)],
              ["শ্রেণি", student.schoolClass],
              ["মোবাইল", admission?.phone ?? "—"],
            ] as [string, string][]
          ).map(([label, value]) => (
            <div key={label} style={{ display: "flex", gap: 4, fontSize: 8.5 }}>
              <span style={{ color: "#374151", fontWeight: 600, minWidth: 55 }}>
                {label}:
              </span>
              <span style={{ color: "#111827" }}>{value}</span>
            </div>
          ))}
        </div>

        {/* QR box */}
        <div
          style={{
            width: 44,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "flex-end",
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              border: "1px solid #374151",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 6,
              color: "#374151",
              textAlign: "center",
              padding: 2,
            }}
          >
            <div>ID:</div>
            <div>{String(student.id)}</div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          height: 24,
          backgroundColor: GREEN,
          position: "relative",
          flexShrink: 0,
        }}
      >
        <svg
          viewBox="0 0 340 20"
          aria-hidden="true"
          style={{ position: "absolute", top: -10, left: 0, width: "100%" }}
        >
          <path
            d="M0,10 Q85,0 170,10 Q255,20 340,10 L340,20 L0,20 Z"
            fill={GREEN}
          />
        </svg>
        <div
          style={{
            fontSize: 7,
            color: "white",
            textAlign: "right",
            paddingRight: 8,
            paddingTop: 6,
          }}
        >
          প্রধান শিক্ষকের স্বাক্ষর ________________
        </div>
      </div>
    </div>
  );
}

function StudentIDCardBack({ student }: { student: Student }) {
  return (
    <div
      id="id-card-back"
      style={{
        width: 340,
        height: 210,
        backgroundColor: "white",
        overflow: "hidden",
        border: "1px solid #d1d5db",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Noto Sans Bengali', Arial, sans-serif",
      }}
    >
      {/* Header (same as front) */}
      <div
        style={{
          height: 50,
          backgroundColor: NAVY,
          display: "flex",
          alignItems: "center",
          paddingLeft: 8,
          paddingRight: 8,
          gap: 4,
          flexShrink: 0,
        }}
      >
        <img
          src="/assets/images/school-seal.jpg"
          alt="seal"
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />
        <div style={{ flex: 1, textAlign: "center" }}>
          <div style={{ color: "white", fontWeight: "bold", fontSize: 10 }}>
            বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয়
          </div>
          <div style={{ color: "#e5e7eb", fontSize: 7.5 }}>
            স্থাপিত: ২০০২ ইং | পূর্ব পোলমগরা, মীরসরাই, চট্টগ্রাম
          </div>
        </div>
        <img
          src="/assets/images/school-seal.jpg"
          alt="seal"
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Body */}
      <div
        style={{
          paddingLeft: 10,
          paddingRight: 10,
          paddingTop: 4,
          paddingBottom: 4,
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            textAlign: "center",
            fontWeight: "bold",
            fontSize: 10,
            color: NAVY,
            marginBottom: 6,
          }}
        >
          শিক্ষার্থী পরিচয়পত্র — {student.name}
        </div>

        <ol
          style={{
            fontSize: 8,
            color: "#374151",
            lineHeight: 1.6,
            paddingLeft: 14,
            margin: 0,
          }}
        >
          <li>এই কার্ড হারিয়ে গেলে অফিসে জানাতে হবে।</li>
          <li>সর্বদা এই কার্ড সাথে রাখতে হবে।</li>
          <li>কার্ড অন্যকে ব্যবহার করতে দেওয়া যাবে না।</li>
          <li>কার্ড নষ্ট হলে নতুন কার্ডের জন্য ফি প্রদান করতে হবে।</li>
          <li>বিদ্যালয় কর্তৃপক্ষ এই কার্ড বাতিল করতে পারবেন।</li>
        </ol>

        <div style={{ marginTop: "auto", fontSize: 7.5, color: "#6b7280" }}>
          <div>ঠিকানা: পূর্ব পোলমগরা, মীরসরাই, চট্টগ্রাম</div>
          <div>প্রধান শিক্ষকের স্বাক্ষর ________________</div>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          height: 24,
          backgroundColor: GREEN,
          position: "relative",
          flexShrink: 0,
        }}
      >
        <svg
          viewBox="0 0 340 20"
          aria-hidden="true"
          style={{ position: "absolute", top: -10, left: 0, width: "100%" }}
        >
          <path
            d="M0,10 Q85,0 170,10 Q255,20 340,10 L340,20 L0,20 Z"
            fill={GREEN}
          />
        </svg>
      </div>
    </div>
  );
}

export default function AdminIDCardsStudentsPage() {
  const [search, setSearch] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [cardSide, setCardSide] = useState<"front" | "back">("front");

  const { data: students = [], isLoading: studentsLoading } = useStudents();
  const { data: cards = [], isLoading: cardsLoading } = useIDCards(
    IDCardPersonType.student,
  );
  const { data: admissions = [] } = useAdmissionApplications();
  const issueCard = useIssueIDCard();

  const cardMap = useMemo(() => {
    const map = new Map<string, IDCard>();
    for (const c of cards) map.set(c.personId.toString(), c);
    return map;
  }, [cards]);

  const admissionMap = useMemo(() => {
    const map = new Map<string, AdmissionApplication>();
    for (const a of admissions) map.set(a.studentName, a);
    return map;
  }, [admissions]);

  const filtered = useMemo(
    () =>
      students.filter(
        (s) =>
          s.name.toLowerCase().includes(search.toLowerCase()) ||
          s.rollNumber.toString().includes(search),
      ),
    [students, search],
  );

  function handleIssue(s: Student) {
    const today = new Date().toISOString().split("T")[0];
    issueCard.mutate({
      personId: s.id,
      personType: IDCardPersonType.student,
      cardNumber: `STU-${new Date().getFullYear()}-${String(s.rollNumber).padStart(3, "0")}`,
      issueDate: today,
      qrData: `ID:${s.id}|${s.name}|${s.schoolClass}|Roll:${s.rollNumber}`,
    });
  }

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    const frontHtml =
      document.getElementById("id-card-print-front")?.innerHTML ?? "";
    const backHtml =
      document.getElementById("id-card-print-back")?.innerHTML ?? "";
    printWindow.document.write(`
      <html><head><title>ID Card</title>
      <style>
        body { margin: 0; font-family: 'Noto Sans Bengali', Arial, sans-serif; }
        .print-container { display: flex; gap: 20px; padding: 20px; }
        @media print { body { margin: 0; } }
      </style>
      </head><body>
      <div class="print-container">${frontHtml}${backHtml}</div>
      <script>window.onload=()=>{window.print();window.close();}<\/script>
      </body></html>
    `);
    printWindow.document.close();
  };

  const isLoading = studentsLoading || cardsLoading;
  const selectedAdmission = selectedStudent
    ? admissionMap.get(selectedStudent.name)
    : undefined;

  return (
    <div className="space-y-6" data-ocid="id_card_students.page">
      <div>
        <h1 className="font-display font-bold text-2xl text-foreground">
          শিক্ষার্থী আইডি কার্ড
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Student ID Cards</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Student list */}
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="bg-muted/40 px-4 py-3 border-b border-border">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="শিক্ষার্থী খুঁজুন..."
                className="pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                data-ocid="id_card_students.search_input"
              />
            </div>
          </div>

          {isLoading ? (
            <div
              className="p-4 space-y-2"
              data-ocid="id_card_students.loading_state"
            >
              {Array.from({ length: 5 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
                <Skeleton key={i} className="h-14 w-full" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div
              className="p-8 text-center text-muted-foreground"
              data-ocid="id_card_students.empty_state"
            >
              কোনো শিক্ষার্থী পাওয়া যায়নি।
            </div>
          ) : (
            <div className="divide-y divide-border max-h-[400px] overflow-y-auto">
              {filtered.map((s, idx) => {
                const hasCard = cardMap.has(s.id.toString());
                const isSelected = selectedStudent?.id === s.id;
                return (
                  <button
                    key={s.id.toString()}
                    type="button"
                    className={`w-full flex items-center justify-between px-4 py-3 gap-3 cursor-pointer transition-colors text-left ${
                      isSelected
                        ? "bg-primary/10 border-l-4 border-l-primary"
                        : "hover:bg-muted/40"
                    }`}
                    onClick={() => {
                      setSelectedStudent(s);
                      setCardSide("front");
                    }}
                    data-ocid={`id_card_students.item.${idx + 1}`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center overflow-hidden flex-shrink-0">
                        {s.photoUrl ? (
                          <img
                            src={s.photoUrl}
                            alt={s.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <User className="w-4 h-4 text-muted-foreground" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-sm text-foreground truncate">
                          {s.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          রোল: {s.rollNumber.toString()} | {s.schoolClass}
                        </p>
                      </div>
                    </div>
                    <div className="flex-shrink-0">
                      {hasCard ? (
                        <span className="text-xs text-emerald-600 font-medium">
                          ✓ কার্ড আছে
                        </span>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleIssue(s);
                          }}
                          disabled={issueCard.isPending}
                          data-ocid={`id_card_students.issue_button.${idx + 1}`}
                        >
                          <CreditCard className="w-3.5 h-3.5 mr-1" /> ইস্যু করুন
                        </Button>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: ID Card preview */}
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="bg-muted/40 px-4 py-3 border-b border-border flex items-center justify-between">
            <h2 className="font-semibold text-sm text-foreground">
              আইডি কার্ড প্রিভিউ
            </h2>
            {selectedStudent && (
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant={cardSide === "front" ? "default" : "outline"}
                  onClick={() => setCardSide("front")}
                  data-ocid="id_card_students.front_tab"
                >
                  সামনে
                </Button>
                <Button
                  size="sm"
                  variant={cardSide === "back" ? "default" : "outline"}
                  onClick={() => setCardSide("back")}
                  data-ocid="id_card_students.back_tab"
                >
                  পেছনে
                </Button>
              </div>
            )}
          </div>

          {selectedStudent ? (
            <div className="p-6 flex flex-col items-center gap-4">
              {/* Visible preview — toggled by CSS */}
              <div
                className="overflow-hidden"
                style={{
                  transform: "scale(0.95)",
                  transformOrigin: "top center",
                }}
              >
                <div
                  style={{ display: cardSide === "front" ? "block" : "none" }}
                >
                  <StudentIDCardFront
                    student={selectedStudent}
                    admission={selectedAdmission}
                  />
                </div>
                <div
                  style={{ display: cardSide === "back" ? "block" : "none" }}
                >
                  <StudentIDCardBack student={selectedStudent} />
                </div>
              </div>

              {/* Hidden print containers — always in DOM */}
              <div style={{ display: "none" }} aria-hidden="true">
                <div id="id-card-print-front">
                  <StudentIDCardFront
                    student={selectedStudent}
                    admission={selectedAdmission}
                  />
                </div>
                <div id="id-card-print-back">
                  <StudentIDCardBack student={selectedStudent} />
                </div>
              </div>
              <Button
                onClick={handlePrint}
                className="w-full"
                data-ocid="id_card_students.confirm_button"
              >
                <Printer className="w-4 h-4 mr-2" /> প্রিন্ট করুন
              </Button>
            </div>
          ) : (
            <div
              className="p-12 text-center text-muted-foreground"
              data-ocid="id_card_students.empty_state"
            >
              <CreditCard className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="text-sm">বাম দিক থেকে একজন শিক্ষার্থী নির্বাচন করুন</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
