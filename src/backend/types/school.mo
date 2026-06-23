import Common "common";

module {
  // Student types
  public type StudentId = Common.Id;
  public type Student = {
    id : StudentId;
    name : Text;          // Bengali name
    schoolClass : Text;   // শ্রেণী
    rollNumber : Nat;
    dateOfBirth : Text;   // ISO date string
    photoUrl : ?Text;     // optional uploaded photo URL
    createdAt : Common.Timestamp;
  };

  // Teacher types
  public type TeacherId = Common.Id;
  public type Teacher = {
    id : TeacherId;
    name : Text;          // Bengali name
    subject : Text;       // বিষয়
    designation : Text;   // পদবী
    contact : Text;
    createdAt : Common.Timestamp;
  };

  // Notice types
  public type NoticeId = Common.Id;
  public type Notice = {
    id : NoticeId;
    title : Text;         // Bengali title
    content : Text;       // Bengali content
    date : Text;          // ISO date string
    createdAt : Common.Timestamp;
  };

  // Input types (no id / createdAt — supplied by backend)
  public type StudentInput = {
    name : Text;
    schoolClass : Text;
    rollNumber : Nat;
    dateOfBirth : Text;
    photoUrl : ?Text;     // optional photo URL from object-storage
  };

  public type TeacherInput = {
    name : Text;
    subject : Text;
    designation : Text;
    contact : Text;
  };

  public type NoticeInput = {
    title : Text;
    content : Text;
    date : Text;
  };
};
