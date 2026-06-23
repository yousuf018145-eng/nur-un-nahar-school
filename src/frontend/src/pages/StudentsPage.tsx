import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useStudents } from "@/hooks/useSchool";
import { BookOpen, GraduationCap, Search } from "lucide-react";
import { useState } from "react";

const CLASSES = ["সব", "১ম", "২য়", "৩য়", "৪র্থ", "৫ম"];
const CLASS_VALUES: Record<string, string> = {
  সব: "",
  "১ম": "1",
  "২য়": "2",
  "৩য়": "3",
  "৪র্থ": "4",
  "৫ম": "5",
};

export default function StudentsPage() {
  const [selectedClass, setSelectedClass] = useState<string>("");
  const [search, setSearch] = useState("");

  const { data: students, isLoading } = useStudents(selectedClass || undefined);

  const filtered = (students ?? []).filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8" data-ocid="students.page">
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold text-foreground mb-1">
          শিক্ষার্থী তালিকা
        </h1>
        <p className="text-muted-foreground text-sm">
          বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয়ের সকল শিক্ষার্থী
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="নাম দিয়ে খুঁজুন..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            data-ocid="students.search_input"
          />
        </div>
        <div className="flex gap-2 flex-wrap" data-ocid="students.class_filter">
          {CLASSES.map((cls) => (
            <button
              key={cls}
              type="button"
              onClick={() => setSelectedClass(CLASS_VALUES[cls])}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-smooth ${
                selectedClass === CLASS_VALUES[cls]
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground hover:bg-primary/10"
              }`}
              data-ocid={`students.filter.${cls}.tab`}
            >
              {cls}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="text-center py-16 bg-muted/20 rounded-lg border border-border"
          data-ocid="students.empty_state"
        >
          <GraduationCap className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-lg font-display font-semibold text-foreground mb-1">
            কোনো শিক্ষার্থী পাওয়া যায়নি
          </p>
          <p className="text-sm text-muted-foreground">
            {search ? "ভিন্ন নামে অনুসন্ধান করুন" : "এখনো কোনো শিক্ষার্থী যোগ করা হয়নি"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((student, idx) => (
            <div
              key={String(student.id)}
              className="bg-card border border-border rounded-lg p-4 shadow-subtle hover:border-primary/40 transition-smooth"
              data-ocid={`students.item.${idx + 1}`}
            >
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-5 h-5 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-foreground truncate">
                    {student.name}
                  </p>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <Badge variant="secondary" className="text-xs">
                      শ্রেণি: {student.schoolClass}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      রোল: {String(student.rollNumber)}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    জন্ম: {student.dateOfBirth}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
