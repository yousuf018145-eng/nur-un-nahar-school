import type { DonationInput } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddDonation,
  useDeleteDonation,
  useDonations,
} from "@/hooks/useAccounts";
import { Gift, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function formatBDT(amount: bigint) {
  return `৳ ${Number(amount).toLocaleString("bn-BD")}`;
}

export default function AdminAccountsDonationsPage() {
  const { data: donations, isLoading } = useDonations();
  const addDonation = useAddDonation();
  const deleteDonation = useDeleteDonation();

  const today = new Date().toISOString().split("T")[0];
  const [form, setForm] = useState({
    donorName: "",
    amount: "",
    date: today,
    description: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.donorName || !form.amount || !form.date) {
      toast.error("সব প্রয়োজনীয় তথ্য পূরণ করুন");
      return;
    }
    const input: DonationInput = {
      donorName: form.donorName,
      amount: BigInt(Math.round(Number.parseFloat(form.amount))),
      date: form.date,
      description: form.description,
    };
    try {
      await addDonation.mutateAsync(input);
      toast.success("অনুদান যোগ করা হয়েছে");
      setForm({ donorName: "", amount: "", date: today, description: "" });
    } catch {
      toast.error("অনুদান যোগ করতে ব্যর্থ হয়েছে");
    }
  };

  const handleDelete = async (id: bigint) => {
    if (!confirm("এই রেকর্ডটি মুছে ফেলবেন?")) return;
    try {
      await deleteDonation.mutateAsync(id);
      toast.success("মুছে ফেলা হয়েছে");
    } catch {
      toast.error("মুছতে ব্যর্থ হয়েছে");
    }
  };

  const totalAmount = (donations ?? []).reduce(
    (sum, d) => sum + d.amount,
    BigInt(0),
  );

  return (
    <div className="space-y-6" data-ocid="accounts.donations.page">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Gift className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            অনুদান পরিচালনা
          </h1>
          <p className="text-sm text-muted-foreground">Donation Management</p>
        </div>
      </div>

      {/* Add form */}
      <div
        className="bg-card border border-border rounded-lg p-5 space-y-4"
        data-ocid="accounts.donations.add_form"
      >
        <h2 className="font-semibold text-foreground flex items-center gap-2">
          <Plus className="w-4 h-4" /> নতুন অনুদান যোগ করুন
        </h2>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <div className="space-y-1">
            <Label htmlFor="don-name">দাতার নাম *</Label>
            <Input
              id="don-name"
              value={form.donorName}
              onChange={(e) => setForm({ ...form, donorName: e.target.value })}
              placeholder="মো. রহিম উদ্দিন"
              data-ocid="accounts.donations.donorname.input"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="don-amount">পরিমাণ (BDT) *</Label>
            <Input
              id="don-amount"
              type="number"
              min="0"
              step="1"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              placeholder="0"
              data-ocid="accounts.donations.amount.input"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="don-date">তারিখ *</Label>
            <Input
              id="don-date"
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              data-ocid="accounts.donations.date.input"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="don-desc">বিবরণ</Label>
            <Input
              id="don-desc"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="স্কুল উন্নয়ন তহবিল…"
              data-ocid="accounts.donations.description.input"
            />
          </div>
          <div className="flex items-end sm:col-span-2">
            <Button
              type="submit"
              disabled={addDonation.isPending}
              data-ocid="accounts.donations.submit_button"
            >
              {addDonation.isPending ? "যোগ হচ্ছে…" : "যোগ করুন"}
            </Button>
          </div>
        </form>
      </div>

      {!isLoading && (donations ?? []).length > 0 && (
        <div className="bg-primary/5 border border-primary/20 rounded-lg px-5 py-3 flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">মোট অনুদান</span>
          <span className="font-bold text-primary text-lg">
            {formatBDT(totalAmount)}
          </span>
        </div>
      )}

      {/* Table */}
      <div
        className="bg-card border border-border rounded-lg overflow-hidden"
        data-ocid="accounts.donations.table"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 border-b border-border">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  দাতার নাম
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
                    {Array.from({ length: 5 }).map((__, j) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholder
                      <td key={j} className="px-4 py-3">
                        <Skeleton className="h-4 w-full" />
                      </td>
                    ))}
                  </tr>
                ))}
              {!isLoading && (donations ?? []).length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-12 text-center text-muted-foreground"
                    data-ocid="accounts.donations.empty_state"
                  >
                    কোনো অনুদান রেকর্ড নেই।
                  </td>
                </tr>
              )}
              {(donations ?? []).map((d, idx) => (
                <tr
                  key={d.id.toString()}
                  className="hover:bg-muted/20 transition-colors"
                  data-ocid={`accounts.donations.item.${idx + 1}`}
                >
                  <td className="px-4 py-3 font-medium">{d.donorName}</td>
                  <td className="px-4 py-3 text-right font-semibold text-primary">
                    {formatBDT(d.amount)}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{d.date}</td>
                  <td className="px-4 py-3 text-muted-foreground truncate max-w-[200px]">
                    {d.description || "—"}
                  </td>
                  <td className="px-4 py-3">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(d.id)}
                      data-ocid={`accounts.donations.delete_button.${idx + 1}`}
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
