import type { DailyExpenseInput } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddDailyExpense,
  useDailyExpenses,
  useDeleteDailyExpense,
} from "@/hooks/useAccounts";
import { Plus, Trash2, TrendingDown } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function formatBDT(amount: bigint) {
  return `৳ ${Number(amount).toLocaleString("bn-BD")}`;
}

export default function AdminAccountsExpensePage() {
  const { data: expenses, isLoading } = useDailyExpenses();
  const addExpense = useAddDailyExpense();
  const deleteExpense = useDeleteDailyExpense();

  const today = new Date().toISOString().split("T")[0];
  const [form, setForm] = useState({
    date: today,
    category: "",
    amount: "",
    description: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.date || !form.category || !form.amount) {
      toast.error("সব প্রয়োজনীয় তথ্য পূরণ করুন");
      return;
    }
    const input: DailyExpenseInput = {
      date: form.date,
      category: form.category,
      amount: BigInt(Math.round(Number.parseFloat(form.amount))),
      description: form.description,
    };
    try {
      await addExpense.mutateAsync(input);
      toast.success("ব্যয় যোগ করা হয়েছে");
      setForm({ date: today, category: "", amount: "", description: "" });
    } catch {
      toast.error("ব্যয় যোগ করতে ব্যর্থ হয়েছে");
    }
  };

  const handleDelete = async (id: bigint) => {
    if (!confirm("এই রেকর্ডটি মুছে ফেলবেন?")) return;
    try {
      await deleteExpense.mutateAsync(id);
      toast.success("মুছে ফেলা হয়েছে");
    } catch {
      toast.error("মুছতে ব্যর্থ হয়েছে");
    }
  };

  const totalAmount = (expenses ?? []).reduce(
    (sum, r) => sum + r.amount,
    BigInt(0),
  );

  return (
    <div className="space-y-6" data-ocid="accounts.expense.page">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-destructive/10 rounded-lg">
          <TrendingDown className="w-5 h-5 text-destructive" />
        </div>
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            দৈনন্দিন ব্যয়
          </h1>
          <p className="text-sm text-muted-foreground">Daily Expenses</p>
        </div>
      </div>

      {/* Add form */}
      <div
        className="bg-card border border-border rounded-lg p-5 space-y-4"
        data-ocid="accounts.expense.add_form"
      >
        <h2 className="font-semibold text-foreground flex items-center gap-2">
          <Plus className="w-4 h-4" /> নতুন ব্যয় যোগ করুন
        </h2>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <div className="space-y-1">
            <Label htmlFor="exp-date">তারিখ *</Label>
            <Input
              id="exp-date"
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              data-ocid="accounts.expense.date.input"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="exp-cat">বিভাগ *</Label>
            <Input
              id="exp-cat"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              placeholder="বেতন, মেরামত, শিক্ষা উপকরণ…"
              data-ocid="accounts.expense.category.input"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="exp-amount">পরিমাণ (BDT) *</Label>
            <Input
              id="exp-amount"
              type="number"
              min="0"
              step="1"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              placeholder="0"
              data-ocid="accounts.expense.amount.input"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="exp-desc">বিবরণ</Label>
            <Input
              id="exp-desc"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="অতিরিক্ত বিবরণ"
              data-ocid="accounts.expense.description.input"
            />
          </div>
          <div className="flex items-end">
            <Button
              type="submit"
              disabled={addExpense.isPending}
              className="w-full"
              data-ocid="accounts.expense.submit_button"
            >
              {addExpense.isPending ? "যোগ হচ্ছে…" : "যোগ করুন"}
            </Button>
          </div>
        </form>
      </div>

      {!isLoading && (expenses ?? []).length > 0 && (
        <div className="bg-destructive/5 border border-destructive/20 rounded-lg px-5 py-3 flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">মোট ব্যয়</span>
          <span className="font-bold text-destructive text-lg">
            {formatBDT(totalAmount)}
          </span>
        </div>
      )}

      {/* Table */}
      <div
        className="bg-card border border-border rounded-lg overflow-hidden"
        data-ocid="accounts.expense.table"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 border-b border-border">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  তারিখ
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  বিভাগ
                </th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                  পরিমাণ
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  বিবরণ
                </th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isLoading &&
                Array.from({ length: 4 }).map((_, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholder
                  <tr key={i}>
                    {Array.from({ length: 5 }).map((__, j) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholder
                      <td key={j} className="px-4 py-3">
                        <Skeleton className="h-4 w-full" />
                      </td>
                    ))}
                  </tr>
                ))}
              {!isLoading && (expenses ?? []).length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-12 text-center text-muted-foreground"
                    data-ocid="accounts.expense.empty_state"
                  >
                    কোনো ব্যয় রেকর্ড নেই।
                  </td>
                </tr>
              )}
              {(expenses ?? []).map((r, idx) => (
                <tr
                  key={r.id.toString()}
                  className="hover:bg-muted/20 transition-colors"
                  data-ocid={`accounts.expense.item.${idx + 1}`}
                >
                  <td className="px-4 py-3 text-muted-foreground">{r.date}</td>
                  <td className="px-4 py-3 font-medium">{r.category}</td>
                  <td className="px-4 py-3 text-right font-semibold text-destructive">
                    {formatBDT(r.amount)}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground truncate max-w-[200px]">
                    {r.description || "—"}
                  </td>
                  <td className="px-4 py-3">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(r.id)}
                      data-ocid={`accounts.expense.delete_button.${idx + 1}`}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
