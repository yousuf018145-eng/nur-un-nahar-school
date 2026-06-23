import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import AccountsLib "../lib/accounts";
import Types "../types/accounts";

mixin (
  accessControlState : AccessControl.AccessControlState,
  accountsState : AccountsLib.State,
) {
  // ── Fee Payments ──────────────────────────────────────────
  public query func listFeePayments(studentId : ?Nat) : async [Types.FeePayment] {
    AccountsLib.listFeePayments(accountsState, studentId);
  };

  public shared ({ caller }) func addFeePayment(input : Types.FeePaymentInput) : async Types.FeePayment {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    AccountsLib.addFeePayment(accountsState, input);
  };

  public shared ({ caller }) func deleteFeePayment(id : Types.FeePaymentId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    AccountsLib.deleteFeePayment(accountsState, id);
  };

  // ── Salaries ──────────────────────────────────────────────
  public query func listSalaries(personId : ?Nat, year : ?Nat) : async [Types.Salary] {
    AccountsLib.listSalaries(accountsState, personId, year);
  };

  public shared ({ caller }) func addSalary(input : Types.SalaryInput) : async Types.Salary {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    AccountsLib.addSalary(accountsState, input);
  };

  public shared ({ caller }) func deleteSalary(id : Types.SalaryId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    AccountsLib.deleteSalary(accountsState, id);
  };

  // ── Donations ─────────────────────────────────────────────
  public query func listDonations(year : ?Nat) : async [Types.Donation] {
    AccountsLib.listDonations(accountsState, year);
  };

  public shared ({ caller }) func addDonation(input : Types.DonationInput) : async Types.Donation {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    AccountsLib.addDonation(accountsState, input);
  };

  public shared ({ caller }) func deleteDonation(id : Types.DonationId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    AccountsLib.deleteDonation(accountsState, id);
  };

  // ── Daily Income ──────────────────────────────────────────
  public query func listDailyIncomes(fromDate : ?Text, toDate : ?Text) : async [Types.DailyIncome] {
    AccountsLib.listDailyIncomes(accountsState, fromDate, toDate);
  };

  public shared ({ caller }) func addDailyIncome(input : Types.DailyIncomeInput) : async Types.DailyIncome {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    AccountsLib.addDailyIncome(accountsState, input);
  };

  public shared ({ caller }) func deleteDailyIncome(id : Types.DailyIncomeId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    AccountsLib.deleteDailyIncome(accountsState, id);
  };

  // ── Daily Expense ─────────────────────────────────────────
  public query func listDailyExpenses(fromDate : ?Text, toDate : ?Text) : async [Types.DailyExpense] {
    AccountsLib.listDailyExpenses(accountsState, fromDate, toDate);
  };

  public shared ({ caller }) func addDailyExpense(input : Types.DailyExpenseInput) : async Types.DailyExpense {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    AccountsLib.addDailyExpense(accountsState, input);
  };

  public shared ({ caller }) func deleteDailyExpense(id : Types.DailyExpenseId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admins only");
    };
    AccountsLib.deleteDailyExpense(accountsState, id);
  };

  // ── Annual Summary ────────────────────────────────────────
  public query func getAnnualSummary(year : Nat) : async Types.AnnualSummary {
    AccountsLib.getAnnualSummary(accountsState, year);
  };
};
