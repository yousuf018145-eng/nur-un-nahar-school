import type { StaffMember } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useStaffMembers } from "@/hooks/useContent";
import { Users } from "lucide-react";

const ROLE_LABELS: Record<string, string> = {
  chairman: "সভাপতি",
  president: "সভাপতি",
  director: "পরিচালক",
  teacher: "শিক্ষক",
  member: "সদস্য",
  officer: "কর্মকর্তা",
  staff: "কর্মচারী",
};

function roleLabel(role: string): string {
  const lower = role.toLowerCase();
  return ROLE_LABELS[lower] ?? role;
}

function StaffCard({ member, index }: { member: StaffMember; index: number }) {
  return (
    <div
      className="bg-card border border-border rounded-lg p-5 shadow-subtle hover:border-primary/40 hover:shadow-md transition-smooth flex flex-col items-center text-center"
      data-ocid={`staff.item.${index + 1}`}
    >
      {/* Avatar */}
      <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-primary/20 mb-4 flex-shrink-0">
        {member.photoUrl ? (
          <img
            src={member.photoUrl}
            alt={member.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-primary/10 flex items-center justify-center">
            <Users className="w-8 h-8 text-primary" />
          </div>
        )}
      </div>

      {/* Role badge */}
      <Badge
        variant="outline"
        className="border-primary text-primary text-xs mb-2"
      >
        {roleLabel(member.role)}
      </Badge>

      {/* Name */}
      <h3 className="font-display font-bold text-foreground text-base mb-0.5">
        {member.name}
      </h3>

      {/* Title */}
      {member.title && (
        <p className="text-sm text-muted-foreground mb-2">{member.title}</p>
      )}

      {/* Bio */}
      {member.bio && (
        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3 mt-1">
          {member.bio}
        </p>
      )}
    </div>
  );
}

export default function StaffPage() {
  const { data: staff, isLoading } = useStaffMembers();

  return (
    <div data-ocid="staff.page">
      {/* Page header */}
      <section
        className="bg-primary text-primary-foreground py-10"
        data-ocid="staff.header.section"
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-6 h-6" />
            <p className="text-sm font-medium opacity-80">
              বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয়
            </p>
          </div>
          <h1 className="text-3xl font-display font-bold">ব্যক্তিবর্গ</h1>
          <p className="mt-2 opacity-80 text-sm">
            বিদ্যালয়ের সভাপতি, পরিচালক ও কর্মকর্তাবৃন্দ
          </p>
        </div>
      </section>

      {/* Staff grid */}
      <section className="bg-background py-10">
        <div className="max-w-6xl mx-auto px-4">
          {isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Skeleton key={i} className="h-64 rounded-lg" />
              ))}
            </div>
          ) : (staff ?? []).length === 0 ? (
            <div
              className="text-center py-20 bg-muted/20 rounded-lg border border-border"
              data-ocid="staff.empty_state"
            >
              <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-lg font-display font-semibold text-foreground mb-1">
                কোনো তথ্য পাওয়া যায়নি
              </p>
              <p className="text-sm text-muted-foreground">
                এখনো কোনো ব্যক্তির তথ্য যোগ করা হয়নি।
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {(staff ?? []).map((member, idx) => (
                <StaffCard
                  key={String(member.id)}
                  member={member}
                  index={idx}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
