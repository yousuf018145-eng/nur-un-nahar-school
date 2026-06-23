export type TransactionType = "income" | "expense";

export type FeeStatus = "paid" | "pending" | "partial";

export interface FeePayment {
  id: bigint;
  studentId: bigint;
  studentName: string;
  amount: number;
  month: string; // YYYY-MM
  status: FeeStatus;
  paidAt: string;
  createdAt: bigint;
}

export interface FeePaymentInput {
  studentId: bigint;
  studentName: string;
  amount: number;
  month: string;
  status: FeeStatus;
  paidAt: string;
}

export interface SalaryRecord {
  id: bigint;
  personId: bigint;
  personName: string;
  personType: "teacher" | "staff";
  amount: number;
  month: string; // YYYY-MM
  paidAt: string;
  createdAt: bigint;
}

export interface SalaryInput {
  personId: bigint;
  personName: string;
  personType: "teacher" | "staff";
  amount: number;
  month: string;
  paidAt: string;
}

export interface Donation {
  id: bigint;
  donorName: string;
  amount: number;
  purpose: string;
  date: string;
  createdAt: bigint;
}

export interface DonationInput {
  donorName: string;
  amount: number;
  purpose: string;
  date: string;
}

export interface DailyTransaction {
  id: bigint;
  type: TransactionType;
  amount: number;
  description: string;
  category: string;
  date: string;
  createdAt: bigint;
}

export interface DailyTransactionInput {
  type: TransactionType;
  amount: number;
  description: string;
  category: string;
  date: string;
}

export interface AnnualReport {
  year: number;
  totalIncome: number;
  totalExpense: number;
  netBalance: number;
  feeCollected: number;
  salaryPaid: number;
  donationsReceived: number;
  monthlyBreakdown: MonthlyBreakdown[];
}

export interface MonthlyBreakdown {
  month: string;
  income: number;
  expense: number;
  balance: number;
}
