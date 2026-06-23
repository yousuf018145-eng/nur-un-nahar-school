import { useState } from "react";
import { useExams, useSeatPlans, useSetSeatPlan } from "@/hooks/useExams";
import { useStudents } from "@/hooks/useSchool";
import type { SeatPlanInput, SeatAssignment } from "../../../../src/frontend/src/backend";
import { Save } from "lucide-react";

export default function SeatPlansPage() {
  const { data: exams = [] } = useExams();
  const { data: students = [] } = useStudents();
  const [selectedExam, setSelectedExam] = useState("");
  const [roomNumber, setRoomNumber] = useState("");
  const examId = selectedExam ? BigInt(selectedExam) : BigInt(0);
  const { data: seatPlans = [], isLoading } = useSeatPlans(examId);
  const setSeatPlan = useSetSeatPlan();

  const [assignments, setAssignments] = useState<Record<string, string>>({});

  const handleAssign = (studentId: string, seatNo: string) => {
    setAssignments((prev) => ({ ...prev, [studentId]: seatNo }));
  };

  const handleSave = () => {
    const recs: SeatAssignment[] = Object.entries(assignments)
      .filter(([, seat]) => seat.trim())
      .map(([sid, seat]) => ({ studentId: BigInt(sid), seatNo: seat }));
    const input: SeatPlanInput = { examId, roomNumber, seatAssignments: recs };
    setSeatPlan.mutate(input, { onSuccess: () => setAssignments({}) });
  };

  const existingPlan = seatPlans[0];
  const existingMap = new Map((existingPlan?.seatAssignments ?? []).map((a) => [a.studentId.toString(), a.seatNo]));

  return (
    <div data-ocid="seatplans.page">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Seat Plans</h2>
          <p className="text-sm text-muted-foreground mt-1">Assign seats to students for exams</p>
        </div>
        <button type="button" onClick={handleSave} disabled={setSeatPlan.isPending || !selectedExam} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors" data-ocid="seatplans.save_button">
          <Save size={16} />{setSeatPlan.isPending ? "Saving..." : "Save Seat Plan"}
        </button>
      </div>
      <div className="flex flex-wrap gap-3 mb-4">
        <select className="px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={selectedExam} onChange={(e) => setSelectedExam(e.target.value)} data-ocid="seatplans.filter.tab">
          <option value="">Select Exam</option>
          {exams.map((e) => <option key={e.id.toString()} value={e.id.toString()}>{e.name} — {e.schoolClass}</option>)}
        </select>
        <input className="px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Room number (e.g. Room A)" value={roomNumber} onChange={(e) => setRoomNumber(e.target.value)} data-ocid="seatplans.room_input" />
      </div>
      {!selectedExam ? (
        <div className="p-12 text-center bg-card border border-border rounded-xl" data-ocid="seatplans.empty_state">
          <p className="text-sm text-muted-foreground">Select an exam to assign seats.</p>
        </div>
      ) : isLoading ? (
        <div className="p-8 text-center bg-card border border-border rounded-xl" data-ocid="seatplans.loading_state"><div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" /></div>
      ) : (
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted/40 border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Roll</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Student</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Class</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Seat Number</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s, i) => (
                  <tr key={s.id.toString()} className="border-b border-border hover:bg-muted/40 transition-colors" data-ocid={`seatplans.item.${i + 1}`}>
                    <td className="px-4 py-3 text-sm font-mono text-foreground">{s.rollNumber.toString()}</td>
                    <td className="px-4 py-3 text-sm font-medium text-foreground">{s.name}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{s.schoolClass}</td>
                    <td className="px-4 py-3">
                      <input
                        className="w-32 px-3 py-1.5 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder={existingMap.get(s.id.toString()) ?? "Seat #"}
                        value={assignments[s.id.toString()] ?? ""}
                        onChange={(e) => handleAssign(s.id.toString(), e.target.value)}
                        data-ocid={`seatplans.input.${i + 1}`}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
