import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import AttendanceLib "../lib/attendance";
import Types "../types/attendance";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  attendanceState : AttendanceLib.State,
) {
  // Read
  public query func getAttendanceByDate(date : Text, personType : ?Types.PersonType) : async [Types.AttendanceRecord] {
    AttendanceLib.getAttendanceByDate(attendanceState, date, personType);
  };

  public query func getAttendanceHistory(
    personId : Common.Id,
    personType : Types.PersonType,
    fromDate : ?Text,
    toDate : ?Text,
  ) : async [Types.AttendanceRecord] {
    AttendanceLib.getAttendanceHistory(attendanceState, personId, personType, fromDate, toDate);
  };

  // Write (admin only)
  public shared ({ caller }) func markAttendance(input : Types.AttendanceInput) : async Types.AttendanceRecord {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    AttendanceLib.markAttendance(attendanceState, input);
  };

  public shared ({ caller }) func bulkMarkAttendance(input : Types.BulkAttendanceInput) : async [Types.AttendanceRecord] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    AttendanceLib.bulkMarkAttendance(attendanceState, input);
  };

  public shared ({ caller }) func updateAttendance(id : Types.AttendanceId, present : Bool) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    AttendanceLib.updateAttendance(attendanceState, id, present);
  };
};
