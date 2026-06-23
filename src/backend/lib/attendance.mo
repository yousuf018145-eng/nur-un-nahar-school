import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/attendance";
import Common "../types/common";

module {
  public type State = {
    records : List.List<Types.AttendanceRecord>;
    counter : { var nextId : Nat };
  };

  func nextId(state : State) : Nat {
    let id = state.counter.nextId;
    state.counter.nextId += 1;
    id;
  };

  public func markAttendance(state : State, input : Types.AttendanceInput) : Types.AttendanceRecord {
    let record : Types.AttendanceRecord = {
      id = nextId(state);
      personId = input.personId;
      personType = input.personType;
      date = input.date;
      present = input.present;
      createdAt = Time.now();
    };
    state.records.add(record);
    record;
  };

  public func bulkMarkAttendance(state : State, input : Types.BulkAttendanceInput) : [Types.AttendanceRecord] {
    let results = List.empty<Types.AttendanceRecord>();
    for (item in input.records.vals()) {
      let record : Types.AttendanceRecord = {
        id = nextId(state);
        personId = item.personId;
        personType = input.personType;
        date = input.date;
        present = item.present;
        createdAt = Time.now();
      };
      state.records.add(record);
      results.add(record);
    };
    results.toArray();
  };

  public func getAttendanceByDate(state : State, date : Text, personType : ?Types.PersonType) : [Types.AttendanceRecord] {
    switch personType {
      case (?pt) {
        state.records.filter(func(r) { r.date == date and r.personType == pt }).toArray();
      };
      case null {
        state.records.filter(func(r) { r.date == date }).toArray();
      };
    };
  };

  public func getAttendanceHistory(
    state : State,
    personId : Common.Id,
    personType : Types.PersonType,
    fromDate : ?Text,
    toDate : ?Text,
  ) : [Types.AttendanceRecord] {
    state.records.filter(func(r) {
      if (r.personId != personId or r.personType != personType) { return false };
      switch (fromDate) {
        case (?fd) { if (r.date < fd) { return false } };
        case null {};
      };
      switch (toDate) {
        case (?td) { if (r.date > td) { return false } };
        case null {};
      };
      true;
    }).toArray();
  };

  public func updateAttendance(state : State, id : Types.AttendanceId, present : Bool) : Bool {
    var found = false;
    state.records.mapInPlace(func(r) {
      if (r.id == id) {
        found := true;
        { r with present };
      } else { r };
    });
    found;
  };
};
