import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import ExamLib "../lib/exam";
import Types "../types/exam";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  examState : ExamLib.State,
) {
  // ── Exams ─────────────────────────────────────────────────
  public query func listExams(schoolClass : ?Text, year : ?Nat) : async [Types.Exam] {
    ExamLib.listExams(examState, schoolClass, year);
  };

  public query func getExam(id : Types.ExamId) : async ?Types.Exam {
    ExamLib.getExam(examState, id);
  };

  public shared ({ caller }) func addExam(input : Types.ExamInput) : async Types.Exam {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    ExamLib.addExam(examState, input);
  };

  public shared ({ caller }) func updateExam(id : Types.ExamId, input : Types.ExamInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    ExamLib.updateExam(examState, id, input);
  };

  public shared ({ caller }) func deleteExam(id : Types.ExamId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    ExamLib.deleteExam(examState, id);
  };

  // ── Results ───────────────────────────────────────────────
  public query func listExamResults(examId : ?Types.ExamId, studentId : ?Common.Id) : async [Types.ExamResult] {
    ExamLib.listResults(examState, examId, studentId);
  };

  public shared ({ caller }) func addExamResult(input : Types.ExamResultInput) : async Types.ExamResult {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    ExamLib.addResult(examState, input);
  };

  public shared ({ caller }) func deleteExamResult(id : Types.ExamResultId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    ExamLib.deleteResult(examState, id);
  };

  // ── Admit Cards ───────────────────────────────────────────
  public query func getAdmitCard(examId : Types.ExamId, studentId : Common.Id) : async ?Types.AdmitCard {
    ExamLib.getAdmitCard(examState, examId, studentId);
  };

  public query func listAdmitCards(examId : Types.ExamId) : async [Types.AdmitCard] {
    ExamLib.listAdmitCards(examState, examId);
  };

  public shared ({ caller }) func addAdmitCard(input : Types.AdmitCardInput) : async Types.AdmitCard {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    ExamLib.addAdmitCard(examState, input);
  };

  // ── Seat Plans ────────────────────────────────────────────
  public query func getSeatPlan(examId : Types.ExamId, roomNumber : Text) : async ?Types.SeatPlan {
    ExamLib.getSeatPlan(examState, examId, roomNumber);
  };

  public query func listSeatPlans(examId : Types.ExamId) : async [Types.SeatPlan] {
    ExamLib.listSeatPlans(examState, examId);
  };

  public shared ({ caller }) func setSeatPlan(input : Types.SeatPlanInput) : async Types.SeatPlan {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    ExamLib.setSeatPlan(examState, input);
  };
};
