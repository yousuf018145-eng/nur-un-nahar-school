import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useNotices } from "@/hooks/useSchool";
import { Bell, Calendar } from "lucide-react";

export default function NoticesPage() {
  const { data: notices, isLoading } = useNotices();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8" data-ocid="notices.page">
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold text-foreground mb-1">
          নোটিশ বোর্ড
        </h1>
        <p className="text-muted-foreground text-sm">সর্বশেষ বিজ্ঞপ্তি ও নোটিশ</p>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
      ) : (notices ?? []).length === 0 ? (
        <div
          className="text-center py-16 bg-muted/20 rounded-lg border border-border"
          data-ocid="notices.empty_state"
        >
          <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-lg font-display font-semibold text-foreground mb-1">
            কোনো নোটিশ নেই
          </p>
          <p className="text-sm text-muted-foreground">
            এখনো কোনো নোটিশ প্রকাশিত হয়নি
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {(notices ?? []).map((notice, idx) => (
            <div
              key={String(notice.id)}
              className="bg-card border border-border rounded-lg p-5 shadow-subtle hover:border-primary/40 transition-smooth"
              data-ocid={`notices.item.${idx + 1}`}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <Badge
                  variant="outline"
                  className="border-primary text-primary"
                >
                  বিজ্ঞপ্তি
                </Badge>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground flex-shrink-0">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{notice.date}</span>
                </div>
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">
                {notice.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                {notice.content}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
