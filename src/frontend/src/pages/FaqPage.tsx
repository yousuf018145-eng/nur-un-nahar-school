import type { Faq } from "@/backend";
import { Skeleton } from "@/components/ui/skeleton";
import { useFaqs } from "@/hooks/useContent";
import { ChevronDown, HelpCircle } from "lucide-react";
import { useState } from "react";

function FaqItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: Faq;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className="bg-card border border-border rounded-lg overflow-hidden shadow-subtle"
      data-ocid={`faq.item.${index + 1}`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-muted/30 transition-smooth"
        data-ocid={`faq.toggle.${index + 1}`}
      >
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-xs font-bold text-primary">{index + 1}</span>
          </div>
          <span className="font-display font-semibold text-foreground text-base leading-snug">
            {faq.question}
          </span>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-muted-foreground flex-shrink-0 ml-3 transition-smooth ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>
      {isOpen && (
        <div className="px-5 pb-5 pt-0">
          <div className="ml-10 border-l-2 border-primary/30 pl-4">
            <p className="text-muted-foreground text-sm leading-loose whitespace-pre-wrap">
              {faq.answer}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function FaqPage() {
  const { data: faqs, isLoading } = useFaqs();
  const [openIndex, setOpenIndex] = useState<number>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <div data-ocid="faq.page">
      {/* Page header */}
      <section
        className="bg-primary text-primary-foreground py-10"
        data-ocid="faq.header.section"
      >
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <HelpCircle className="w-6 h-6" />
            <p className="text-sm font-medium opacity-80">
              বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয়
            </p>
          </div>
          <h1 className="text-3xl font-display font-bold">সচরাচর জিজ্ঞাসা</h1>
          <p className="mt-2 opacity-80 text-sm">প্রায়ই জিজ্ঞাসিত প্রশ্ন ও উত্তরসমূহ</p>
        </div>
      </section>

      {/* FAQ list */}
      <section className="bg-background py-10">
        <div className="max-w-4xl mx-auto px-4">
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-16" />
              ))}
            </div>
          ) : (faqs ?? []).length === 0 ? (
            <div
              className="text-center py-20 bg-muted/20 rounded-lg border border-border"
              data-ocid="faq.empty_state"
            >
              <HelpCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-lg font-display font-semibold text-foreground mb-1">
                কোনো প্রশ্ন পাওয়া যায়নি
              </p>
              <p className="text-sm text-muted-foreground">
                এখনো কোনো প্রশ্নোত্তর যোগ করা হয়নি।
              </p>
            </div>
          ) : (
            <div className="space-y-3" data-ocid="faq.list">
              {(faqs ?? []).map((faq, idx) => (
                <FaqItem
                  key={String(faq.id)}
                  faq={faq}
                  index={idx}
                  isOpen={openIndex === idx}
                  onToggle={() => toggleItem(idx)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
