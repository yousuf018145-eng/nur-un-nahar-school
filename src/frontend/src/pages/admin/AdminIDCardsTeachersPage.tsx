import { IDCardPersonType } from "@/backend";
import type { IDCard } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useIDCards, useIssueIDCard } from "@/hooks/useAdmission";
import { useTeachers } from "@/hooks/useSchool";
import { CreditCard, Printer, Search } from "lucide-react";
import { useMemo, useRef, useState } from "react";

const SCHOOL_NAME = "বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয়";

function IDCardPrint({
  name,
  designation,
  subject,
  cardNumber,
  issueDate,
  qrData,
}: {
  name: string;
  designation: string;
  subject: string;
  cardNumber: string;
  issueDate: string;
  qrData: string;
}) {
  return (
    <div className="w-[322px] h-[204px] border-2 border-border rounded-lg overflow-hidden bg-card flex flex-col">
      <div className="bg-primary text-primary-foreground px-3 py-1.5 text-center">
        <p className="text-[10px] font-bold leading-tight">{SCHOOL_NAME}</p>
        <p className="text-[8px] opacity-80">
          Begum Nur Un Nahar Govt. Primary School
        </p>
      </div>
      <div className="flex flex-1 p-2 gap-2">
        <div className="w-16 h-20 border-2 border-dashed border-border rounded flex-shrink-0 flex items-center justify-center bg-muted/40">
          <span className="text-[9px] text-muted-foreground text-center">
            Photo
          </span>
        </div>
        <div className="flex-1 space-y-0.5">
          <p className="text-xs font-bold text-foreground leading-tight">
            {name}
          </p>
          <p className="text-[10px] text-muted-foreground">
            পদবি:{" "}
            <span className="text-foreground font-medium">{designation}</span>
          </p>
          <p className="text-[10px] text-muted-foreground">
            বিষয়: <span className="text-foreground font-medium">{subject}</span>
          </p>
          <p className="text-[10px] text-muted-foreground">
            কার্ড নং:{" "}
            <span className="text-foreground font-medium">{cardNumber}</span>
          </p>
          <p className="text-[10px] text-muted-foreground">ইস্যু: {issueDate}</p>
        </div>
      </div>
      <div className="bg-muted/30 px-2 py-1 border-t border-border">
        <p className="text-[8px] text-muted-foreground truncate">
          QR: {qrData}
        </p>
      </div>
    </div>
  );
}

