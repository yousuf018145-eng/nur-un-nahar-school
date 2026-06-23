import Common "common";

module {
  // ── Fee Payments ──────────────────────────────────────────
  public type FeePaymentId = Common.Id;
  public type FeePayment = {
    id : FeePaymentId;
    studentId : Common.Id;
    amount : Nat;
    date : Text;         // YYYYMMDD
    description : Text;
    receiptNo : Text;
    createdAt : Common.Timestamp;
  };
  public type FeePaymentInput = {
    studentId : Common.Id;
    amount : Nat;
    date : Text;
    description : Text;
    receiptNo : Text;
  };

  // ── Salaries ──────────────────────────────────────────────
  public type SalaryId = Common.Id;
  public type SalaryPersonType = { #teacher; #staff };
  public type Salary = {
    id : SalaryId;
    personId : Common.Id;
    personType : SalaryPersonType;
    amount : Nat;
    month : Nat;   // 1-12
    year : Nat;
    paidDate : Text;  // YYYYMMDD
    createdAt : Common.Timestamp;
  };
  public type SalaryInput = {
    personId : Common.Id;
    personType : SalaryPersonType;
    amount : Nat;
    month : Nat;
    year : Nat;
    paidDate : Text;
  };

  // ── Donations ─────────────────────────────────────────────
  public type DonationId = Common.Id;
  public type Donation = {
    id : DonationId;
    donorName : Text;
    amount : Nat;
    date : Text;         // YYYYMMDD
    description : Text;
    createdAt : Common.Timestamp;
  };
  public type DonationInput = {
    donorName : Text;
    amount : Nat;
    date : Text;
    description : Text;
  };

  // ── Daily Income ──────────────────────────────────────────
  public type DailyIncomeId = Common.Id;
  public type DailyIncome = {
    id : DailyIncomeId;
    amount : Nat;
    date : Text;         // YYYYMMDD
    category : Text;
    description : Text;
    createdAt : Common.Timestamp;
  };
  public type DailyIncomeInput = {
    amount : Nat;
    date : Text;
    category : Text;
    description : Text;
  };

  // ── Daily Expense ─────────────────────────────────────────
  public type DailyExpenseId = Common.Id;
  public type DailyExpense = {
    id : DailyExpenseId;
    amount : Nat;
    date : Text;         // YYYYMMDD
    category : Text;
    description : Text;
    createdAt : Common.Timestamp;
  };
  public type DailyExpenseInput = {
    amount : Nat;
    date : Text;
    category : Text;
    description : Text;
  };

  // ── Annual Summary ────────────────────────────────────────
  public type AnnualSummary = {
    year : Nat;
    totalIncome : Nat;
    totalExpense : Nat;
    totalFees : Nat;
    totalSalaries : Nat;
    totalDonations : Nat;
  };
};
