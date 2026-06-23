import { useState } from "react";
import { useAnnualSummary } from "@/hooks/useAccounts";
import { TrendingUp, TrendingDown, DollarSign, GraduationCap, Heart, Users } from "lucide-react";

export default function AnnualPage() {
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState(currentYear);
  const { data: summary, isLoading, isError } = useAnnualSummary(year);

  const years = Array.from({ length: 6 }, (_, i) => currentYear - i);

  type SummaryCard = { icon: React.ReactNode; label: string; value: string; color: string; };
  const cards: SummaryCard[] = summary ? [
    { icon: <TrendingUp size={20} />, label: "Total Income", value: `৳${Number(summary.totalIncome).toLocaleString()}`, color: "text-primary bg-primary/10" },
    { icon: <GraduationCap size={20} />, label: "Fee Collections", value: `৳${Number(summary.totalFees).toLocaleString()}`, color: "text-accent bg-accent/10" },
    { icon: <Heart size={20} />, label: "Donations", value: `৳${Number(summary.totalDonations).toLocaleString()}`, color: "text-secondary-foreground bg-secondary" },
    { icon: <TrendingDown size={20} />, label: "Total Expense", value: `৳${Number(summary.totalExpense).toLocaleString()}`, color: "text-destructive bg-destructive/10" },
    { icon: <Users size={20} />, label: "Salary Paid", value: `৳${Number(summary.totalSalaries).toLocaleString()}`, color: "text-muted-foreground bg-muted" },
    { icon: <DollarSign size={20} />, label: "Net Balance", value: `৳${(Number(summary.totalIncome) - Number(summary.totalExpense)).toLocaleString()}`, color: (Number(summary.totalIncome) - Number(summary.totalExpense)) >= 0 ? "text-primary bg-primary/10" : "text-destructive bg-destructive/10" },
  ] : [];

  return (
    <div data-ocid="annual.page">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Annual Summary</h2>
          <p className="text-sm text-muted-foreground mt-1">Yearly financial overview</p>
        </div>
        <select className="px-3 py-2 text-sm border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring" value={year} onChange={(e) => setYear(Number(e.target.value))} data-ocid="annual.year_select">
          {years.map((y) => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>
      {isLoading ? (
        <div className="p-12 text-center" data-ocid="annual.loading_state">
          <div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" />
          <p className="text-sm text-muted-foreground mt-3">Loading summary...</p>
        </div>
      ) : isError ? (
        <div className="p-8 text-center text-sm text-destructive" data-ocid="annual.error_state">Failed to load annual summary.</div>
      ) : summary ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map((c) => (
            <div key={c.label} className="bg-card border border-border rounded-xl p-5 flex items-center gap-4" data-ocid="annual.card">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${c.color}`}>{c.icon}</div>
              <div>
                <p className="text-sm text-muted-foreground">{c.label}</p>
                <p className="text-xl font-bold text-foreground mt-0.5">{c.value}</p>
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
