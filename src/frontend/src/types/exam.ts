export type ExamType = "unit" | "midterm" | "final" | "special";

export interface Exam {
  id: bigint;
  name: string;
  examType: ExamType;
  class: string;
  startDate: string;
  endDate: string;
  createdAt: bigint;
}

export interface ExamInput {
  name: string;
  examType: ExamType;
  class: string;
  startDate: string;
  endDate: string;
}

export interface ExamResult {
  id: bigint;
  examId: bigint;
  studentId: bigint;
  studentName: string;
  rollNumber: bigint;
  class: string;
  marks: SubjectMark[];
  totalMarks: number;
  obtainedMarks: number;
  grade: string;
  position: number;
  createdAt: bigint;
}

export interface SubjectMark {
  subject: string;
  fullMarks: number;
  obtainedMarks: number;
}

export interface ExamResultInput {
  examId: bigint;
  studentId: bigint;
  studentName: string;
  rollNumber: bigint;
  class: string;
  marks: SubjectMark[];
  totalMarks: number;
  obtainedMarks: number;
  grade: string;
  position: number;
}

export interface AdmitCard {
  id: bigint;
  examId: bigint;
  studentId: bigint;
  studentName: string;
  rollNumber: bigint;
  class: string;
  examName: string;
  startDate: string;
  subjects: string[];
  createdAt: bigint;
}

export interface SeatPlan {
  id: bigint;
  examId: bigint;
  studentId: bigint;
  studentName: string;
  rollNumber: bigint;
  class: string;
  room: string;
  seatNumber: string;
  createdAt: bigint;
}
