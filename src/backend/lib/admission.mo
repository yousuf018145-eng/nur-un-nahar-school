import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/admission";
import Common "../types/common";

module {
  public type State = {
    applications : List.List<Types.AdmissionApplication>;
    idCards      : List.List<Types.IDCard>;
    counter      : { var nextId : Nat };
  };

  func nextId(state : State) : Nat {
    let id = state.counter.nextId;
    state.counter.nextId += 1;
    id;
  };

  // ── Admission Applications ────────────────────────────────
  // Submits form and auto-creates a student record (studentId supplied by caller)
  public func submitApplication(
    state : State,
    input : Types.AdmissionApplicationInput,
    newStudentId : Common.Id,
  ) : Types.AdmissionApplication {
    let app : Types.AdmissionApplication = {
      id = nextId(state);
      studentName = input.studentName;
      fatherName = input.fatherName;
      motherName = input.motherName;
      dateOfBirth = input.dateOfBirth;
      address = input.address;
      schoolClass = input.schoolClass;
      phone = input.phone;
      submittedAt = Time.now();
      studentId = ?newStudentId;
    };
    state.applications.add(app);
    app;
  };

  public func listApplications(state : State) : [Types.AdmissionApplication] {
    state.applications.toArray();
  };

  public func getApplication(state : State, id : Types.AdmissionApplicationId) : ?Types.AdmissionApplication {
    state.applications.find(func(a) { a.id == id });
  };

  // ── ID Cards ──────────────────────────────────────────────
  public func issueIDCard(state : State, input : Types.IDCardInput) : Types.IDCard {
    let card : Types.IDCard = {
      id = nextId(state);
      personId = input.personId;
      personType = input.personType;
      cardNumber = input.cardNumber;
      issueDate = input.issueDate;
      isActive = true;
      qrData = input.qrData;
      createdAt = Time.now();
    };
    state.idCards.add(card);
    card;
  };

  public func getIDCard(state : State, personId : Common.Id, personType : Types.IDCardPersonType) : ?Types.IDCard {
    state.idCards.find(func(c) { c.personId == personId and c.personType == personType and c.isActive });
  };

  public func listIDCards(state : State, personType : ?Types.IDCardPersonType) : [Types.IDCard] {
    switch personType {
      case (?pt) { state.idCards.filter(func(c) { c.personType == pt }).toArray() };
      case null  { state.idCards.toArray() };
    };
  };

  public func deactivateIDCard(state : State, id : Types.IDCardId) : Bool {
    var found = false;
    state.idCards.mapInPlace(func(c) {
      if (c.id == id and c.isActive) {
        found := true;
        { c with isActive = false };
      } else { c };
    });
    found;
  };
};
