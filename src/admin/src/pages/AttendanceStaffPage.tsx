import { useState } from "react";
import { useStaffAttendance, useBulkMarkAttendance } from "@/hooks/useAttendance";
import { useStaffMembers } from "@/hooks/useContent";
import { Save, CheckCircle, XCircle } from "lucide-react";

function today() { return new Date().toISOString().split("T")[0]; }

export default function AttendanceStaffPage() {
  const [date, setDate] = useState(today());
  const { data: staff = [], isLoading: loadingStaff } = useStaffMembers();
  const { data: records = [], isLoading: loadingAttendance } = useStaffAttendance(date);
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
    setLocalPresent((prev) => new Map(prev).set(id.toString(), !getPresent(id)));
  };

  const handleSave = () => {
    const recs = staff.map((s) => ({ personId: s.id, present: getPresent(s.id) }));
    bulkMark.mutate({ date, personType: { staff: null }, records: recs }, {
      onSuccess: () => setLocalPresent(new Map()),
    });
  };

  const presentCount = staff.filter((s) => getPresent(s.id)).length;

  return (
    <div data-ocid="attendance.staff.page">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Staff Attendance</h2>
          <p className="text-sm text-muted-foreground mt-1">Mark daily attendance for staff</p>
        </div>
        <div className="flex items-center gap-3">
          <input type="date" className="px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={date} onChange={(e) => { setDate(e.target.value); setLocalPresent(new Map()); }} data-ocid="attendance.staff.date_input" />
          <button type="button" onClick={handleSave} disabled={bulkMark.isPending || staff.length === 0} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors" data-ocid="attendance.staff.save_button">
            <Save size={16} />{bulkMark.isPending ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
      <div className="mb-4">
        <span className="text-sm text-muted-foreground">{presentCount} / {staff.length} present</span>
      </div>
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {(loadingStaff || loadingAttendance) ? (
          <div className="p-8 text-center" data-ocid="attendance.staff.loading_state"><div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" /></div>
        ) : staff.length === 0 ? (
          <div className="p-8 text-center" data-ocid="attendance.staff.empty_state"><p className="text-sm text-muted-foreground">No staff members found. Add staff first.</p></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted/40 border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Name</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Title</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Role</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider">Present</th>
                </tr>
              </thead>
              <tbody>
                {staff.map((s, i) => (
                  <tr key={s.id.toString()} className="border-b border-border hover:bg-muted/40 transition-colors" data-ocid={`attendance.staff.item.${i + 1}`}>
                    <td className="px-4 py-3 text-sm font-medium text-foreground">{s.name}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{s.title}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{s.role || "—"}</td>
                    <td className="px-4 py-3 text-center">
                      <button type="button" onClick={() => toggle(s.id)} className={`inline-flex items-center justify-center w-8 h-8 rounded-full transition-colors ${getPresent(s.id) ? "bg-primary/10 text-primary hover:bg-primary/20" : "bg-muted text-muted-foreground hover:bg-muted/80"}`} data-ocid={`attendance.staff.toggle.${i + 1}`}>
                        {getPresent(s.id) ? <CheckCircle size={18} /> : <XCircle size={18} />}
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
