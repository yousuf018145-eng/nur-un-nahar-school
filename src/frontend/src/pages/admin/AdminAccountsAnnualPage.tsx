import { Skeleton } from "@/components/ui/skeleton";
import { useAnnualSummary } from "@/hooks/useAccounts";
import {
  Banknote,
  CreditCard,
  FileBarChart2,
  Gift,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";

function formatBDT(amount: bigint) {
  return `৳ ${Number(amount).toLocaleString("bn-BD")}`;
}

interface SummaryCardProps {
  label: string;
  labelEn: string;
  amount: bigint;
  icon: React.ElementType;
  variant: "income" | "expense" | "neutral";
  isLoading: boolean;
}

function SummaryCard({
  label,
  labelEn,
  amount,
  icon: Icon,
  variant,
  isLoading,
}: SummaryCardProps) {
  const colorMap = {
    income:
      "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800",
    expense: "text-destructive bg-destructive/5 border-destructive/20",
    neutral: "text-primary bg-primary/5 border-primary/20",
  };
  const iconColor = {
    income: "text-emerald-600",
    expense: "text-destructive",
    neutral: "text-primary",
  };
  return (
    <div className={`rounded-xl border p-5 space-y-3 ${colorMap[variant]}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium opacity-70">{labelEn}</p>
          <p className="font-semibold text-sm mt-0.5">{label}</p>
        </div>
        <div className="p-2 rounded-lg bg-white/50 dark:bg-black/20">
          <Icon className={`w-5 h-5 ${iconColor[variant]}`} />
        </div>
      </div>
      {isLoading ? (
        <Skeleton className="h-8 w-32" />
      ) : (
        <p className="font-bold text-2xl tracking-tight">{formatBDT(amount)}</p>
      )}
    </div>
  );
}

export default function AdminAccountsAnnualPage() {
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState(currentYear);
  const { data: summary, isLoading } = useAnnualSummary(year);

  const balance = summary
    ? summary.totalIncome - summary.totalExpense
    : BigInt(0);
  const isProfit = balance >= BigInt(0);

  const years = Array.from({ length: 10 }, (_, i) => currentYear - i);

  return (
    <div className="space-y-6" data-ocid="accounts.annual.page">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <FileBarChart2 className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl text-foreground">
              বার্ষিক আয়-ব্যয় সারসংক্ষেপ
            </h1>
            <p className="text-sm text-muted-foreground">
              Annual Financial Summary
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <label
            htmlFor="annual-year"
            className="text-sm font-medium text-foreground"
          >
            বছর:
          </label>
          <select
            id="annual-year"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="h-9 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            data-ocid="accounts.annual.year.select"
          >
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Summary cards */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        data-ocid="accounts.annual.summary.section"
      >
        <SummaryCard
          label="মোট আয়"
          labelEn="Total Income"
          amount={summary?.totalIncome ?? BigInt(0)}
          icon={TrendingUp}
          variant="income"
          isLoading={isLoading}
        />
        <SummaryCard
          label="মোট ব্যয়"
          labelEn="Total Expenses"
          amount={summary?.totalExpense ?? BigInt(0)}
          icon={TrendingDown}
          variant="expense"
          isLoading={isLoading}
        />
        <SummaryCard
          label="ফি আয়"
          labelEn="Total Fees"
          amount={summary?.totalFees ?? BigInt(0)}
          icon={Banknote}
          variant="neutral"
          isLoading={isLoading}
        />
        <SummaryCard
          label="বেতন ব্যয়"
          labelEn="Total Salaries"
          amount={summary?.totalSalaries ?? BigInt(0)}
          icon={CreditCard}
          variant="expense"
          isLoading={isLoading}
        />
        <SummaryCard
          label="অনুদান"
          labelEn="Total Donations"
          amount={summary?.totalDonations ?? BigInt(0)}
          icon={Gift}
          variant="income"
          isLoading={isLoading}
        />
      </div>

      {/* Net balance */}
      <div
        className={`rounded-xl border p-6 flex items-center justify-between ${
          isProfit
            ? "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800"
            : "bg-destructive/5 border-destructive/20"
        }`}
        data-ocid="accounts.annual.balance.panel"
      >
        <div>
          <p className="text-sm text-muted-foreground">Net Balance</p>
          <p className="font-semibold text-foreground">
            {year} সালের নিট উদ্বৃত্ত / ঘাটতি
          </p>
        </div>
        {isLoading ? (
          <Skeleton className="h-10 w-40" />
        ) : (
          <div className="text-right">
            <p
              className={`font-bold text-3xl ${
                isProfit
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-destructive"
              }`}
            >
              {isProfit ? "+" : ""}
              {formatBDT(balance)}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {isProfit ? "উদ্বৃত্ত (Surplus)" : "ঘাটতি (Deficit)"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
