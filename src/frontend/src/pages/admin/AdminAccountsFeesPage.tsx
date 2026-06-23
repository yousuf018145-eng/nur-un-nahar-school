import type { FeePaymentInput } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddFeePayment,
  useDeleteFeePayment,
  useFeePayments,
} from "@/hooks/useAccounts";
import { useStudents } from "@/hooks/useSchool";
import { Banknote, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const _MONTHS = [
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

export default function AdminAccountsFeesPage() {
  const { data: payments, isLoading } = useFeePayments();
  const { data: students } = useStudents();
  const addFee = useAddFeePayment();
  const deleteFee = useDeleteFeePayment();

  const today = new Date().toISOString().split("T")[0];
  const [form, setForm] = useState<{
    studentId: string;
    amount: string;
    date: string;
    description: string;
    receiptNo: string;
  }>({
    studentId: "",
    amount: "",
    date: today,
    description: "",
    receiptNo: "",
  });

  const studentMap = new Map((students ?? []).map((s) => [s.id.toString(), s]));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.studentId || !form.amount || !form.date || !form.receiptNo) {
      toast.error("সব প্রয়োজনীয় তথ্য পূরণ করুন");
      return;
    }
    const input: FeePaymentInput = {
      studentId: BigInt(form.studentId),
      amount: BigInt(Math.round(Number.parseFloat(form.amount))),
      date: form.date,
      description: form.description,
      receiptNo: form.receiptNo,
    };
    try {
      await addFee.mutateAsync(input);
      toast.success("ফি যোগ করা হয়েছে");
      setForm({
        studentId: "",
        amount: "",
        date: today,
        description: "",
        receiptNo: "",
      });
    } catch {
      toast.error("ফি যোগ করতে ব্যর্থ হয়েছে");
    }
  };

  const handleDelete = async (id: bigint) => {
    if (!confirm("এই রেকর্ডটি মুছে ফেলবেন?")) return;
    try {
      await deleteFee.mutateAsync(id);
      toast.success("মুছে ফেলা হয়েছে");
    } catch {
      toast.error("মুছতে ব্যর্থ হয়েছে");
    }
  };

  const totalAmount = (payments ?? []).reduce(
    (sum, p) => sum + p.amount,
    BigInt(0),
  );

  return (
    <div className="space-y-6" data-ocid="accounts.fees.page">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Banknote className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            ফি প্রদান
          </h1>
          <p className="text-sm text-muted-foreground">Student Fee Payments</p>
        </div>
      </div>

      {/* Add form */}
      <div
        className="bg-card border border-border rounded-lg p-5 space-y-4"
        data-ocid="accounts.fees.add_form"
      >
        <h2 className="font-semibold text-foreground flex items-center gap-2">
          <Plus className="w-4 h-4" /> নতুন ফি যোগ করুন
        </h2>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <div className="space-y-1">
            <Label htmlFor="fee-student">শিক্ষার্থী *</Label>
            <select
              id="fee-student"
              value={form.studentId}
              onChange={(e) => setForm({ ...form, studentId: e.target.value })}
              className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              data-ocid="accounts.fees.student.select"
            >
              <option value="">-- শিক্ষার্থী বেছে নিন --</option>
              {(students ?? []).map((s) => (
                <option key={s.id.toString()} value={s.id.toString()}>
                  {s.name} — শ্রেণি {s.schoolClass}, রোল {Number(s.rollNumber)}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <Label htmlFor="fee-receipt">রসিদ নং *</Label>
            <Input
              id="fee-receipt"
              value={form.receiptNo}
              onChange={(e) => setForm({ ...form, receiptNo: e.target.value })}
              placeholder="REC-001"
              data-ocid="accounts.fees.receiptno.input"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="fee-amount">পরিমাণ (BDT) *</Label>
            <Input
              id="fee-amount"
              type="number"
              min="0"
              step="1"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              placeholder="0"
              data-ocid="accounts.fees.amount.input"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="fee-date">তারিখ *</Label>
            <Input
              id="fee-date"
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              data-ocid="accounts.fees.date.input"
            />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <Label htmlFor="fee-desc">বিবরণ</Label>
            <Input
              id="fee-desc"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="মাসিক ফি, ভর্তি ফি…"
              data-ocid="accounts.fees.description.input"
            />
          </div>
          <div className="flex items-end">
            <Button
              type="submit"
              disabled={addFee.isPending}
              className="w-full"
              data-ocid="accounts.fees.submit_button"
            >
              {addFee.isPending ? "যোগ হচ্ছে…" : "যোগ করুন"}
            </Button>
          </div>
        </form>
      </div>

      {/* Summary */}
      {!isLoading && (payments ?? []).length > 0 && (
        <div className="bg-primary/5 border border-primary/20 rounded-lg px-5 py-3 flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">
            মোট ফি আদায়
          </span>
          <span className="font-bold text-primary text-lg">
            {formatBDT(totalAmount)}
          </span>
        </div>
      )}

      {/* Table */}
      <div
        className="bg-card border border-border rounded-lg overflow-hidden"
        data-ocid="accounts.fees.table"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 border-b border-border">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  রসিদ নং
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  শিক্ষার্থী
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  শ্রেণি
                </th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                  পরিমাণ
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  তারিখ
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
                    {Array.from({ length: 7 }).map((__, j) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholder
                      <td key={j} className="px-4 py-3">
                        <Skeleton className="h-4 w-full" />
                      </td>
                    ))}
                  </tr>
                ))}
              {!isLoading && (payments ?? []).length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-12 text-center text-muted-foreground"
                    data-ocid="accounts.fees.empty_state"
                  >
                    কোনো ফি রেকর্ড নেই।
                  </td>
                </tr>
              )}
              {(payments ?? []).map((p, idx) => {
                const student = studentMap.get(p.studentId.toString());
                return (
                  <tr
                    key={p.id.toString()}
                    className="hover:bg-muted/20 transition-colors"
                    data-ocid={`accounts.fees.item.${idx + 1}`}
                  >
                    <td className="px-4 py-3 font-mono text-xs">
                      {p.receiptNo}
                    </td>
                    <td className="px-4 py-3 font-medium">
                      {student?.name ?? `ID ${p.studentId}`}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="secondary">
                        {student?.schoolClass ?? "—"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-primary">
                      {formatBDT(p.amount)}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {p.date}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground truncate max-w-[200px]">
                      {p.description || "—"}
                    </td>
                    <td className="px-4 py-3">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(p.id)}
                        data-ocid={`accounts.fees.delete_button.${idx + 1}`}
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
