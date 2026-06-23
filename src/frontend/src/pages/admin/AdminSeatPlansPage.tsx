import type { SeatAssignment } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useExams, useSeatPlans, useSetSeatPlan } from "@/hooks/useExams";
import { useStudents } from "@/hooks/useSchool";
import { Plus, Save, Trash2 } from "lucide-react";
import { useState } from "react";

export default function AdminSeatPlansPage() {
  const { data: exams = [], isLoading: examsLoading } = useExams();
  const [selectedExamId, setSelectedExamId] = useState<bigint | null>(null);
  const [roomInput, setRoomInput] = useState("");
  const [activeRoom, setActiveRoom] = useState("");

  const { data: seatPlans = [], isLoading: plansLoading } = useSeatPlans(
    selectedExamId ?? BigInt(0),
  );
  const { data: students = [] } = useStudents();
  const setSeatPlan = useSetSeatPlan();

  const [seats, setSeats] = useState<SeatAssignment[]>([]);
  const [newStudentId, setNewStudentId] = useState("");
  const [newSeatNo, setNewSeatNo] = useState("");

  function loadRoom() {
    if (!roomInput.trim()) return;
    const room = roomInput.trim();
    setActiveRoom(room);
    const existing = seatPlans.find((p) => p.roomNumber === room);
    setSeats(existing?.seatAssignments ? [...existing.seatAssignments] : []);
  }

  function addSeat() {
    if (!newStudentId || !newSeatNo.trim()) return;
    const sid = BigInt(newStudentId);
    if (seats.some((s) => s.studentId === sid)) {
      alert("এই শিক্ষার্থী ইতিমধ্যে তালিকায় আছেন।");
      return;
    }
    setSeats((prev) => [...prev, { studentId: sid, seatNo: newSeatNo.trim() }]);
    setNewStudentId("");
    setNewSeatNo("");
  }

  function removeSeat(studentId: bigint) {
    setSeats((prev) => prev.filter((s) => s.studentId !== studentId));
  }

  async function handleSave() {
    if (!selectedExamId || !activeRoom) return;
    await setSeatPlan.mutateAsync({
      examId: selectedExamId,
      roomNumber: activeRoom,
      seatAssignments: seats,
    });
    alert("সিট প্ল্যান সংরক্ষিত হয়েছে।");
  }

  function getStudentName(id: bigint) {
    return students.find((s) => s.id === id)?.name ?? id.toString();
  }

  function selectRoom(plan: {
    roomNumber: string;
    seatAssignments: SeatAssignment[];
  }) {
    setRoomInput(plan.roomNumber);
    setActiveRoom(plan.roomNumber);
    setSeats([...plan.seatAssignments]);
  }

  return (
    <div className="space-y-5" data-ocid="seatplan.page">
      <div>
        <h1 className="font-display font-bold text-2xl text-foreground">
          আসন বিন্যাস
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Seat Plan Management
        </p>
      </div>

      {/* Selectors */}
      <div className="bg-card border border-border rounded-lg p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
        <div className="space-y-1.5">
          <Label htmlFor="sp-exam">পরীক্ষা বেছে নিন</Label>
          {examsLoading ? (
            <Skeleton className="h-9 w-full" />
          ) : (
            <select
              id="sp-exam"
              value={selectedExamId?.toString() ?? ""}
              onChange={(e) => {
                setSelectedExamId(
                  e.target.value ? BigInt(e.target.value) : null,
                );
                setActiveRoom("");
                setSeats([]);
                setRoomInput("");
              }}
              data-ocid="seatplan.select"
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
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
        <div className="space-y-1.5">
          <Label htmlFor="sp-room">কক্ষ নং</Label>
          <Input
            id="sp-room"
            value={roomInput}
            onChange={(e) => setRoomInput(e.target.value)}
            placeholder="যেমন: ১০১"
            data-ocid="seatplan.input"
          />
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={loadRoom}
          disabled={!selectedExamId || !roomInput.trim()}
          data-ocid="seatplan.secondary_button"
        >
          কক্ষ লোড করুন
        </Button>
      </div>

      {/* Seat editor */}
      {selectedExamId && activeRoom && (
        <div className="space-y-4">
          <div className="bg-card border border-border rounded-lg p-4">
            <h3 className="font-semibold text-sm text-foreground mb-3">
              নতুন আসন যোগ করুন — কক্ষ: {activeRoom}
            </h3>
            <div className="flex flex-wrap gap-3 items-end">
              <div className="space-y-1.5 flex-1 min-w-[180px]">
                <Label htmlFor="sp-student">শিক্ষার্থী</Label>
                <select
                  id="sp-student"
                  value={newStudentId}
                  onChange={(e) => setNewStudentId(e.target.value)}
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
                <Label htmlFor="sp-seatno">আসন নং</Label>
                <Input
                  id="sp-seatno"
                  value={newSeatNo}
                  onChange={(e) => setNewSeatNo(e.target.value)}
                  placeholder="যেমন: A-01"
                  className="w-32"
                />
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={addSeat}
                disabled={!newStudentId || !newSeatNo.trim()}
                data-ocid="seatplan.add_button"
              >
                <Plus className="w-4 h-4 mr-1" /> যোগ করুন
              </Button>
            </div>
          </div>

          {/* Seat table */}
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            {plansLoading ? (
              <div className="p-6 space-y-3" data-ocid="seatplan.loading_state">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-10 w-full" />
                ))}
              </div>
            ) : seats.length === 0 ? (
              <div
                className="p-10 text-center"
                data-ocid="seatplan.empty_state"
              >
                <p className="text-3xl mb-3">🪑</p>
                <p className="text-muted-foreground text-sm">
                  এই কক্ষে কোনো আসন নির্ধারণ করা হয়নি।
                </p>
              </div>
            ) : (
              <table className="w-full text-sm">
                <thead className="bg-muted/40 border-b border-border">
                  <tr>
                    <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                      #
                    </th>
                    <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                      শিক্ষার্থী
                    </th>
                    <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                      আসন নং
                    </th>
                    <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                      কার্যক্রম
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {seats.map((seat, idx) => (
                    <tr
                      key={seat.studentId.toString()}
                      className="hover:bg-muted/20 transition-smooth"
                      data-ocid={`seatplan.item.${idx + 1}`}
                    >
                      <td className="px-4 py-3 text-muted-foreground tabular-nums">
                        {idx + 1}
                      </td>
                      <td className="px-4 py-3 font-medium">
                        {getStudentName(seat.studentId)}
                      </td>
                      <td className="px-4 py-3">{seat.seatNo}</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => removeSeat(seat.studentId)}
                          data-ocid={`seatplan.delete_button.${idx + 1}`}
                          className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                          aria-label="সরান"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Save */}
          <div className="flex justify-end">
            <Button
              type="button"
              onClick={handleSave}
              disabled={setSeatPlan.isPending}
              data-ocid="seatplan.save_button"
            >
              <Save className="w-4 h-4 mr-1.5" />
              {setSeatPlan.isPending
                ? "সংরক্ষণ হচ্ছে..."
                : `সকল আসন সংরক্ষণ (${seats.length})`}
            </Button>
          </div>
        </div>
      )}

      {/* Room overview */}
      {selectedExamId && seatPlans.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-4">
          <h3 className="font-semibold text-sm text-foreground mb-3">
            সকল কক্ষের আসন তালিকা
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {seatPlans.map((plan) => (
              <button
                type="button"
                key={plan.id.toString()}
                onClick={() => selectRoom(plan)}
                data-ocid="seatplan.card"
                className={`border rounded-md p-3 text-center text-sm transition-smooth ${
                  plan.roomNumber === activeRoom
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border hover:border-primary/50 text-foreground"
                }`}
              >
                <p className="font-bold text-base">কক্ষ {plan.roomNumber}</p>
                <p className="text-xs text-muted-foreground">
                  {plan.seatAssignments.length} আসন
                </p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
