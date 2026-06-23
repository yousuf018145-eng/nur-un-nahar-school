import { useStudents, useTeachers } from "@/hooks/useSchool";
import { useNotices } from "@/hooks/useSchool";
import { useAdmissionApplications } from "@/hooks/useAdmission";
import {
  GraduationCap,
  UserCircle,
  Bell,
  ClipboardList,
} from "lucide-react";

type StatCardProps = {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  color: string;
  ocid: string;
};

function StatCard({ icon, label, value, color, ocid }: StatCardProps) {
  return (
    <div
      className="bg-card border border-border rounded-xl p-5 flex items-center gap-4"
      data-ocid={ocid}
    >
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold text-foreground">{value}</p>
        <p className="text-sm text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { data: students = [], isLoading: loadingStudents } = useStudents();
  const { data: teachers = [], isLoading: loadingTeachers } = useTeachers();
  const { data: notices = [], isLoading: loadingNotices } = useNotices();
  const { data: admissions = [], isLoading: loadingAdmissions } = useAdmissionApplications();

  const loading = loadingStudents || loadingTeachers || loadingNotices || loadingAdmissions;

  return (
    <div data-ocid="dashboard.page">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground">Dashboard</h2>
        <p className="text-muted-foreground text-sm mt-1">
          Overview of Begum Nur Un Nahar Govt Primary School
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-card border border-border rounded-xl p-5 h-24 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            icon={<GraduationCap size={22} className="text-primary" />}
            label="Total Students"
            value={students.length}
            color="bg-primary/10"
            ocid="dashboard.students.card"
          />
          <StatCard
            icon={<UserCircle size={22} className="text-accent" />}
            label="Total Teachers"
            value={teachers.length}
            color="bg-accent/10"
            ocid="dashboard.teachers.card"
          />
          <StatCard
            icon={<Bell size={22} className="text-secondary-foreground" />}
            label="Total Notices"
            value={notices.length}
            color="bg-secondary"
            ocid="dashboard.notices.card"
          />
          <StatCard
            icon={<ClipboardList size={22} className="text-primary" />}
            label="Recent Admissions"
            value={admissions.length}
            color="bg-muted"
            ocid="dashboard.admissions.card"
          />
        </div>
      )}

      {/* Quick links */}
      <div className="mt-8">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {[
            { label: "Add Student", href: "/students" },
            { label: "Post Notice", href: "/notices" },
            { label: "Record Attendance", href: "/attendance/students" },
            { label: "Enter Results", href: "/exams/results" },
            { label: "Fee Payments", href: "/accounts/fees" },
            { label: "View Admissions", href: "/admissions" },
            { label: "Issue ID Cards", href: "/id-cards/students" },
            { label: "Manage Users", href: "/users" },
          ].map((action) => (
            <a
              key={action.href}
              href={action.href}
              className="bg-muted/60 hover:bg-muted border border-border rounded-lg px-4 py-3 text-sm font-medium text-foreground transition-colors"
              data-ocid={`dashboard.quick.${action.label.toLowerCase().replace(/\s+/g, "_")}`}
            >
              {action.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
