import type { BulkAttendanceInput, Teacher } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useBulkMarkAttendance,
  usePersonAttendanceHistory,
  useTeacherAttendance,
} from "@/hooks/useAttendance";
import { useTeachers } from "@/hooks/useSchool";
import { CheckSquare, Save, Search, Square } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

function todayDate(): string {
  return new Date().toISOString().split("T")[0];
}

function formatDisplayDate(yyyymmdd: string): string {
  if (yyyymmdd.length !== 8) return yyyymmdd;
  return `${yyyymmdd.slice(0, 4)}-${yyyymmdd.slice(4, 6)}-${yyyymmdd.slice(6, 8)}`;
}

function TeacherHistoryRow({
  teacher,
  personType,
}: { teacher: Teacher; personType: { teacher: null } }) {
  const { data: history = [], isLoading } = usePersonAttendanceHistory(
    teacher.id,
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
          <td className="px-4 py-2 text-sm">{teacher.name}</td>
          <td className="px-4 py-2 text-sm text-muted-foreground">
            {teacher.designation}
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

export default function AdminAttendanceTeachersPage() {
  const [date, setDate] = useState(todayDate());
  const [search, setSearch] = useState("");
  const [attendance, setAttendance] = useState<Record<string, boolean>>({});
  const personType: { teacher: null } = { teacher: null };

  const { data: teachers = [], isLoading: teachersLoading } = useTeachers();
  const { data: existing = [], isLoading: attendanceLoading } =
    useTeacherAttendance(date);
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
      teachers.filter(
        (t) =>
          t.name.toLowerCase().includes(search.toLowerCase()) ||
          t.designation.toLowerCase().includes(search.toLowerCase()),
      ),
    [teachers, search],
  );

  function toggle(id: string) {
    setAttendance((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function handleSave() {
    const input: BulkAttendanceInput = {
      date: date.replace(/-/g, ""),
      personType,
      records: teachers.map((t) => ({
        personId: t.id,
        present: attendance[t.id.toString()] ?? false,
      })),
    };
    bulkMark.mutate(input);
  }

  const isLoading = teachersLoading || attendanceLoading;

  return (
    <div className="space-y-6" data-ocid="attendance_teachers.page">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            শিক্ষকদের হাজিরা
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Teacher Attendance
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div>
            <label
              htmlFor="date-input-teachers"
              className="text-xs text-muted-foreground block mb-1"
            >
              তারিখ
            </label>
            <Input
              id="date-input-teachers"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-40"
              data-ocid="attendance_teachers.date_input"
            />
          </div>
          <Button
            onClick={handleSave}
            disabled={bulkMark.isPending}
            className="mt-5"
            data-ocid="attendance_teachers.save_button"
          >
            <Save className="w-4 h-4 mr-2" />
            {bulkMark.isPending ? "সংরক্ষণ হচ্ছে..." : "হাজিরা সংরক্ষণ"}
          </Button>
        </div>
      </div>

      {bulkMark.isSuccess && (
        <div
          className="bg-primary/10 border border-primary/30 rounded-lg px-4 py-2 text-sm text-primary"
          data-ocid="attendance_teachers.success_state"
        >
          ✓ হাজিরা সফলভাবে সংরক্ষিত হয়েছে।
        </div>
      )}

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="শিক্ষক খুঁজুন..."
          className="pl-9"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          data-ocid="attendance_teachers.search_input"
        />
      </div>

      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="bg-muted/40 px-4 py-3 border-b border-border">
          <h2 className="font-semibold text-sm text-foreground">
            হাজিরা তালিকা — {date}
          </h2>
        </div>
        {isLoading ? (
          <div
            className="p-4 space-y-2"
            data-ocid="attendance_teachers.loading_state"
          >
            {Array.from({ length: 5 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholder
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="p-8 text-center text-muted-foreground"
            data-ocid="attendance_teachers.empty_state"
          >
            কোনো শিক্ষক পাওয়া যায়নি।
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {filtered.map((t, idx) => {
              const key = t.id.toString();
              const present = attendance[key] ?? false;
              return (
                <li
                  key={key}
                  className="flex items-center justify-between px-4 py-3 hover:bg-muted/20 transition-colors cursor-pointer"
                  onClick={() => toggle(key)}
                  onKeyDown={(e) => e.key === "Enter" && toggle(key)}
                  data-ocid={`attendance_teachers.item.${idx + 1}`}
                >
                  <div className="flex items-center gap-3">
                    {present ? (
                      <CheckSquare className="w-5 h-5 text-primary" />
                    ) : (
                      <Square className="w-5 h-5 text-muted-foreground" />
                    )}
                    <div>
                      <p className="font-medium text-sm text-foreground">
                        {t.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {t.designation} | {t.subject}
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
                  শিক্ষক
                </th>
                <th className="px-4 py-2 text-left font-medium text-muted-foreground">
                  পদবি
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
              {teachers.map((t) => (
                <TeacherHistoryRow
                  key={t.id.toString()}
                  teacher={t}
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
