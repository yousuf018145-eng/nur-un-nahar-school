import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/school";
import Int "mo:core/Int";

module {
  public type State = {
    students : List.List<Types.Student>;
    teachers : List.List<Types.Teacher>;
    notices  : List.List<Types.Notice>;
    counter  : { var nextId : Nat };
  };

  public func nextId(state : State) : Nat {
    let id = state.counter.nextId;
    state.counter.nextId += 1;
    id;
  };

  // ── Student ──────────────────────────────────────────────
  public func addStudent(state : State, input : Types.StudentInput) : Types.Student {
    let student : Types.Student = {
      id = nextId(state);
      name = input.name;
      schoolClass = input.schoolClass;
      rollNumber = input.rollNumber;
      dateOfBirth = input.dateOfBirth;
      photoUrl = input.photoUrl;
      createdAt = Time.now();
    };
    state.students.add(student);
    student;
  };

  public func updateStudent(state : State, id : Types.StudentId, input : Types.StudentInput) : Bool {
    var found = false;
    state.students.mapInPlace(func(s) {
      if (s.id == id) {
        found := true;
        { s with name = input.name; schoolClass = input.schoolClass; rollNumber = input.rollNumber; dateOfBirth = input.dateOfBirth; photoUrl = input.photoUrl };
      } else { s };
    });
    found;
  };

  // Update only the photo URL for a student (called after object-storage upload)
  public func updateStudentPhoto(state : State, id : Types.StudentId, photoUrl : ?Text) : Bool {
    var found = false;
    state.students.mapInPlace(func(s) {
      if (s.id == id) {
        found := true;
        { s with photoUrl };
      } else { s };
    });
    found;
  };

  public func deleteStudent(state : State, id : Types.StudentId) : Bool {
    let before = state.students.size();
    let filtered = state.students.filter(func(s) { s.id != id });
    state.students.clear();
    state.students.append(filtered);
    state.students.size() < before;
  };

  public func listStudents(state : State, schoolClass : ?Text) : [Types.Student] {
    switch schoolClass {
      case (?c) { state.students.filter(func(s) { s.schoolClass == c }).toArray() };
      case null { state.students.toArray() };
    };
  };

  public func getStudent(state : State, id : Types.StudentId) : ?Types.Student {
    state.students.find(func(s) { s.id == id });
  };

  // ── Teacher ──────────────────────────────────────────────
  public func addTeacher(state : State, input : Types.TeacherInput) : Types.Teacher {
    let teacher : Types.Teacher = {
      id = nextId(state);
      name = input.name;
      subject = input.subject;
      designation = input.designation;
      contact = input.contact;
      createdAt = Time.now();
    };
    state.teachers.add(teacher);
    teacher;
  };

  public func updateTeacher(state : State, id : Types.TeacherId, input : Types.TeacherInput) : Bool {
    var found = false;
    state.teachers.mapInPlace(func(t) {
      if (t.id == id) {
        found := true;
        { t with name = input.name; subject = input.subject; designation = input.designation; contact = input.contact };
      } else { t };
    });
    found;
  };

  public func deleteTeacher(state : State, id : Types.TeacherId) : Bool {
    let before = state.teachers.size();
    let filtered = state.teachers.filter(func(t) { t.id != id });
    state.teachers.clear();
    state.teachers.append(filtered);
    state.teachers.size() < before;
  };

  public func listTeachers(state : State) : [Types.Teacher] {
    state.teachers.toArray();
  };

  // ── Notice ───────────────────────────────────────────────
  public func addNotice(state : State, input : Types.NoticeInput) : Types.Notice {
    let notice : Types.Notice = {
      id = nextId(state);
      title = input.title;
      content = input.content;
      date = input.date;
      createdAt = Time.now();
    };
    state.notices.add(notice);
    notice;
  };

  public func updateNotice(state : State, id : Types.NoticeId, input : Types.NoticeInput) : Bool {
    var found = false;
    state.notices.mapInPlace(func(n) {
      if (n.id == id) {
        found := true;
        { n with title = input.title; content = input.content; date = input.date };
      } else { n };
    });
    found;
  };

  public func deleteNotice(state : State, id : Types.NoticeId) : Bool {
    let before = state.notices.size();
    let filtered = state.notices.filter(func(n) { n.id != id });
    state.notices.clear();
    state.notices.append(filtered);
    state.notices.size() < before;
  };

  public func listNotices(state : State) : [Types.Notice] {
    // Sort newest first by createdAt (descending)
    let arr = state.notices.toArray();
    arr.sort(func(a, b) { Int.compare(b.createdAt, a.createdAt) });
  };
};
