import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import SchoolLib "../lib/school";
import Types "../types/school";

mixin (
  accessControlState : AccessControl.AccessControlState,
  schoolState : SchoolLib.State,
) {
  // ── Students (public read) ────────────────────────────────
  public query func listStudents(schoolClass : ?Text) : async [Types.Student] {
    SchoolLib.listStudents(schoolState, schoolClass);
  };

  public query func getStudent(id : Types.StudentId) : async ?Types.Student {
    SchoolLib.getStudent(schoolState, id);
  };

  // ── Students (admin write) ────────────────────────────────
  public shared ({ caller }) func addStudent(input : Types.StudentInput) : async Types.Student {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    SchoolLib.addStudent(schoolState, input);
  };

  public shared ({ caller }) func updateStudent(id : Types.StudentId, input : Types.StudentInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    SchoolLib.updateStudent(schoolState, id, input);
  };

  public shared ({ caller }) func deleteStudent(id : Types.StudentId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    SchoolLib.deleteStudent(schoolState, id);
  };

  // Update student photo URL after successful object-storage upload
  public shared ({ caller }) func updateStudentPhoto(id : Types.StudentId, photoUrl : ?Text) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    SchoolLib.updateStudentPhoto(schoolState, id, photoUrl);
  };

  // ── Teachers (public read) ────────────────────────────────
  public query func listTeachers() : async [Types.Teacher] {
    SchoolLib.listTeachers(schoolState);
  };

  // ── Teachers (admin write) ────────────────────────────────
  public shared ({ caller }) func addTeacher(input : Types.TeacherInput) : async Types.Teacher {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    SchoolLib.addTeacher(schoolState, input);
  };

  public shared ({ caller }) func updateTeacher(id : Types.TeacherId, input : Types.TeacherInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    SchoolLib.updateTeacher(schoolState, id, input);
  };

  public shared ({ caller }) func deleteTeacher(id : Types.TeacherId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    SchoolLib.deleteTeacher(schoolState, id);
  };

  // ── Notices (public read) ─────────────────────────────────
  public query func listNotices() : async [Types.Notice] {
    SchoolLib.listNotices(schoolState);
  };

  // ── Notices (admin write) ─────────────────────────────────
  public shared ({ caller }) func addNotice(input : Types.NoticeInput) : async Types.Notice {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    SchoolLib.addNotice(schoolState, input);
  };

  public shared ({ caller }) func updateNotice(id : Types.NoticeId, input : Types.NoticeInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    SchoolLib.updateNotice(schoolState, id, input);
  };

  public shared ({ caller }) func deleteNotice(id : Types.NoticeId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    SchoolLib.deleteNotice(schoolState, id);
  };
  // ── Count endpoints (public read) ────────────────────────
  public query func getStudentCount() : async Nat {
    schoolState.students.size();
  };

  public query func getTeacherCount() : async Nat {
    schoolState.teachers.size();
  };

  public query func getNoticeCount() : async Nat {
    schoolState.notices.size();
  };
};