function PrintModal({
  card,
  name,
  designation,
  subject,
  onClose,
}: {
  card: IDCard;
  name: string;
  designation: string;
  subject: string;
  onClose: () => void;
}) {
  const printRef = useRef<HTMLDivElement>(null);
  function handlePrint() {
    const content = printRef.current?.innerHTML;
    if (!content) return;
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(
      `<html><head><title>ID Card</title><style>body{margin:0;display:flex;justify-content:center;align-items:center;min-height:100vh;background:#fff;}</style></head><body>${content}</body></html>`,
    );
    win.document.close();
    win.focus();
    win.print();
    win.close();
  }
  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      data-ocid="id_card_teachers.dialog"
    >
      <div className="bg-card border border-border rounded-lg p-6 space-y-4 max-w-sm w-full mx-4">
        <h3 className="font-display font-bold text-lg text-foreground">
          আইডি কার্ড প্রিভিউ
        </h3>
        <div ref={printRef}>
          <IDCardPrint
            name={name}
            designation={designation}
            subject={subject}
            cardNumber={card.cardNumber}
            issueDate={card.issueDate}
            qrData={card.qrData}
          />
        </div>
        <div className="flex gap-2">
          <Button
            onClick={handlePrint}
            className="flex-1"
            data-ocid="id_card_teachers.confirm_button"
          >
            <Printer className="w-4 h-4 mr-2" /> প্রিন্ট করুন
          </Button>
          <Button
            variant="outline"
            onClick={onClose}
            data-ocid="id_card_teachers.close_button"
          >
            বন্ধ করুন
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function AdminIDCardsTeachersPage() {
  const [search, setSearch] = useState("");
  const [printTarget, setPrintTarget] = useState<{
    card: IDCard;
    name: string;
    designation: string;
    subject: string;
  } | null>(null);

  const { data: teachers = [], isLoading: teachersLoading } = useTeachers();
  const { data: cards = [], isLoading: cardsLoading } = useIDCards(
    IDCardPersonType.teacher,
  );
  const issueCard = useIssueIDCard();

  const cardMap = useMemo(() => {
    const map = new Map<string, IDCard>();
    for (const c of cards) map.set(c.personId.toString(), c);
    return map;
  }, [cards]);

  const filtered = useMemo(
    () =>
      teachers.filter(
        (t) =>
          t.name.toLowerCase().includes(search.toLowerCase()) ||
          t.designation.toLowerCase().includes(search.toLowerCase()),
      ),
    [teachers, search],
  );

  function handleIssue(t: {
    id: bigint;
    name: string;
    designation: string;
    subject: string;
  }) {
    const today = new Date().toISOString().split("T")[0];
    issueCard.mutate({
      personId: t.id,
      personType: IDCardPersonType.teacher,
      cardNumber: `TCH-${t.id}`,
      issueDate: today,
      qrData: JSON.stringify({
        id: t.id.toString(),
        name: t.name,
        designation: t.designation,
        subject: t.subject,
        school: "Begum Nur Un Nahar Govt. Primary School",
      }),
    });
  }

  const isLoading = teachersLoading || cardsLoading;

  return (
    <div className="space-y-6" data-ocid="id_card_teachers.page">
      <div>
        <h1 className="font-display font-bold text-2xl text-foreground">
          শিক্ষক আইডি কার্ড
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Teacher ID Cards</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="শিক্ষক খুঁজুন..."
          className="pl-9"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          data-ocid="id_card_teachers.search_input"
        />
      </div>

      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="bg-muted/40 px-4 py-3 border-b border-border">
          <h2 className="font-semibold text-sm text-foreground">শিক্ষক তালিকা</h2>
        </div>
        {isLoading ? (
          <div
            className="p-4 space-y-2"
            data-ocid="id_card_teachers.loading_state"
          >
            {Array.from({ length: 5 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholder
              <Skeleton key={i} className="h-14 w-full" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="p-8 text-center text-muted-foreground"
            data-ocid="id_card_teachers.empty_state"
          >
            কোনো শিক্ষক পাওয়া যায়নি।
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {filtered.map((t, idx) => {
              const card = cardMap.get(t.id.toString());
              return (
                <li
                  key={t.id.toString()}
                  className="flex items-center justify-between px-4 py-3 gap-3"
                  data-ocid={`id_card_teachers.item.${idx + 1}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <CreditCard className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="font-medium text-sm text-foreground truncate">
                        {t.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {t.designation} | {t.subject}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {card ? (
                      <>
                        <Badge
                          variant="default"
                          className="text-xs hidden sm:inline-flex"
                        >
                          {card.cardNumber}
                        </Badge>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            setPrintTarget({
                              card,
                              name: t.name,
                              designation: t.designation,
                              subject: t.subject,
                            })
                          }
                          data-ocid={`id_card_teachers.print_button.${idx + 1}`}
                        >
                          <Printer className="w-3.5 h-3.5 mr-1" /> প্রিন্ট
                        </Button>
                      </>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => handleIssue(t)}
                        disabled={issueCard.isPending}
                        data-ocid={`id_card_teachers.issue_button.${idx + 1}`}
                      >
                        <CreditCard className="w-3.5 h-3.5 mr-1" /> কার্ড ইস্যু
                      </Button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {printTarget && (
        <PrintModal
          card={printTarget.card}
          name={printTarget.name}
          designation={printTarget.designation}
          subject={printTarget.subject}
          onClose={() => setPrintTarget(null)}
        />
      )}
    </div>
  );
}
