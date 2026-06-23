import type { AdmissionApplication } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdmissionApplications } from "@/hooks/useAdmission";
import { Download, FileText, Search } from "lucide-react";
import { useRef, useState } from "react";

function formatDate(ts: bigint): string {
  const ms = Number(ts / 1000000n);
  return new Date(ms).toLocaleDateString("bn-BD", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function ApplicationRow({
  app,
  index,
}: { app: AdmissionApplication; index: number }) {
  const studentId =
    app.studentId !== undefined ? `#${app.studentId.toString()}` : "—";
  return (
    <tr
      className="border-b border-border hover:bg-muted/30 transition-colors"
      data-ocid={`admissions.item.${index}`}
    >
      <td className="px-4 py-3 text-sm text-muted-foreground">
        {formatDate(app.submittedAt)}
      </td>
      <td className="px-4 py-3 text-sm font-medium text-foreground">
        {app.studentName}
      </td>
      <td className="px-4 py-3 text-sm text-foreground">{app.fatherName}</td>
      <td className="px-4 py-3">
        <Badge variant="secondary" className="text-xs">
          {app.schoolClass}
        </Badge>
      </td>
      <td className="px-4 py-3 text-sm text-muted-foreground">{app.phone}</td>
      <td className="px-4 py-3 text-sm font-semibold text-primary">
        {studentId}
      </td>
    </tr>
  );
}

export default function AdminAdmissionsPage() {
  const { data: applications, isLoading, isError } = useAdmissionApplications();
  const [search, setSearch] = useState("");
  const printRef = useRef<HTMLDivElement>(null);

  const filtered = (applications ?? []).filter(
    (a) =>
      a.studentName.toLowerCase().includes(search.toLowerCase()) ||
      a.fatherName.toLowerCase().includes(search.toLowerCase()) ||
      a.schoolClass.toLowerCase().includes(search.toLowerCase()) ||
      a.phone.includes(search),
  );

  const handlePrint = () => {
    const content = printRef.current;
    if (!content) return;
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    printWindow.document.write(`
      <html><head><title>ভর্তি আবেদন তালিকা</title>
      <style>
        body { font-family: sans-serif; font-size: 13px; margin: 20px; }
        h2 { text-align: center; margin-bottom: 4px; }
        p { text-align: center; color: #666; margin-bottom: 16px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #ddd; padding: 8px 10px; text-align: left; }
        th { background: #f5f5f5; font-weight: 600; }
      </style></head><body>
      <h2>বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয়</h2>
      <p>ভর্তি আবেদন তালিকা</p>
      ${content.innerHTML}
      </body></html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="space-y-5" data-ocid="admissions.page">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl text-foreground">
              ভর্তি আবেদন
            </h1>
            <p className="text-sm text-muted-foreground">
              মোট {filtered.length}টি আবেদন
            </p>
          </div>
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={handlePrint}
          className="gap-2"
          data-ocid="admissions.print_button"
        >
          <Download className="w-4 h-4" />
          প্রিন্ট করুন
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="নাম, পিতার নাম, শ্রেণি বা ফোন দিয়ে খুঁজুন..."
          className="flex h-10 w-full rounded-md border border-input bg-background pl-10 pr-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          data-ocid="admissions.search_input"
        />
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl shadow-subtle overflow-hidden">
        {isLoading ? (
          <div className="p-6 space-y-3" data-ocid="admissions.loading_state">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-10 w-full" />
            ))}
          </div>
        ) : isError ? (
          <div className="p-12 text-center" data-ocid="admissions.error_state">
            <p className="text-destructive text-sm">তথ্য লোড করতে সমস্যা হয়েছে।</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center" data-ocid="admissions.empty_state">
            <FileText className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground text-sm">
              {search
                ? "কোনো ফলাফল পাওয়া যায়নি।"
                : "এখনো কোনো ভর্তি আবেদন জমা পড়েনি।"}
            </p>
          </div>
        ) : (
          <div ref={printRef} className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="bg-muted/50 border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    আবেদনের তারিখ
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    শিক্ষার্থীর নাম
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    পিতার নাম
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    শ্রেণি
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    ফোন
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    শিক্ষার্থী আইডি
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((app, i) => (
                  <ApplicationRow
                    key={app.id.toString()}
                    app={app}
                    index={i + 1}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
