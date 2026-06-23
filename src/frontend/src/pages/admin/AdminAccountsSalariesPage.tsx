import type { SalaryInput } from "@/backend";
import { SalaryPersonType } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddSalary,
  useDeleteSalary,
  useSalaries,
} from "@/hooks/useAccounts";
import { useStudents, useTeachers } from "@/hooks/useSchool";
import { CreditCard, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const MONTHS_BN = [
  "জানুয়ারি",
  "ফেব্রুয়ারি",
  "মার্চ",
  "এপ্রিল",
  "মে",
  "জুন",
  "জুলাই",
  "আগস্ট",
  "সেপ্টেম্বর",
  "অক্টোবর",
  "নভেম্বর",
  "ডিসেম্বর",
];

function formatBDT(amount: bigint) {
  return `৳ ${Number(amount).toLocaleString("bn-BD")}`;
}

export default function AdminAccountsSalariesPage() {
  const { data: salaries, isLoading } = useSalaries();
  const { data: teachers } = useTeachers();
  const { data: students } = useStudents();
  const addSalary = useAddSalary();
  const deleteSalary = useDeleteSalary();

  const today = new Date().toISOString().split("T")[0];
  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear();

  const [form, setForm] = useState({
    personType: SalaryPersonType.teacher as SalaryPersonType,
    personId: "",
    month: String(currentMonth),
    year: String(currentYear),
    amount: "",
    paidDate: today,
  });

  const staffMembers = (students ?? []).map((s) => ({
    id: s.id,
    name: `${s.name} (ছাত্র)`,
  }));
  const personOptions =
    form.personType === SalaryPersonType.teacher
      ? (teachers ?? []).map((t) => ({ id: t.id, name: t.name }))
      : staffMembers;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.personId || !form.amount || !form.month || !form.year) {
      toast.error("সব প্রয়োজনীয় তথ্য পূরণ করুন");
      return;
    }
    const input: SalaryInput = {
      personType: form.personType,
      personId: BigInt(form.personId),
      month: BigInt(form.month),
      year: BigInt(form.year),
      amount: BigInt(Math.round(Number.parseFloat(form.amount))),
      paidDate: form.paidDate,
    };
    try {
      await addSalary.mutateAsync(input);
      toast.success("বেতন যোগ করা হয়েছে");
      setForm({ ...form, personId: "", amount: "" });
    } catch {
      toast.error("বেতন যোগ করতে ব্যর্থ হয়েছে");
    }
  };

  const handleDelete = async (id: bigint) => {
    if (!confirm("এই রেকর্ডটি মুছে ফেলবেন?")) return;
    try {
      await deleteSalary.mutateAsync(id);
      toast.success("মুছে ফেলা হয়েছে");
    } catch {
      toast.error("মুছতে ব্যর্থ হয়েছে");
    }
  };

  const totalAmount = (salaries ?? []).reduce(
    (sum, s) => sum + s.amount,
    BigInt(0),
  );

  return (
    <div className="space-y-6" data-ocid="accounts.salaries.page">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <CreditCard className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            বেতন ব্যবস্থাপনা
          </h1>
          <p className="text-sm text-muted-foreground">Salary Management</p>
        </div>
      </div>

      {/* Add form */}
      <div
        className="bg-card border border-border rounded-lg p-5 space-y-4"
        data-ocid="accounts.salaries.add_form"
      >
        <h2 className="font-semibold text-foreground flex items-center gap-2">
          <Plus className="w-4 h-4" /> নতুন বেতন যোগ করুন
        </h2>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <div className="space-y-1">
            <Label>ব্যক্তির ধরন *</Label>
            <select
              value={form.personType}
              onChange={(e) =>
                setForm({
                  ...form,
                  personType: e.target.value as SalaryPersonType,
                  personId: "",
                })
              }
              className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              data-ocid="accounts.salaries.persontype.select"
            >
              <option value={SalaryPersonType.teacher}>শিক্ষক</option>
              <option value={SalaryPersonType.staff}>কর্মচারী</option>
            </select>
          </div>
          <div className="space-y-1">
            <Label>ব্যক্তি *</Label>
            <select
              value={form.personId}
              onChange={(e) => setForm({ ...form, personId: e.target.value })}
              className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              data-ocid="accounts.salaries.person.select"
            >
              <option value="">-- বেছে নিন --</option>
              {personOptions.map((p) => (
                <option key={p.id.toString()} value={p.id.toString()}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <Label htmlFor="sal-month">মাস *</Label>
            <select
              id="sal-month"
              value={form.month}
              onChange={(e) => setForm({ ...form, month: e.target.value })}
              className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              data-ocid="accounts.salaries.month.select"
            >
              {MONTHS_BN.map((m, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: MONTHS_BN is a fixed ordered list
                <option key={i + 1} value={String(i + 1)}>
                  {m}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <Label htmlFor="sal-year">বছর *</Label>
            <Input
              id="sal-year"
              type="number"
              min="2000"
              max="2100"
              value={form.year}
              onChange={(e) => setForm({ ...form, year: e.target.value })}
              data-ocid="accounts.salaries.year.input"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="sal-amount">পরিমাণ (BDT) *</Label>
            <Input
              id="sal-amount"
              type="number"
              min="0"
              step="1"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              placeholder="0"
              data-ocid="accounts.salaries.amount.input"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="sal-date">পরিশোধ তারিখ *</Label>
            <Input
              id="sal-date"
              type="date"
              value={form.paidDate}
              onChange={(e) => setForm({ ...form, paidDate: e.target.value })}
              data-ocid="accounts.salaries.paiddate.input"
            />
          </div>
          <div className="flex items-end">
            <Button
              type="submit"
              disabled={addSalary.isPending}
              className="w-full"
              data-ocid="accounts.salaries.submit_button"
            >
              {addSalary.isPending ? "যোগ হচ্ছে…" : "যোগ করুন"}
            </Button>
          </div>
        </form>
      </div>

      {!isLoading && (salaries ?? []).length > 0 && (
        <div className="bg-primary/5 border border-primary/20 rounded-lg px-5 py-3 flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">
            মোট বেতন প্রদান
          </span>
          <span className="font-bold text-primary text-lg">
            {formatBDT(totalAmount)}
          </span>
        </div>
      )}

      {/* Table */}
      <div
        className="bg-card border border-border rounded-lg overflow-hidden"
        data-ocid="accounts.salaries.table"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 border-b border-border">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  ধরন
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  আইডি
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  মাস / বছর
                </th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                  পরিমাণ
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  পরিশোধ তারিখ
                </th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isLoading &&
                Array.from({ length: 4 }).map((_, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: stable skeleton placeholder
                  <tr key={i}>
                    {Array.from({ length: 6 }).map((__, j) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable skeleton placeholder
                      <td key={j} className="px-4 py-3">
                        <Skeleton className="h-4 w-full" />
                      </td>
                    ))}
                  </tr>
                ))}
              {!isLoading && (salaries ?? []).length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-12 text-center text-muted-foreground"
                    data-ocid="accounts.salaries.empty_state"
                  >
                    কোনো বেতন রেকর্ড নেই।
                  </td>
                </tr>
              )}
              {(salaries ?? []).map((s, idx) => (
                <tr
                  key={s.id.toString()}
                  className="hover:bg-muted/20 transition-colors"
                  data-ocid={`accounts.salaries.item.${idx + 1}`}
                >
                  <td className="px-4 py-3">
                    <Badge
                      variant={
                        s.personType === SalaryPersonType.teacher
                          ? "default"
                          : "secondary"
                      }
                    >
                      {s.personType === SalaryPersonType.teacher
                        ? "শিক্ষক"
                        : "কর্মচারী"}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">
                    {s.personId.toString()}
                  </td>
                  <td className="px-4 py-3">
                    {MONTHS_BN[Number(s.month) - 1]} {Number(s.year)}
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-primary">
                    {formatBDT(s.amount)}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {s.paidDate}
                  </td>
                  <td className="px-4 py-3">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(s.id)}
                      data-ocid={`accounts.salaries.delete_button.${idx + 1}`}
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
