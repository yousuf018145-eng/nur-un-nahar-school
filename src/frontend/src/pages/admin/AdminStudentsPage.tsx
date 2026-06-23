import type { Student, StudentInput } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddStudent,
  useDeleteStudent,
  useStudents,
  useUpdateStudent,
  useUpdateStudentPhoto,
} from "@/hooks/useSchool";
import { Camera, GraduationCap, Pencil, Plus, Trash2, X } from "lucide-react";
import { useRef, useState } from "react";

const EMPTY_INPUT: StudentInput = {
  name: "",
  schoolClass: "",
  rollNumber: BigInt(0),
  dateOfBirth: "",
};

function StudentForm({
  initial,
  onSave,
  onCancel,
  loading,
}: {
  initial: StudentInput;
  onSave: (v: StudentInput) => void;
  onCancel: () => void;
  loading: boolean;
}) {
  const [form, setForm] = useState<StudentInput>(initial);
  const [photoPreview, setPhotoPreview] = useState<string | undefined>(
    initial.photoUrl,
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const set = (k: keyof StudentInput, v: string) =>
    setForm((f) => ({
      ...f,
      [k]: k === "rollNumber" ? BigInt(v || "0") : v,
    }));

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      setPhotoPreview(dataUrl);
      setForm((f) => ({ ...f, photoUrl: dataUrl }));
    };
    reader.readAsDataURL(file);
  };

  const clearPhoto = () => {
    setPhotoPreview(undefined);
    setForm((f) => ({ ...f, photoUrl: undefined }));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div
      className="bg-secondary/30 border border-border rounded-lg p-5 space-y-4"
      data-ocid="admin.students.form"
    >
      {/* Photo upload */}
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="relative w-20 h-20">
            {photoPreview ? (
              <img
                src={photoPreview}
                alt="ছবি প্রিভিউ"
                className="w-20 h-20 rounded-full object-cover border-2 border-primary/30"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-muted/50 border-2 border-dashed border-border flex items-center justify-center">
                <Camera className="w-6 h-6 text-muted-foreground" />
              </div>
            )}
            {photoPreview && (
              <button
                type="button"
                onClick={clearPhoto}
                className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center text-xs leading-none shadow"
                aria-label="ছবি মুছুন"
                data-ocid="admin.students.photo_clear_button"
              >
                ×
              </button>
            )}
          </div>
        </div>
        <div className="flex-1 space-y-1.5">
          <Label>শিক্ষার্থীর ছবি</Label>
          <p className="text-xs text-muted-foreground">
            JPG, PNG ফরম্যাটে ছবি আপলোড করুন (সর্বোচ্চ ২MB)
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            data-ocid="admin.students.photo_upload_button"
          >
            <Camera className="w-3.5 h-3.5 mr-1.5" />
            ছবি নির্বাচন করুন
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handlePhotoChange}
            data-ocid="admin.students.photo_input"
          />
        </div>
      </div>

      {/* Other fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="s-name">নাম</Label>
          <Input
            id="s-name"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="শিক্ষার্থীর নাম"
            data-ocid="admin.students.name_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="s-class">শ্রেণি</Label>
          <Input
            id="s-class"
            value={form.schoolClass}
            onChange={(e) => set("schoolClass", e.target.value)}
            placeholder="যেমন: 1, 2, 3"
            data-ocid="admin.students.class_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="s-roll">রোল নম্বর</Label>
          <Input
            id="s-roll"
            type="number"
            value={String(form.rollNumber)}
            onChange={(e) => set("rollNumber", e.target.value)}
            placeholder="রোল নম্বর"
            data-ocid="admin.students.roll_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="s-dob">জন্ম তারিখ</Label>
          <Input
            id="s-dob"
            value={form.dateOfBirth}
            onChange={(e) => set("dateOfBirth", e.target.value)}
            placeholder="যেমন: ২০১৫-০৩-১৫"
            data-ocid="admin.students.dob_input"
          />
        </div>
      </div>
      <div className="flex gap-2 justify-end">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onCancel}
          data-ocid="admin.students.cancel_button"
        >
          <X className="w-4 h-4 mr-1" /> বাতিল
        </Button>
        <Button
          type="button"
          size="sm"
          onClick={() => onSave(form)}
          disabled={loading || !form.name || !form.schoolClass}
          data-ocid="admin.students.save_button"
        >
          {loading ? "সংরক্ষণ হচ্ছে..." : "সংরক্ষণ করুন"}
        </Button>
      </div>
    </div>
  );
}

export default function AdminStudentsPage() {
  const { data: students, isLoading } = useStudents();
  const addMutation = useAddStudent();
  const updateMutation = useUpdateStudent();
  const deleteMutation = useDeleteStudent();
  const updatePhotoMutation = useUpdateStudentPhoto();

  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<bigint | null>(null);

  const handleAdd = (input: StudentInput) => {
    addMutation.mutate(input, {
      onSuccess: (student) => {
        setShowAdd(false);
        // If a photo was included in input but not picked up by addStudent, sync it
        if (input.photoUrl && student?.id != null && !student.photoUrl) {
          updatePhotoMutation.mutate({
            id: student.id,
            photoUrl: input.photoUrl,
          });
        }
      },
    });
  };

  const handleUpdate = (id: bigint, input: StudentInput) => {
    updateMutation.mutate(
      { id, input },
      {
        onSuccess: () => {
          setEditingId(null);
          // Sync photo via dedicated endpoint as well
          updatePhotoMutation.mutate({
            id,
            photoUrl: input.photoUrl ?? null,
          });
        },
      },
    );
  };

  const handleDelete = (id: bigint) => {
    if (confirm("এই শিক্ষার্থীকে মুছে ফেলবেন?")) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div data-ocid="admin.students.page">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-display font-bold text-foreground">
            শিক্ষার্থী ব্যবস্থাপনা
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            শিক্ষার্থী যোগ, সম্পাদনা ও মুছে ফেলুন
          </p>
        </div>
        <Button
          type="button"
          size="sm"
          onClick={() => {
            setShowAdd(true);
            setEditingId(null);
          }}
          data-ocid="admin.students.add_button"
        >
          <Plus className="w-4 h-4 mr-1" /> নতুন যোগ করুন
        </Button>
      </div>

      {showAdd && (
        <div className="mb-6">
          <StudentForm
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
      ) : (students ?? []).length === 0 ? (
        <div
          className="text-center py-16 bg-muted/20 rounded-lg border border-border"
          data-ocid="admin.students.empty_state"
        >
          <GraduationCap className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="font-display font-semibold text-foreground mb-1">
            কোনো শিক্ষার্থী নেই
          </p>
          <p className="text-sm text-muted-foreground">
            উপরের বোতাম দিয়ে শিক্ষার্থী যোগ করুন
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {(students ?? []).map((student: Student, idx: number) => (
            <div
              key={String(student.id)}
              data-ocid={`admin.students.item.${idx + 1}`}
            >
              {editingId === student.id ? (
                <StudentForm
                  initial={{
                    name: student.name,
                    schoolClass: student.schoolClass,
                    rollNumber: student.rollNumber,
                    dateOfBirth: student.dateOfBirth,
                    photoUrl: student.photoUrl,
                  }}
                  onSave={(input) => handleUpdate(student.id, input)}
                  onCancel={() => setEditingId(null)}
                  loading={updateMutation.isPending}
                />
              ) : (
                <div className="bg-card border border-border rounded-lg px-4 py-3 flex items-center gap-3 shadow-subtle">
                  {/* Photo thumbnail */}
                  <div className="flex-shrink-0">
                    {student.photoUrl ? (
                      <img
                        src={student.photoUrl}
                        alt={student.name}
                        className="w-8 h-8 rounded-full object-cover border border-border"
                        data-ocid={`admin.students.photo.${idx + 1}`}
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <GraduationCap className="w-4 h-4 text-primary" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-sm text-foreground">
                      {student.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      শ্রেণি: {student.schoolClass} | রোল:{" "}
                      {String(student.rollNumber)} | জন্ম: {student.dateOfBirth}
                    </p>
                  </div>
                  <div className="flex gap-1.5">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      aria-label="সম্পাদনা"
                      onClick={() => setEditingId(student.id)}
                      data-ocid={`admin.students.edit_button.${idx + 1}`}
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      aria-label="মুছুন"
                      onClick={() => handleDelete(student.id)}
                      data-ocid={`admin.students.delete_button.${idx + 1}`}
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
