import type { AdmissionApplicationInput } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSubmitAdmission } from "@/hooks/useAdmission";
import { CheckCircle2, School } from "lucide-react";
import { useState } from "react";

const CLASSES = [
  { value: "শিশু", label: "শিশু শ্রেণি / Nursery" },
  { value: "প্রথম", label: "প্রথম শ্রেণি / Class 1" },
  { value: "দ্বিতীয়", label: "দ্বিতীয় শ্রেণি / Class 2" },
  { value: "তৃতীয়", label: "তৃতীয় শ্রেণি / Class 3" },
  { value: "চতুর্থ", label: "চতুর্থ শ্রেণি / Class 4" },
  { value: "পঞ্চম", label: "পঞ্চম শ্রেণি / Class 5" },
];

export default function AdmissionFormPage() {
  const { t } = useLanguage();
  const submitMutation = useSubmitAdmission();

  const [form, setForm] = useState<AdmissionApplicationInput>({
    studentName: "",
    fatherName: "",
    motherName: "",
    dateOfBirth: "",
    address: "",
    schoolClass: "",
    phone: "",
  });

  const handleChange = (
    field: keyof AdmissionApplicationInput,
    value: string,
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitMutation.mutate(form);
  };

  if (submitMutation.isSuccess && submitMutation.data) {
    const app = submitMutation.data;
    const studentId =
      app.studentId !== undefined
        ? app.studentId.toString()
        : app.id.toString();
    return (
      <div
        className="max-w-2xl mx-auto px-4 py-12"
        data-ocid="admission.success_state"
      >
        <div className="bg-card border border-border rounded-xl shadow-subtle p-8 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>
          <div>
            <h2 className="font-display font-bold text-2xl text-foreground mb-2">
              {t("আবেদন সফল হয়েছে!", "Application Submitted!")}
            </h2>
            <p className="text-muted-foreground">
              {t(
                "আপনার ভর্তি আবেদন সফলভাবে জমা হয়েছে।",
                "Your admission application has been submitted successfully.",
              )}
            </p>
          </div>
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-5 space-y-3 text-left">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                {t("শিক্ষার্থীর নাম", "Student Name")}
              </span>
              <span className="font-medium text-foreground">
                {app.studentName}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                {t("শ্রেণি", "Class")}
              </span>
              <Badge variant="secondary">{app.schoolClass}</Badge>
            </div>
            <div className="flex justify-between items-center border-t border-border pt-3">
              <span className="text-sm font-semibold text-foreground">
                {t("শিক্ষার্থী আইডি", "Student ID")}
              </span>
              <span className="font-bold text-primary text-lg">
                #{studentId}
              </span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            {t(
              "এই আইডি নম্বরটি সংরক্ষণ করুন। ভর্তি সংক্রান্ত যেকোনো যোগাযোগে এটি প্রয়োজন হবে।",
              "Please save this ID number. You will need it for any admission-related correspondence.",
            )}
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={() => submitMutation.reset()}
            data-ocid="admission.submit_another_button"
          >
            {t("আরেকটি আবেদন করুন", "Submit Another Application")}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8" data-ocid="admission.page">
      {/* Header Card */}
      <div className="bg-card border border-border rounded-xl shadow-subtle p-6 mb-6 text-center">
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <School className="w-6 h-6 text-primary" />
          </div>
          <div className="text-left">
            <h1 className="font-display font-bold text-lg text-foreground leading-tight">
              {t(
                "বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয়",
                "Begum Nur Un Nahar Govt. Primary School",
              )}
            </h1>
            <p className="text-xs text-muted-foreground">
              {t(
                "১৮৫ নং | পূর্ব পোলমগরা, মীরসরাই, চট্টগ্রাম",
                "No. 185 | East Polmogra, Mirsarai, Chittagong",
              )}
            </p>
          </div>
        </div>
        <div className="border-t border-border pt-4">
          <h2 className="font-display font-bold text-xl text-foreground">
            {t("অনলাইন ভর্তি আবেদন ফরম", "Online Admission Application Form")}
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            {t(
              "সকল তারকাচিহ্নিত (*) তথ্য পূরণ করা আবশ্যক",
              "All fields marked with (*) are required",
            )}
          </p>
        </div>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-card border border-border rounded-xl shadow-subtle p-6 space-y-5"
        data-ocid="admission.form"
      >
        {/* Student Name */}
        <div className="space-y-1.5">
          <Label htmlFor="studentName" className="text-sm font-medium">
            {t("শিক্ষার্থীর নাম", "Student Name")}{" "}
            <span className="text-destructive">*</span>
          </Label>
          <Input
            id="studentName"
            required
            value={form.studentName}
            onChange={(e) => handleChange("studentName", e.target.value)}
            placeholder={t("শিক্ষার্থীর পুরো নাম লিখুন", "Enter student's full name")}
            data-ocid="admission.student_name.input"
          />
        </div>

        {/* Father & Mother Name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="fatherName" className="text-sm font-medium">
              {t("পিতার নাম", "Father's Name")}{" "}
              <span className="text-destructive">*</span>
            </Label>
            <Input
              id="fatherName"
              required
              value={form.fatherName}
              onChange={(e) => handleChange("fatherName", e.target.value)}
              placeholder={t("পিতার নাম লিখুন", "Enter father's name")}
              data-ocid="admission.father_name.input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="motherName" className="text-sm font-medium">
              {t("মাতার নাম", "Mother's Name")}{" "}
              <span className="text-destructive">*</span>
            </Label>
            <Input
              id="motherName"
              required
              value={form.motherName}
              onChange={(e) => handleChange("motherName", e.target.value)}
              placeholder={t("মাতার নাম লিখুন", "Enter mother's name")}
              data-ocid="admission.mother_name.input"
            />
          </div>
        </div>

        {/* DOB & Class */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="dateOfBirth" className="text-sm font-medium">
              {t("জন্ম তারিখ", "Date of Birth")}{" "}
              <span className="text-destructive">*</span>
            </Label>
            <Input
              id="dateOfBirth"
              type="date"
              required
              value={form.dateOfBirth}
              onChange={(e) => handleChange("dateOfBirth", e.target.value)}
              data-ocid="admission.dob.input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="schoolClass" className="text-sm font-medium">
              {t("শ্রেণি", "Desired Class")}{" "}
              <span className="text-destructive">*</span>
            </Label>
            <select
              id="schoolClass"
              required
              value={form.schoolClass}
              onChange={(e) => handleChange("schoolClass", e.target.value)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              data-ocid="admission.class.select"
            >
              <option value="">{t("শ্রেণি বেছে নিন", "Select class")}</option>
              {CLASSES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <Label htmlFor="phone" className="text-sm font-medium">
            {t("ফোন নম্বর", "Phone Number")}{" "}
            <span className="text-destructive">*</span>
          </Label>
          <Input
            id="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder={t("অভিভাবকের ফোন নম্বর", "Guardian's phone number")}
            data-ocid="admission.phone.input"
          />
        </div>

        {/* Address */}
        <div className="space-y-1.5">
          <Label htmlFor="address" className="text-sm font-medium">
            {t("বর্তমান ঠিকানা", "Current Address")}{" "}
            <span className="text-destructive">*</span>
          </Label>
          <textarea
            id="address"
            required
            rows={3}
            value={form.address}
            onChange={(e) => handleChange("address", e.target.value)}
            placeholder={t("সম্পূর্ণ ঠিকানা লিখুন", "Enter full address")}
            className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 resize-none"
            data-ocid="admission.address.textarea"
          />
        </div>

        {submitMutation.isError && (
          <div
            className="bg-destructive/10 border border-destructive/20 rounded-md p-3 text-sm text-destructive"
            data-ocid="admission.error_state"
          >
            {t(
              "আবেদন জমা দিতে সমস্যা হয়েছে। আবার চেষ্টা করুন।",
              "Failed to submit application. Please try again.",
            )}
          </div>
        )}

        <Button
          type="submit"
          className="w-full"
          disabled={submitMutation.isPending}
          data-ocid="admission.submit_button"
        >
          {submitMutation.isPending
            ? t("জমা হচ্ছে...", "Submitting...")
            : t(
                "আবেদন জমা দিন / Submit Application",
                "Submit Application / আবেদন জমা দিন",
              )}
        </Button>
      </form>
    </div>
  );
}
