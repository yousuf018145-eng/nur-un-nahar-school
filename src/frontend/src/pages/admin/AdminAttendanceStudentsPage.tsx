import type { BulkAttendanceInput, Student } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useBulkMarkAttendance,
  usePersonAttendanceHistory,
  useStudentAttendance,
} from "@/hooks/useAttendance";
import { useStudents } from "@/hooks/useSchool";
import { CheckSquare, Save, Search, Square } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

function todayDate(): string {
  return new Date().toISOString().split("T")[0];
}

function formatDisplayDate(yyyymmdd: string): string {
  if (yyyymmdd.length !== 8) return yyyymmdd;
  return `${yyyymmdd.slice(0, 4)}-${yyyymmdd.slice(4, 6)}-${yyyymmdd.slice(6, 8)}`;
}

function StudentHistoryRow({
  student,
  personType,
}: { student: Student; personType: { student: null } }) {
  const { data: history = [], isLoading } = usePersonAttendanceHistory(
    student.id,
    personType,
  );
  if (isLoading)
    return (
      <tr>
        <td colSpan={4} className="px-4 py-2">
          <Skeleton className="h-4 w-full" />
        </td>
      </tr>
    );
  if (history.length === 0) return null;
  return (
    <>
      {history.map((rec) => (
        <tr
          key={rec.id.toString()}
          className="border-b border-border hover:bg-muted/30 transition-colors"
        >
          <td className="px-4 py-2 text-sm">{student.name}</td>
          <td className="px-4 py-2 text-sm text-muted-foreground">
            {student.rollNumber.toString()}
          </td>
          <td className="px-4 py-2 text-sm">{formatDisplayDate(rec.date)}</td>
          <td className="px-4 py-2">
            <Badge
              variant={rec.present ? "default" : "destructive"}
              className="text-xs"
            >
              {rec.present ? "উপস্থিত" : "অনুপস্থিত"}
            </Badge>
          </td>
        </tr>
      ))}
    </>
  );
}

export default function AdminAttendanceStudentsPage() {
  const [date, setDate] = useState(todayDate());
  const [search, setSearch] = useState("");
  const [attendance, setAttendance] = useState<Record<string, boolean>>({});
  const personType: { student: null } = { student: null };

  const { data: students = [], isLoading: studentsLoading } = useStudents();
  const { data: existing = [], isLoading: attendanceLoading } =
    useStudentAttendance(date);
  const bulkMark = useBulkMarkAttendance();

  useEffect(() => {
    const map: Record<string, boolean> = {};
    for (const rec of existing) {
      map[rec.personId.toString()] = rec.present;
    }
    setAttendance(map);
  }, [existing]);

  const filtered = useMemo(
    () =>
      students.filter(
        (s) =>
          s.name.toLowerCase().includes(search.toLowerCase()) ||
          s.rollNumber.toString().includes(search),
      ),
    [students, search],
  );

  function toggle(id: string) {
    setAttendance((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function handleSave() {
    const input: BulkAttendanceInput = {
      date: date.replace(/-/g, ""),
      personType,
      records: students.map((s) => ({
        personId: s.id,
        present: attendance[s.id.toString()] ?? false,
      })),
    };
    bulkMark.mutate(input);
  }

  const isLoading = studentsLoading || attendanceLoading;

  return (
    <div className="space-y-6" data-ocid="attendance_students.page">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            শিক্ষার্থীদের হাজিরা
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Student Attendance
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div>
            <label
              htmlFor="date-input-students"
              className="text-xs text-muted-foreground block mb-1"
            >
              তারিখ
            </label>
            <Input
              id="date-input-students"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-40"
              data-ocid="attendance_students.date_input"
            />
          </div>
          <Button
            onClick={handleSave}
            disabled={bulkMark.isPending}
            className="mt-5"
            data-ocid="attendance_students.save_button"
          >
            <Save className="w-4 h-4 mr-2" />
            {bulkMark.isPending ? "সংরক্ষণ হচ্ছে..." : "হাজিরা সংরক্ষণ"}
          </Button>
        </div>
      </div>

      {bulkMark.isSuccess && (
        <div
          className="bg-primary/10 border border-primary/30 rounded-lg px-4 py-2 text-sm text-primary"
          data-ocid="attendance_students.success_state"
        >
          ✓ হাজিরা সফলভাবে সংরক্ষিত হয়েছে।
        </div>
      )}

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="শিক্ষার্থী খুঁজুন..."
          className="pl-9"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          data-ocid="attendance_students.search_input"
        />
      </div>

      {/* Checklist */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="bg-muted/40 px-4 py-3 border-b border-border">
          <h2 className="font-semibold text-sm text-foreground">
            হাজিরা তালিকা — {date}
          </h2>
        </div>
        {isLoading ? (
          <div
            className="p-4 space-y-2"
            data-ocid="attendance_students.loading_state"
          >
            {Array.from({ length: 5 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholder
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="p-8 text-center text-muted-foreground"
            data-ocid="attendance_students.empty_state"
          >
            কোনো শিক্ষার্থী পাওয়া যায়নি।
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {filtered.map((s, idx) => {
              const key = s.id.toString();
              const present = attendance[key] ?? false;
              return (
                <li
                  key={key}
                  className="flex items-center justify-between px-4 py-3 hover:bg-muted/20 transition-colors cursor-pointer"
                  onClick={() => toggle(key)}
                  onKeyDown={(e) => e.key === "Enter" && toggle(key)}
                  data-ocid={`attendance_students.item.${idx + 1}`}
                >
                  <div className="flex items-center gap-3">
                    {present ? (
                      <CheckSquare className="w-5 h-5 text-primary" />
                    ) : (
                      <Square className="w-5 h-5 text-muted-foreground" />
                    )}
                    <div>
                      <p className="font-medium text-sm text-foreground">
                        {s.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        রোল: {s.rollNumber.toString()} | শ্রেণি: {s.schoolClass}
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant={present ? "default" : "secondary"}
                    className="text-xs"
                  >
                    {present ? "উপস্থিত" : "অনুপস্থিত"}
                  </Badge>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* History Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="bg-muted/40 px-4 py-3 border-b border-border">
          <h2 className="font-semibold text-sm text-foreground">
            তারিখ অনুযায়ী ইতিহাস
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/20">
              <tr>
                <th className="px-4 py-2 text-left font-medium text-muted-foreground">
                  শিক্ষার্থী
                </th>
                <th className="px-4 py-2 text-left font-medium text-muted-foreground">
                  রোল
                </th>
                <th className="px-4 py-2 text-left font-medium text-muted-foreground">
                  তারিখ
                </th>
                <th className="px-4 py-2 text-left font-medium text-muted-foreground">
                  উপস্থিতি
                </th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <StudentHistoryRow
                  key={s.id.toString()}
                  student={s}
                  personType={personType}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
