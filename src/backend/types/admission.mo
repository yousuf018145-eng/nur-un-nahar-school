import Common "common";

module {
  public type AdmissionApplicationId = Common.Id;

  public type AdmissionApplication = {
    id : AdmissionApplicationId;
    studentName : Text;
    fatherName : Text;
    motherName : Text;
    dateOfBirth : Text;   // ISO date string
    address : Text;
    schoolClass : Text;
    phone : Text;
    submittedAt : Common.Timestamp;
    // studentId is set after auto-creation
    studentId : ?Common.Id;
  };

  public type AdmissionApplicationInput = {
    studentName : Text;
    fatherName : Text;
    motherName : Text;
    dateOfBirth : Text;
    address : Text;
    schoolClass : Text;
    phone : Text;
  };

  // ── ID Card ───────────────────────────────────────────────
  public type IDCardPersonType = { #student; #teacher; #staff };

  public type IDCardId = Common.Id;
  public type IDCard = {
    id : IDCardId;
    personId : Common.Id;
    personType : IDCardPersonType;
    cardNumber : Text;
    issueDate : Text;     // YYYYMMDD
    isActive : Bool;
    // QR code data as text; frontend generates the visual QR
    qrData : Text;
    createdAt : Common.Timestamp;
  };
  public type IDCardInput = {
    personId : Common.Id;
    personType : IDCardPersonType;
    cardNumber : Text;
    issueDate : Text;
    qrData : Text;
  };
};
