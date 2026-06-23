import type { DailyIncomeInput } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddDailyIncome,
  useDailyIncomes,
  useDeleteDailyIncome,
} from "@/hooks/useAccounts";
import { Plus, Trash2, TrendingUp } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function formatBDT(amount: bigint) {
  return `৳ ${Number(amount).toLocaleString("bn-BD")}`;
}

export default function AdminAccountsIncomePage() {
  const { data: incomes, isLoading } = useDailyIncomes();
  const addIncome = useAddDailyIncome();
  const deleteIncome = useDeleteDailyIncome();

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
    const input: DailyIncomeInput = {
      date: form.date,
      category: form.category,
      amount: BigInt(Math.round(Number.parseFloat(form.amount))),
      description: form.description,
    };
    try {
      await addIncome.mutateAsync(input);
      toast.success("আয় যোগ করা হয়েছে");
      setForm({ date: today, category: "", amount: "", description: "" });
    } catch {
      toast.error("আয় যোগ করতে ব্যর্থ হয়েছে");
    }
  };

  const handleDelete = async (id: bigint) => {
    if (!confirm("এই রেকর্ডটি মুছে ফেলবেন?")) return;
    try {
      await deleteIncome.mutateAsync(id);
      toast.success("মুছে ফেলা হয়েছে");
    } catch {
      toast.error("মুছতে ব্যর্থ হয়েছে");
    }
  };

  const totalAmount = (incomes ?? []).reduce(
    (sum, r) => sum + r.amount,
    BigInt(0),
  );

  return (
    <div className="space-y-6" data-ocid="accounts.income.page">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <TrendingUp className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            দৈনন্দিন আয়
          </h1>
          <p className="text-sm text-muted-foreground">Daily Income</p>
        </div>
      </div>

      {/* Add form */}
      <div
        className="bg-card border border-border rounded-lg p-5 space-y-4"
        data-ocid="accounts.income.add_form"
      >
        <h2 className="font-semibold text-foreground flex items-center gap-2">
          <Plus className="w-4 h-4" /> নতুন আয় যোগ করুন
        </h2>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <div className="space-y-1">
            <Label htmlFor="inc-date">তারিখ *</Label>
            <Input
              id="inc-date"
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              data-ocid="accounts.income.date.input"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="inc-cat">বিভাগ *</Label>
            <Input
              id="inc-cat"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              placeholder="ফি, অনুদান, সরকারি বরাদ্দ…"
              data-ocid="accounts.income.category.input"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="inc-amount">পরিমাণ (BDT) *</Label>
            <Input
              id="inc-amount"
              type="number"
              min="0"
              step="1"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              placeholder="0"
              data-ocid="accounts.income.amount.input"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="inc-desc">বিবরণ</Label>
            <Input
              id="inc-desc"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="অতিরিক্ত বিবরণ"
              data-ocid="accounts.income.description.input"
            />
          </div>
          <div className="flex items-end">
            <Button
              type="submit"
              disabled={addIncome.isPending}
              className="w-full"
              data-ocid="accounts.income.submit_button"
            >
              {addIncome.isPending ? "যোগ হচ্ছে…" : "যোগ করুন"}
            </Button>
          </div>
        </form>
      </div>

      {!isLoading && (incomes ?? []).length > 0 && (
        <div className="bg-primary/5 border border-primary/20 rounded-lg px-5 py-3 flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">মোট আয়</span>
          <span className="font-bold text-primary text-lg">
            {formatBDT(totalAmount)}
          </span>
        </div>
      )}

      {/* Table */}
      <div
        className="bg-card border border-border rounded-lg overflow-hidden"
        data-ocid="accounts.income.table"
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
                  // biome-ignore lint/suspicious/noArrayIndexKey: stable skeleton placeholder
                  <tr key={i}>
                    {Array.from({ length: 5 }).map((__, j) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable skeleton placeholder
                      <td key={j} className="px-4 py-3">
                        <Skeleton className="h-4 w-full" />
                      </td>
                    ))}
                  </tr>
                ))}
              {!isLoading && (incomes ?? []).length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-12 text-center text-muted-foreground"
                    data-ocid="accounts.income.empty_state"
                  >
                    কোনো আয় রেকর্ড নেই।
                  </td>
                </tr>
              )}
              {(incomes ?? []).map((r, idx) => (
                <tr
                  key={r.id.toString()}
                  className="hover:bg-muted/20 transition-colors"
                  data-ocid={`accounts.income.item.${idx + 1}`}
                >
                  <td className="px-4 py-3 text-muted-foreground">{r.date}</td>
                  <td className="px-4 py-3 font-medium">{r.category}</td>
                  <td className="px-4 py-3 text-right font-semibold text-primary">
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
                      data-ocid={`accounts.income.delete_button.${idx + 1}`}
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
