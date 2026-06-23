import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/accounts";
import Text "mo:core/Text";
import Nat "mo:core/Nat";

module {
  public type State = {
    feePayments  : List.List<Types.FeePayment>;
    salaries     : List.List<Types.Salary>;
    donations    : List.List<Types.Donation>;
    dailyIncomes : List.List<Types.DailyIncome>;
    dailyExpenses: List.List<Types.DailyExpense>;
    counter      : { var nextId : Nat };
  };

  func nextId(state : State) : Nat {
    let id = state.counter.nextId;
    state.counter.nextId += 1;
    id;
  };

  // Extract 4-digit year prefix from YYYYMMDD date string (e.g. "20241231" -> 2024)
  func yearOfDate(date : Text) : Nat {
    let yearText = date.chars().take(4).toArray();
    let s = Text.fromIter(yearText.values());
    switch (Nat.fromText(s)) {
      case (?n) { n };
      case null { 0 };
    };
  };

  // ── Fee Payments ──────────────────────────────────────────
  public func addFeePayment(state : State, input : Types.FeePaymentInput) : Types.FeePayment {
    let fp : Types.FeePayment = {
      id = nextId(state);
      studentId = input.studentId;
      amount = input.amount;
      date = input.date;
      description = input.description;
      receiptNo = input.receiptNo;
      createdAt = Time.now();
    };
    state.feePayments.add(fp);
    fp;
  };

  public func listFeePayments(state : State, studentId : ?Nat) : [Types.FeePayment] {
    switch studentId {
      case (?sid) { state.feePayments.filter(func(fp) { fp.studentId == sid }).toArray() };
      case null   { state.feePayments.toArray() };
    };
  };

  public func deleteFeePayment(state : State, id : Types.FeePaymentId) : Bool {
    let before = state.feePayments.size();
    let filtered = state.feePayments.filter(func(fp) { fp.id != id });
    state.feePayments.clear();
    state.feePayments.append(filtered);
    state.feePayments.size() < before;
  };

  // ── Salaries ──────────────────────────────────────────────
  public func addSalary(state : State, input : Types.SalaryInput) : Types.Salary {
    let s : Types.Salary = {
      id = nextId(state);
      personId = input.personId;
      personType = input.personType;
      amount = input.amount;
      month = input.month;
      year = input.year;
      paidDate = input.paidDate;
      createdAt = Time.now();
    };
    state.salaries.add(s);
    s;
  };

  public func listSalaries(state : State, personId : ?Nat, year : ?Nat) : [Types.Salary] {
    state.salaries.filter(func(s) {
      let matchPerson = switch personId { case (?pid) { s.personId == pid }; case null { true } };
      let matchYear   = switch year     { case (?y)   { s.year == y       }; case null { true } };
      matchPerson and matchYear;
    }).toArray();
  };

  public func deleteSalary(state : State, id : Types.SalaryId) : Bool {
    let before = state.salaries.size();
    let filtered = state.salaries.filter(func(s) { s.id != id });
    state.salaries.clear();
    state.salaries.append(filtered);
    state.salaries.size() < before;
  };

  // ── Donations ─────────────────────────────────────────────
  public func addDonation(state : State, input : Types.DonationInput) : Types.Donation {
    let d : Types.Donation = {
      id = nextId(state);
      donorName = input.donorName;
      amount = input.amount;
      date = input.date;
      description = input.description;
      createdAt = Time.now();
    };
    state.donations.add(d);
    d;
  };

  public func listDonations(state : State, year : ?Nat) : [Types.Donation] {
    switch year {
      case (?y) { state.donations.filter(func(d) { yearOfDate(d.date) == y }).toArray() };
      case null { state.donations.toArray() };
    };
  };

  public func deleteDonation(state : State, id : Types.DonationId) : Bool {
    let before = state.donations.size();
    let filtered = state.donations.filter(func(d) { d.id != id });
    state.donations.clear();
    state.donations.append(filtered);
    state.donations.size() < before;
  };

  // ── Daily Income ──────────────────────────────────────────
  public func addDailyIncome(state : State, input : Types.DailyIncomeInput) : Types.DailyIncome {
    let di : Types.DailyIncome = {
      id = nextId(state);
      amount = input.amount;
      date = input.date;
      category = input.category;
      description = input.description;
      createdAt = Time.now();
    };
    state.dailyIncomes.add(di);
    di;
  };

  public func listDailyIncomes(state : State, fromDate : ?Text, toDate : ?Text) : [Types.DailyIncome] {
    state.dailyIncomes.filter(func(di) {
      let afterFrom = switch fromDate { case (?fd) { di.date >= fd }; case null { true } };
      let beforeTo  = switch toDate   { case (?td) { di.date <= td }; case null { true } };
      afterFrom and beforeTo;
    }).toArray();
  };

  public func deleteDailyIncome(state : State, id : Types.DailyIncomeId) : Bool {
    let before = state.dailyIncomes.size();
    let filtered = state.dailyIncomes.filter(func(di) { di.id != id });
    state.dailyIncomes.clear();
    state.dailyIncomes.append(filtered);
    state.dailyIncomes.size() < before;
  };

  // ── Daily Expense ─────────────────────────────────────────
  public func addDailyExpense(state : State, input : Types.DailyExpenseInput) : Types.DailyExpense {
    let de : Types.DailyExpense = {
      id = nextId(state);
      amount = input.amount;
      date = input.date;
      category = input.category;
      description = input.description;
      createdAt = Time.now();
    };
    state.dailyExpenses.add(de);
    de;
  };

  public func listDailyExpenses(state : State, fromDate : ?Text, toDate : ?Text) : [Types.DailyExpense] {
    state.dailyExpenses.filter(func(de) {
      let afterFrom = switch fromDate { case (?fd) { de.date >= fd }; case null { true } };
      let beforeTo  = switch toDate   { case (?td) { de.date <= td }; case null { true } };
      afterFrom and beforeTo;
    }).toArray();
  };

  public func deleteDailyExpense(state : State, id : Types.DailyExpenseId) : Bool {
    let before = state.dailyExpenses.size();
    let filtered = state.dailyExpenses.filter(func(de) { de.id != id });
    state.dailyExpenses.clear();
    state.dailyExpenses.append(filtered);
    state.dailyExpenses.size() < before;
  };

  // ── Annual Summary ────────────────────────────────────────
  public func getAnnualSummary(state : State, year : Nat) : Types.AnnualSummary {
    var totalIncome    : Nat = 0;
    var totalExpense   : Nat = 0;
    var totalFees      : Nat = 0;
    var totalSalaries  : Nat = 0;
    var totalDonations : Nat = 0;

    for (di in state.dailyIncomes.values()) {
      if (yearOfDate(di.date) == year) { totalIncome += di.amount };
    };
    for (de in state.dailyExpenses.values()) {
      if (yearOfDate(de.date) == year) { totalExpense += de.amount };
    };
    for (fp in state.feePayments.values()) {
      if (yearOfDate(fp.date) == year) { totalFees += fp.amount };
    };
    for (s in state.salaries.values()) {
      if (s.year == year) { totalSalaries += s.amount };
    };
    for (d in state.donations.values()) {
      if (yearOfDate(d.date) == year) { totalDonations += d.amount };
    };

    { year; totalIncome; totalExpense; totalFees; totalSalaries; totalDonations };
  };
};
