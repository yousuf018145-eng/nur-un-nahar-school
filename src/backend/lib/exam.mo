import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/exam";
import Common "../types/common";

module {
  public type State = {
    exams       : List.List<Types.Exam>;
    results     : List.List<Types.ExamResult>;
    admitCards  : List.List<Types.AdmitCard>;
    seatPlans   : List.List<Types.SeatPlan>;
    counter     : { var nextId : Nat };
  };

  func nextId(state : State) : Nat {
    let id = state.counter.nextId;
    state.counter.nextId += 1;
    id;
  };

  // ── Exams ─────────────────────────────────────────────────
  public func addExam(state : State, input : Types.ExamInput) : Types.Exam {
    let exam : Types.Exam = {
      id = nextId(state);
      name = input.name;
      schoolClass = input.schoolClass;
      year = input.year;
      startDate = input.startDate;
      endDate = input.endDate;
      createdAt = Time.now();
    };
    state.exams.add(exam);
    exam;
  };

  public func listExams(state : State, schoolClass : ?Text, year : ?Nat) : [Types.Exam] {
    state.exams.filter(func(e) {
      let matchClass = switch schoolClass { case (?c) { e.schoolClass == c }; case null { true } };
      let matchYear  = switch year        { case (?y) { e.year == y        }; case null { true } };
      matchClass and matchYear;
    }).toArray();
  };

  public func getExam(state : State, id : Types.ExamId) : ?Types.Exam {
    state.exams.find(func(e) { e.id == id });
  };

  public func updateExam(state : State, id : Types.ExamId, input : Types.ExamInput) : Bool {
    var found = false;
    state.exams.mapInPlace(func(e) {
      if (e.id == id) {
        found := true;
        { e with name = input.name; schoolClass = input.schoolClass; year = input.year; startDate = input.startDate; endDate = input.endDate };
      } else { e };
    });
    found;
  };

  public func deleteExam(state : State, id : Types.ExamId) : Bool {
    let before = state.exams.size();
    let filtered = state.exams.filter(func(e) { e.id != id });
    state.exams.clear();
    state.exams.append(filtered);
    state.exams.size() < before;
  };

  // ── Exam Results ──────────────────────────────────────────
  public func addResult(state : State, input : Types.ExamResultInput) : Types.ExamResult {
    let r : Types.ExamResult = {
      id = nextId(state);
      examId = input.examId;
      studentId = input.studentId;
      subject = input.subject;
      marks = input.marks;
      totalMarks = input.totalMarks;
      grade = input.grade;
      createdAt = Time.now();
    };
    state.results.add(r);
    r;
  };

  public func listResults(state : State, examId : ?Types.ExamId, studentId : ?Common.Id) : [Types.ExamResult] {
    state.results.filter(func(r) {
      let matchExam    = switch examId    { case (?eid) { r.examId == eid    }; case null { true } };
      let matchStudent = switch studentId { case (?sid) { r.studentId == sid }; case null { true } };
      matchExam and matchStudent;
    }).toArray();
  };

  public func deleteResult(state : State, id : Types.ExamResultId) : Bool {
    let before = state.results.size();
    let filtered = state.results.filter(func(r) { r.id != id });
    state.results.clear();
    state.results.append(filtered);
    state.results.size() < before;
  };

  // ── Admit Cards ───────────────────────────────────────────
  public func addAdmitCard(state : State, input : Types.AdmitCardInput) : Types.AdmitCard {
    let ac : Types.AdmitCard = {
      id = nextId(state);
      examId = input.examId;
      studentId = input.studentId;
      seatNumber = input.seatNumber;
      roomNumber = input.roomNumber;
      examDate = input.examDate;
      createdAt = Time.now();
    };
    state.admitCards.add(ac);
    ac;
  };

  public func getAdmitCard(state : State, examId : Types.ExamId, studentId : Common.Id) : ?Types.AdmitCard {
    state.admitCards.find(func(ac) { ac.examId == examId and ac.studentId == studentId });
  };

  public func listAdmitCards(state : State, examId : Types.ExamId) : [Types.AdmitCard] {
    state.admitCards.filter(func(ac) { ac.examId == examId }).toArray();
  };

  // ── Seat Plans ────────────────────────────────────────────
  // Upsert: replace existing seat plan for same examId+roomNumber, or add new
  public func setSeatPlan(state : State, input : Types.SeatPlanInput) : Types.SeatPlan {
    let existing = state.seatPlans.find(func(sp) {
      sp.examId == input.examId and sp.roomNumber == input.roomNumber;
    });
    switch existing {
      case (?sp) {
        let updated = { sp with seatAssignments = input.seatAssignments };
        state.seatPlans.mapInPlace(func(p) {
          if (p.id == sp.id) { updated } else { p };
        });
        updated;
      };
      case null {
        let sp : Types.SeatPlan = {
          id = nextId(state);
          examId = input.examId;
          roomNumber = input.roomNumber;
          seatAssignments = input.seatAssignments;
          createdAt = Time.now();
        };
        state.seatPlans.add(sp);
        sp;
      };
    };
  };

  public func getSeatPlan(state : State, examId : Types.ExamId, roomNumber : Text) : ?Types.SeatPlan {
    state.seatPlans.find(func(sp) { sp.examId == examId and sp.roomNumber == roomNumber });
  };

  public func listSeatPlans(state : State, examId : Types.ExamId) : [Types.SeatPlan] {
    state.seatPlans.filter(func(sp) { sp.examId == examId }).toArray();
  };
};
