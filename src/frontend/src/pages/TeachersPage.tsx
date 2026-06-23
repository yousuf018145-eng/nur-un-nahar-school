import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useTeachers } from "@/hooks/useSchool";
import { Phone, Users } from "lucide-react";

export default function TeachersPage() {
  const { data: teachers, isLoading } = useTeachers();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8" data-ocid="teachers.page">
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold text-foreground mb-1">
          শিক্ষক মণ্ডলী
        </h1>
        <p className="text-muted-foreground text-sm">
          বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয়ের সকল শিক্ষক
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-40" />
          ))}
        </div>
      ) : (teachers ?? []).length === 0 ? (
        <div
          className="text-center py-16 bg-muted/20 rounded-lg border border-border"
          data-ocid="teachers.empty_state"
        >
          <Users className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-lg font-display font-semibold text-foreground mb-1">
            কোনো শিক্ষক পাওয়া যায়নি
          </p>
          <p className="text-sm text-muted-foreground">
            এখনো কোনো শিক্ষক যোগ করা হয়নি
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {(teachers ?? []).map((teacher, idx) => (
            <div
              key={String(teacher.id)}
              className="bg-card border border-border rounded-lg p-5 shadow-subtle hover:border-primary/40 transition-smooth"
              data-ocid={`teachers.item.${idx + 1}`}
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Users className="w-7 h-7 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-display font-semibold text-foreground">
                    {teacher.name}
                  </p>
                  <Badge className="mt-1 text-xs" variant="secondary">
                    {teacher.designation}
                  </Badge>
                  <p className="text-sm text-muted-foreground mt-1">
                    {teacher.subject}
                  </p>
                  {teacher.contact && (
                    <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                      <Phone className="w-3 h-3" />
                      <span>{teacher.contact}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
