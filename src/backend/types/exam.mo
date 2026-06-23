import Common "common";

module {
  // ── Exam ──────────────────────────────────────────────────
  public type ExamId = Common.Id;
  public type Exam = {
    id : ExamId;
    name : Text;
    schoolClass : Text;
    year : Nat;
    startDate : Text;   // YYYYMMDD
    endDate : Text;     // YYYYMMDD
    createdAt : Common.Timestamp;
  };
  public type ExamInput = {
    name : Text;
    schoolClass : Text;
    year : Nat;
    startDate : Text;
    endDate : Text;
  };

  // ── Exam Result ───────────────────────────────────────────
  public type ExamResultId = Common.Id;
  public type ExamResult = {
    id : ExamResultId;
    examId : ExamId;
    studentId : Common.Id;
    subject : Text;
    marks : Nat;
    totalMarks : Nat;
    grade : Text;
    createdAt : Common.Timestamp;
  };
  public type ExamResultInput = {
    examId : ExamId;
    studentId : Common.Id;
    subject : Text;
    marks : Nat;
    totalMarks : Nat;
    grade : Text;
  };

  // ── Admit Card ────────────────────────────────────────────
  public type AdmitCardId = Common.Id;
  public type AdmitCard = {
    id : AdmitCardId;
    examId : ExamId;
    studentId : Common.Id;
    seatNumber : Text;
    roomNumber : Text;
    examDate : Text;    // YYYYMMDD
    createdAt : Common.Timestamp;
  };
  public type AdmitCardInput = {
    examId : ExamId;
    studentId : Common.Id;
    seatNumber : Text;
    roomNumber : Text;
    examDate : Text;
  };

  // ── Seat Plan ─────────────────────────────────────────────
  public type SeatAssignment = {
    studentId : Common.Id;
    seatNo : Text;
  };
  public type SeatPlanId = Common.Id;
  public type SeatPlan = {
    id : SeatPlanId;
    examId : ExamId;
    roomNumber : Text;
    seatAssignments : [SeatAssignment];
    createdAt : Common.Timestamp;
  };
  public type SeatPlanInput = {
    examId : ExamId;
    roomNumber : Text;
    seatAssignments : [SeatAssignment];
  };
};
