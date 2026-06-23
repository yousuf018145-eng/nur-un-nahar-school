export type AttendanceStatus = "present" | "absent" | "late";

export interface AttendanceRecord {
  id: bigint;
  personId: bigint;
  personType: "student" | "teacher" | "staff";
  date: string; // ISO date string YYYY-MM-DD
  status: AttendanceStatus;
  note: string;
  createdAt: bigint;
}

export interface AttendanceInput {
  personId: bigint;
  personType: "student" | "teacher" | "staff";
  date: string;
  status: AttendanceStatus;
  note: string;
}

export interface DailyAttendanceSummary {
  date: string;
  total: number;
  present: number;
  absent: number;
  late: number;
}

export interface PersonAttendanceHistory {
  personId: bigint;
  records: AttendanceRecord[];
  totalPresent: number;
  totalAbsent: number;
  totalLate: number;
}
