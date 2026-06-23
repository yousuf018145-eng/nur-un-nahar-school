import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useNotices, useStudents, useTeachers } from "@/hooks/useSchool";
import { Link } from "@tanstack/react-router";
import { Bell, BookOpen, GraduationCap, Users } from "lucide-react";

function StatCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="bg-card border border-border rounded-lg p-5 flex items-center gap-4 shadow-subtle">
      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <div>
        <p className="text-2xl font-display font-bold text-foreground">
          {value}
        </p>
        <p className="text-sm text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}

export default function HomePage() {
  const { data: students, isLoading: studentsLoading } = useStudents();
  const { data: teachers, isLoading: teachersLoading } = useTeachers();
  const { data: notices, isLoading: noticesLoading } = useNotices();

  const recentNotices = (notices ?? []).slice(0, 4);

  return (
    <div data-ocid="home.page">
      {/* Hero section */}
      <section
        className="relative bg-primary text-primary-foreground overflow-hidden"
        data-ocid="home.hero.section"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('/assets/generated/school-hero.dim_1200x600.jpg')",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 py-16 md:py-24">
          <div className="max-w-2xl">
            <p className="text-primary-foreground/80 text-sm font-medium mb-2 uppercase tracking-wide">
              সরকারি প্রাথমিক বিদ্যালয়
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold leading-snug mb-4">
              স্বাগতম
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-2">
              মানসম্মত শিক্ষা, উজ্জ্বল ভবিষ্যৎ
            </p>
            <p className="text-primary-foreground/75 mb-8">
              বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয়ে আপনাকে স্বাগতম। আমরা শিশুদের মানসম্মত
              শিক্ষা প্রদানে প্রতিশ্রুতিবদ্ধ।
            </p>
            <Link
              to="/notices"
              className="inline-block bg-primary-foreground text-primary font-medium px-6 py-3 rounded-md hover:bg-primary-foreground/90 transition-smooth"
              data-ocid="home.hero.notices_cta"
            >
              সকল নোটিশ দেখুন
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section
        className="bg-muted/30 border-b border-border"
        data-ocid="home.stats.section"
      >
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {studentsLoading ? (
              <>
                <Skeleton className="h-24" />
                <Skeleton className="h-24" />
                <Skeleton className="h-24" />
              </>
            ) : (
              <>
                <StatCard
                  label="মোট শিক্ষার্থী"
                  value={students?.length ?? 0}
                  icon={GraduationCap}
                />
                <StatCard
                  label="মোট শিক্ষক"
                  value={teachers?.length ?? 0}
                  icon={Users}
                />
                <StatCard
                  label="মোট নোটিশ"
                  value={notices?.length ?? 0}
                  icon={Bell}
                />
              </>
            )}
          </div>
        </div>
      </section>

      {/* Notices */}
      <section className="bg-background py-10" data-ocid="home.notices.section">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-display font-bold text-foreground">
              নোটিশ বোর্ড
            </h2>
            <Link
              to="/notices"
              className="text-primary text-sm font-medium hover:underline transition-smooth"
              data-ocid="home.notices.view_all.link"
            >
              সকল নোটিশ দেখুন →
            </Link>
          </div>

          {noticesLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-28" />
              ))}
            </div>
          ) : recentNotices.length === 0 ? (
            <div
              className="text-center py-12 bg-muted/20 rounded-lg border border-border"
              data-ocid="home.notices.empty_state"
            >
              <Bell className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">কোনো নোটিশ নেই</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {recentNotices.map((notice, idx) => (
                <div
                  key={String(notice.id)}
                  className="bg-card border border-border rounded-lg p-4 shadow-subtle hover:border-primary/40 transition-smooth"
                  data-ocid={`home.notices.item.${idx + 1}`}
                >
                  <Badge
                    variant="outline"
                    className="border-primary text-primary text-xs mb-2"
                  >
                    বিজ্ঞপ্তি
                  </Badge>
                  <p className="text-xs text-muted-foreground mb-1">
                    {notice.date}
                  </p>
                  <p className="text-sm font-medium text-foreground line-clamp-2">
                    {notice.title}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Teachers & Students preview */}
      <section className="bg-muted/30 py-10" data-ocid="home.directory.section">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Teachers preview */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-display font-bold text-foreground">
                  শিক্ষক নির্দেশিকা
                </h2>
                <Link
                  to="/teachers"
                  className="text-primary text-sm font-medium hover:underline transition-smooth"
                  data-ocid="home.teachers.view_all.link"
                >
                  সকল দেখুন →
                </Link>
              </div>
              {teachersLoading ? (
                <div className="space-y-3">
                  <Skeleton className="h-16" />
                  <Skeleton className="h-16" />
                </div>
              ) : (teachers ?? []).length === 0 ? (
                <div
                  className="text-center py-8 bg-card rounded-lg border border-border"
                  data-ocid="home.teachers.empty_state"
                >
                  <Users className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">
                    কোনো শিক্ষক যোগ করা হয়নি
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {(teachers ?? []).slice(0, 3).map((teacher, idx) => (
                    <div
                      key={String(teacher.id)}
                      className="bg-card border border-border rounded-lg p-3 flex items-center gap-3 shadow-subtle"
                      data-ocid={`home.teachers.item.${idx + 1}`}
                    >
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Users className="w-5 h-5 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-sm text-foreground truncate">
                          {teacher.name}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {teacher.designation}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Students preview */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-display font-bold text-foreground">
                  শিক্ষার্থী নির্দেশিকা
                </h2>
                <Link
                  to="/students"
                  className="text-primary text-sm font-medium hover:underline transition-smooth"
                  data-ocid="home.students.view_all.link"
                >
                  সকল দেখুন →
                </Link>
              </div>
              {studentsLoading ? (
                <div className="space-y-3">
                  <Skeleton className="h-16" />
                  <Skeleton className="h-16" />
                </div>
              ) : (students ?? []).length === 0 ? (
                <div
                  className="text-center py-8 bg-card rounded-lg border border-border"
                  data-ocid="home.students.empty_state"
                >
                  <GraduationCap className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">
                    কোনো শিক্ষার্থী যোগ করা হয়নি
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {(students ?? []).slice(0, 4).map((student, idx) => (
                    <div
                      key={String(student.id)}
                      className="bg-card border border-border rounded-lg p-3 shadow-subtle"
                      data-ocid={`home.students.item.${idx + 1}`}
                    >
                      <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center mx-auto mb-2">
                        <BookOpen className="w-4 h-4 text-primary" />
                      </div>
                      <p className="text-xs font-medium text-foreground text-center truncate">
                        {student.name}
                      </p>
                      <p className="text-xs text-muted-foreground text-center">
                        শ্রেণি: {student.schoolClass} | রোল:{" "}
                        {String(student.rollNumber)}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
