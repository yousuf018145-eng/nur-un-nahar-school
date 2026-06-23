import type { Teacher, TeacherInput } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddTeacher,
  useDeleteTeacher,
  useTeachers,
  useUpdateTeacher,
} from "@/hooks/useSchool";
import { Pencil, Plus, Trash2, Users, X } from "lucide-react";
import { useState } from "react";

const EMPTY_INPUT: TeacherInput = {
  name: "",
  subject: "",
  designation: "",
  contact: "",
};

function TeacherForm({
  initial,
  onSave,
  onCancel,
  loading,
}: {
  initial: TeacherInput;
  onSave: (v: TeacherInput) => void;
  onCancel: () => void;
  loading: boolean;
}) {
  const [form, setForm] = useState<TeacherInput>(initial);
  const set = (k: keyof TeacherInput, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  return (
    <div
      className="bg-secondary/30 border border-border rounded-lg p-5 space-y-4"
      data-ocid="admin.teachers.form"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="t-name">নাম</Label>
          <Input
            id="t-name"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="শিক্ষকের নাম"
            data-ocid="admin.teachers.name_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="t-designation">পদবী</Label>
          <Input
            id="t-designation"
            value={form.designation}
            onChange={(e) => set("designation", e.target.value)}
            placeholder="যেমন: সহকারী শিক্ষক"
            data-ocid="admin.teachers.designation_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="t-subject">বিষয়</Label>
          <Input
            id="t-subject"
            value={form.subject}
            onChange={(e) => set("subject", e.target.value)}
            placeholder="যেমন: বাংলা, গণিত"
            data-ocid="admin.teachers.subject_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="t-contact">যোগাযোগ</Label>
          <Input
            id="t-contact"
            value={form.contact}
            onChange={(e) => set("contact", e.target.value)}
            placeholder="ফোন নম্বর"
            data-ocid="admin.teachers.contact_input"
          />
        </div>
      </div>
      <div className="flex gap-2 justify-end">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onCancel}
          data-ocid="admin.teachers.cancel_button"
        >
          <X className="w-4 h-4 mr-1" /> বাতিল
        </Button>
        <Button
          type="button"
          size="sm"
          onClick={() => onSave(form)}
          disabled={loading || !form.name || !form.designation}
          data-ocid="admin.teachers.save_button"
        >
          {loading ? "সংরক্ষণ হচ্ছে..." : "সংরক্ষণ করুন"}
        </Button>
      </div>
    </div>
  );
}

export default function AdminTeachersPage() {
  const { data: teachers, isLoading } = useTeachers();
  const addMutation = useAddTeacher();
  const updateMutation = useUpdateTeacher();
  const deleteMutation = useDeleteTeacher();

  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<bigint | null>(null);

  const handleAdd = (input: TeacherInput) => {
    addMutation.mutate(input, { onSuccess: () => setShowAdd(false) });
  };

  const handleUpdate = (id: bigint, input: TeacherInput) => {
    updateMutation.mutate(
      { id, input },
      { onSuccess: () => setEditingId(null) },
    );
  };

  const handleDelete = (id: bigint) => {
    if (confirm("এই শিক্ষককে মুছে ফেলবেন?")) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div data-ocid="admin.teachers.page">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-display font-bold text-foreground">
            শিক্ষক ব্যবস্থাপনা
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            শিক্ষক যোগ, সম্পাদনা ও মুছে ফেলুন
          </p>
        </div>
        <Button
          type="button"
          size="sm"
          onClick={() => {
            setShowAdd(true);
            setEditingId(null);
          }}
          data-ocid="admin.teachers.add_button"
        >
          <Plus className="w-4 h-4 mr-1" /> নতুন যোগ করুন
        </Button>
      </div>

      {showAdd && (
        <div className="mb-6">
          <TeacherForm
            initial={EMPTY_INPUT}
            onSave={handleAdd}
            onCancel={() => setShowAdd(false)}
            loading={addMutation.isPending}
          />
        </div>
      )}

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-16" />
          ))}
        </div>
      ) : (teachers ?? []).length === 0 ? (
        <div
          className="text-center py-16 bg-muted/20 rounded-lg border border-border"
          data-ocid="admin.teachers.empty_state"
        >
          <Users className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="font-display font-semibold text-foreground mb-1">
            কোনো শিক্ষক নেই
          </p>
          <p className="text-sm text-muted-foreground">
            উপরের বোতাম দিয়ে শিক্ষক যোগ করুন
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {(teachers ?? []).map((teacher: Teacher, idx: number) => (
            <div
              key={String(teacher.id)}
              data-ocid={`admin.teachers.item.${idx + 1}`}
            >
              {editingId === teacher.id ? (
                <TeacherForm
                  initial={{
                    name: teacher.name,
                    subject: teacher.subject,
                    designation: teacher.designation,
                    contact: teacher.contact,
                  }}
                  onSave={(input) => handleUpdate(teacher.id, input)}
                  onCancel={() => setEditingId(null)}
                  loading={updateMutation.isPending}
                />
              ) : (
                <div className="bg-card border border-border rounded-lg px-4 py-3 flex items-center gap-3 shadow-subtle">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Users className="w-4 h-4 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-sm text-foreground">
                      {teacher.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {teacher.designation} | {teacher.subject} |{" "}
                      {teacher.contact}
                    </p>
                  </div>
                  <div className="flex gap-1.5">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      aria-label="সম্পাদনা"
                      onClick={() => setEditingId(teacher.id)}
                      data-ocid={`admin.teachers.edit_button.${idx + 1}`}
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      aria-label="মুছুন"
                      onClick={() => handleDelete(teacher.id)}
                      data-ocid={`admin.teachers.delete_button.${idx + 1}`}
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
