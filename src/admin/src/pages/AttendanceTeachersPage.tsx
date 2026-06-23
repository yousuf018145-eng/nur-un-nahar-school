import { useState } from "react";
import { useTeacherAttendance, useBulkMarkAttendance } from "@/hooks/useAttendance";
import { useTeachers } from "@/hooks/useSchool";
import { Save, CheckCircle, XCircle } from "lucide-react";

function today() { return new Date().toISOString().split("T")[0]; }

export default function AttendanceTeachersPage() {
  const [date, setDate] = useState(today());
  const { data: teachers = [], isLoading: loadingTeachers } = useTeachers();
  const { data: records = [], isLoading: loadingAttendance } = useTeacherAttendance(date);
  const bulkMark = useBulkMarkAttendance();

  const attendanceMap = new Map<string, boolean>();
  for (const r of records) attendanceMap.set(r.personId.toString(), r.present);

  const [localPresent, setLocalPresent] = useState<Map<string, boolean>>(new Map());

  const getPresent = (id: bigint) => {
    const key = id.toString();
    if (localPresent.has(key)) return localPresent.get(key)!;
    return attendanceMap.get(key) ?? false;
  };

  const toggle = (id: bigint) => {
    const key = id.toString();
    setLocalPresent((prev) => new Map(prev).set(key, !getPresent(id)));
  };

  const handleSave = () => {
    const recs = teachers.map((t) => ({ personId: t.id, present: getPresent(t.id) }));
    bulkMark.mutate({ date, personType: { teacher: null }, records: recs }, {
      onSuccess: () => setLocalPresent(new Map()),
    });
  };

  const presentCount = teachers.filter((t) => getPresent(t.id)).length;

  return (
    <div data-ocid="attendance.teachers.page">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Teacher Attendance</h2>
          <p className="text-sm text-muted-foreground mt-1">Mark daily attendance for teachers</p>
        </div>
        <div className="flex items-center gap-3">
          <input type="date" className="px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={date} onChange={(e) => { setDate(e.target.value); setLocalPresent(new Map()); }} data-ocid="attendance.teachers.date_input" />
          <button type="button" onClick={handleSave} disabled={bulkMark.isPending || teachers.length === 0} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors" data-ocid="attendance.teachers.save_button">
            <Save size={16} />{bulkMark.isPending ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
      <div className="mb-4 flex items-center gap-4">
        <span className="text-sm text-muted-foreground">{presentCount} / {teachers.length} present</span>
        <button type="button" onClick={() => { const m = new Map<string, boolean>(); teachers.forEach((t) => m.set(t.id.toString(), true)); setLocalPresent(m); }} className="text-xs px-3 py-1.5 rounded-md bg-primary/10 text-primary hover:bg-primary/20 transition-colors" data-ocid="attendance.teachers.mark_all_button">Mark All Present</button>
      </div>
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {(loadingTeachers || loadingAttendance) ? (
          <div className="p-8 text-center" data-ocid="attendance.teachers.loading_state"><div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" /></div>
        ) : teachers.length === 0 ? (
          <div className="p-8 text-center" data-ocid="attendance.teachers.empty_state"><p className="text-sm text-muted-foreground">No teachers found. Add teachers first.</p></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted/40 border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Name</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Designation</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Subject</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider">Present</th>
                </tr>
              </thead>
              <tbody>
                {teachers.map((t, i) => (
                  <tr key={t.id.toString()} className="border-b border-border hover:bg-muted/40 transition-colors" data-ocid={`attendance.teachers.item.${i + 1}`}>
                    <td className="px-4 py-3 text-sm font-medium text-foreground">{t.name}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{t.designation}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{t.subject || "—"}</td>
                    <td className="px-4 py-3 text-center">
                      <button type="button" onClick={() => toggle(t.id)} className={`inline-flex items-center justify-center w-8 h-8 rounded-full transition-colors ${getPresent(t.id) ? "bg-primary/10 text-primary hover:bg-primary/20" : "bg-muted text-muted-foreground hover:bg-muted/80"}`} data-ocid={`attendance.teachers.toggle.${i + 1}`}>
                        {getPresent(t.id) ? <CheckCircle size={18} /> : <XCircle size={18} />}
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
