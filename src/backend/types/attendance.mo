import Common "common";

module {
  public type AttendanceId = Common.Id;

  public type PersonType = {
    #student;
    #teacher;
    #staff;
  };

  // date: YYYYMMDD as Text, e.g. "20260518"
  public type AttendanceRecord = {
    id : AttendanceId;
    personId : Common.Id;
    personType : PersonType;
    date : Text;        // YYYYMMDD
    present : Bool;
    createdAt : Common.Timestamp;
  };

  public type AttendanceInput = {
    personId : Common.Id;
    personType : PersonType;
    date : Text;
    present : Bool;
  };

  // Batch input for a single date
  public type BulkAttendanceInput = {
    date : Text;
    personType : PersonType;
    records : [{ personId : Common.Id; present : Bool }];
  };
};
