import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import AdmissionLib "../lib/admission";
import SchoolLib "../lib/school";
import Types "../types/admission";
import SchoolTypes "../types/school";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  admissionState : AdmissionLib.State,
  schoolState : SchoolLib.State,
) {
  // ── Admission (public submit, admin read) ─────────────────
  // Any visitor can submit an application; auto-creates student record
  public shared ({ caller }) func submitAdmissionApplication(
    input : Types.AdmissionApplicationInput,
  ) : async Types.AdmissionApplication {
    ignore caller;
    // Auto-create the student record immediately
    let studentInput : SchoolTypes.StudentInput = {
      name = input.studentName;
      schoolClass = input.schoolClass;
      rollNumber = 0;  // default; admin can update later
      dateOfBirth = input.dateOfBirth;
      photoUrl = null;
    };
    let student = SchoolLib.addStudent(schoolState, studentInput);
    AdmissionLib.submitApplication(admissionState, input, student.id);
  };

  public query func listAdmissionApplications() : async [Types.AdmissionApplication] {
    AdmissionLib.listApplications(admissionState);
  };

  public query func getAdmissionApplication(
    id : Types.AdmissionApplicationId,
  ) : async ?Types.AdmissionApplication {
    AdmissionLib.getApplication(admissionState, id);
  };

  // ── ID Cards ──────────────────────────────────────────────
  public query func listIDCards(personType : ?Types.IDCardPersonType) : async [Types.IDCard] {
    AdmissionLib.listIDCards(admissionState, personType);
  };

  public query func getIDCard(
    personId : Common.Id,
    personType : Types.IDCardPersonType,
  ) : async ?Types.IDCard {
    AdmissionLib.getIDCard(admissionState, personId, personType);
  };

  public shared ({ caller }) func issueIDCard(input : Types.IDCardInput) : async Types.IDCard {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    AdmissionLib.issueIDCard(admissionState, input);
  };

  public shared ({ caller }) func deactivateIDCard(id : Types.IDCardId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    AdmissionLib.deactivateIDCard(admissionState, id);
  };
};
