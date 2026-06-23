import type { StaffMember, StaffMemberInput } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useAddStaffMember,
  useDeleteStaffMember,
  useStaffMembers,
  useUpdateStaffMember,
} from "@/hooks/useContent";
import { Pencil, Plus, Trash2, UserCircle, X } from "lucide-react";
import { useState } from "react";

const ROLES = [
  { value: "সভাপতি", label: "সভাপতি" },
  { value: "পরিচালক", label: "পরিচালক" },
  { value: "শিক্ষক", label: "শিক্ষক" },
  { value: "সদস্য", label: "সদস্য" },
  { value: "কর্মচারী", label: "কর্মচারী" },
];

const EMPTY: StaffMemberInput = {
  name: "",
  role: "শিক্ষক",
  title: "",
  bio: "",
  photoUrl: "",
};

function StaffForm({
  initial,
  onSave,
  onCancel,
  loading,
}: {
  initial: StaffMemberInput;
  onSave: (v: StaffMemberInput) => void;
  onCancel: () => void;
  loading: boolean;
}) {
  const [form, setForm] = useState<StaffMemberInput>(initial);
  const set = (k: keyof StaffMemberInput, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  return (
    <div
      className="bg-secondary/30 border border-border rounded-lg p-5 space-y-4"
      data-ocid="admin.staff.form"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="st-name">নাম</Label>
          <Input
            id="st-name"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="ব্যক্তির নাম"
            data-ocid="admin.staff.name_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="st-role">ভূমিকা</Label>
          <Select value={form.role} onValueChange={(v) => set("role", v)}>
            <SelectTrigger id="st-role" data-ocid="admin.staff.role_select">
              <SelectValue placeholder="ভূমিকা নির্বাচন করুন" />
            </SelectTrigger>
            <SelectContent>
              {ROLES.map((r) => (
                <SelectItem key={r.value} value={r.value}>
                  {r.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="st-title">পদবি</Label>
          <Input
            id="st-title"
            value={form.title}
            onChange={(e) => set("title", e.target.value)}
            placeholder="যেমন: প্রধান শিক্ষক"
            data-ocid="admin.staff.title_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="st-photo">ছবির URL</Label>
          <Input
            id="st-photo"
            value={form.photoUrl}
            onChange={(e) => set("photoUrl", e.target.value)}
            placeholder="https://example.com/photo.jpg"
            data-ocid="admin.staff.photo_input"
          />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="st-bio">পরিচিতি</Label>
          <Textarea
            id="st-bio"
            value={form.bio}
            onChange={(e) => set("bio", e.target.value)}
            placeholder="সংক্ষিপ্ত পরিচিতি লিখুন"
            rows={3}
            data-ocid="admin.staff.bio_input"
          />
        </div>
      </div>
      {form.photoUrl && (
        <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-md">
          <img
            src={form.photoUrl}
            alt="প্রিভিউ"
            className="w-16 h-16 object-cover rounded-full border-2 border-border"
          />
          <p className="text-xs text-muted-foreground">ছবির প্রিভিউ</p>
        </div>
      )}
      <div className="flex gap-2 justify-end">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onCancel}
          data-ocid="admin.staff.cancel_button"
        >
          <X className="w-4 h-4 mr-1" /> বাতিল
        </Button>
        <Button
          type="button"
          size="sm"
          onClick={() => onSave(form)}
          disabled={loading || !form.name || !form.title}
          data-ocid="admin.staff.save_button"
        >
          {loading ? "সংরক্ষণ হচ্ছে..." : "সংরক্ষণ করুন"}
        </Button>
      </div>
    </div>
  );
}

function RoleBadge({ role }: { role: string }) {
  const colors: Record<string, string> = {
    সভাপতি: "bg-primary/10 text-primary",
    পরিচালক: "bg-accent/10 text-accent-foreground",
    শিক্ষক: "bg-secondary text-secondary-foreground",
    সদস্য: "bg-muted text-muted-foreground",
    কর্মচারী: "bg-muted text-muted-foreground",
  };
  return (
    <span
      className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors[role] ?? "bg-muted text-muted-foreground"}`}
    >
      {role}
    </span>
  );
}

export default function AdminStaffPage() {
  const { data: staff, isLoading } = useStaffMembers();
  const addMutation = useAddStaffMember();
  const updateMutation = useUpdateStaffMember();
  const deleteMutation = useDeleteStaffMember();

  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<bigint | null>(null);

  const handleAdd = (input: StaffMemberInput) =>
    addMutation.mutate(input, { onSuccess: () => setShowAdd(false) });

  const handleUpdate = (id: bigint, input: StaffMemberInput) =>
    updateMutation.mutate(
      { id, input },
      { onSuccess: () => setEditingId(null) },
    );

  const handleDelete = (id: bigint) => {
    if (confirm("এই ব্যক্তিকে মুছে ফেলবেন?")) deleteMutation.mutate(id);
  };

  return (
    <div data-ocid="admin.staff.page">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-display font-bold text-foreground">
            ব্যক্তিবর্গ ব্যবস্থাপনা
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            সভাপতি, পরিচালক, শিক্ষক ও সদস্যদের তথ্য পরিচালনা করুন
          </p>
        </div>
        <Button
          type="button"
          size="sm"
          onClick={() => {
            setShowAdd(true);
            setEditingId(null);
          }}
          data-ocid="admin.staff.add_button"
        >
          <Plus className="w-4 h-4 mr-1" /> নতুন যোগ করুন
        </Button>
      </div>

      {showAdd && (
        <div className="mb-6">
          <StaffForm
            initial={EMPTY}
            onSave={handleAdd}
            onCancel={() => setShowAdd(false)}
            loading={addMutation.isPending}
          />
        </div>
      )}

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20" />
          ))}
        </div>
      ) : (staff ?? []).length === 0 ? (
        <div
          className="text-center py-16 bg-muted/20 rounded-lg border border-border"
          data-ocid="admin.staff.empty_state"
        >
          <UserCircle className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="font-display font-semibold text-foreground mb-1">
            কোনো ব্যক্তি নেই
          </p>
          <p className="text-sm text-muted-foreground">
            উপরের বোতাম দিয়ে ব্যক্তি যোগ করুন
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {(staff ?? []).map((member: StaffMember, idx: number) => (
            <div
              key={String(member.id)}
              data-ocid={`admin.staff.item.${idx + 1}`}
            >
              {editingId === member.id ? (
                <StaffForm
                  initial={{
                    name: member.name,
                    role: member.role,
                    title: member.title,
                    bio: member.bio,
                    photoUrl: member.photoUrl,
                  }}
                  onSave={(input) => handleUpdate(member.id, input)}
                  onCancel={() => setEditingId(null)}
                  loading={updateMutation.isPending}
                />
              ) : (
                <div className="bg-card border border-border rounded-lg px-4 py-3 flex items-center gap-3 shadow-subtle">
                  {member.photoUrl ? (
                    <img
                      src={member.photoUrl}
                      alt={member.name}
                      className="w-11 h-11 rounded-full object-cover border-2 border-border flex-shrink-0"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <UserCircle className="w-5 h-5 text-primary" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-medium text-sm text-foreground">
                        {member.name}
                      </p>
                      <RoleBadge role={member.role} />
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {member.title}
                    </p>
                    {member.bio && (
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                        {member.bio}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-1.5">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      aria-label="সম্পাদনা"
                      onClick={() => setEditingId(member.id)}
                      data-ocid={`admin.staff.edit_button.${idx + 1}`}
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      aria-label="মুছুন"
                      onClick={() => handleDelete(member.id)}
                      data-ocid={`admin.staff.delete_button.${idx + 1}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
