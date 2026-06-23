import { Skeleton } from "@/components/ui/skeleton";
import { useNotices, useStudents, useTeachers } from "@/hooks/useSchool";
import { Link } from "@tanstack/react-router";
import { Bell, GraduationCap, TrendingUp, Users } from "lucide-react";

function DashCard({
  title,
  count,
  icon: Icon,
  to,
  loading,
}: {
  title: string;
  count: number;
  icon: React.ComponentType<{ className?: string }>;
  to: string;
  loading: boolean;
}) {
  return (
    <Link
      to={to}
      className="bg-card border border-border rounded-lg p-6 shadow-subtle hover:border-primary/50 hover:shadow-md transition-smooth block"
      data-ocid={`admin.dashboard.${to.split("/").pop()}.card`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <TrendingUp className="w-4 h-4 text-muted-foreground" />
      </div>
      {loading ? (
        <Skeleton className="h-8 w-16 mb-1" />
      ) : (
        <p className="text-3xl font-display font-bold text-foreground">
          {count}
        </p>
      )}
      <p className="text-sm text-muted-foreground mt-1">{title}</p>
    </Link>
  );
}

export default function AdminPage() {
  const { data: students, isLoading: sl } = useStudents();
  const { data: teachers, isLoading: tl } = useTeachers();
  const { data: notices, isLoading: nl } = useNotices();

  return (
    <div data-ocid="admin.dashboard.page">
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold text-foreground">
          ড্যাশবোর্ড
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয় — অ্যাডমিন প্যানেল
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <DashCard
          title="মোট শিক্ষার্থী"
          count={students?.length ?? 0}
          icon={GraduationCap}
          to="/admin/students"
          loading={sl}
        />
        <DashCard
          title="মোট শিক্ষক"
          count={teachers?.length ?? 0}
          icon={Users}
          to="/admin/teachers"
          loading={tl}
        />
        <DashCard
          title="মোট নোটিশ"
          count={notices?.length ?? 0}
          icon={Bell}
          to="/admin/notices"
          loading={nl}
        />
      </div>

      <div className="mt-8 bg-secondary/40 border border-border rounded-lg p-5">
        <h2 className="font-display font-semibold text-foreground mb-2">
          দ্রুত নির্দেশিকা
        </h2>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>• বাম পাশের মেনু থেকে বিভাগ নির্বাচন করুন</li>
          <li>• শিক্ষার্থী, শিক্ষক ও নোটিশ যোগ, সম্পাদনা ও মুছে ফেলা যাবে</li>
          <li>• সকল পরিবর্তন তাৎক্ষণিকভাবে পাবলিক সাইটে দেখা যাবে</li>
        </ul>
      </div>
    </div>
  );
}
