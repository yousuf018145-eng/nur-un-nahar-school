import { IDCardPersonType } from "@/backend";
import type { IDCard } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useIDCards, useIssueIDCard } from "@/hooks/useAdmission";
import { useStaffMembers } from "@/hooks/useContent";
import { CreditCard, Printer, Search } from "lucide-react";
import { useMemo, useRef, useState } from "react";

const SCHOOL_NAME = "বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয়";

function IDCardPrint({
  name,
  role,
  title,
  cardNumber,
  issueDate,
  qrData,
}: {
  name: string;
  role: string;
  title: string;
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
            পদবি: <span className="text-foreground font-medium">{title}</span>
          </p>
          <p className="text-[10px] text-muted-foreground">
            ভূমিকা: <span className="text-foreground font-medium">{role}</span>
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
  role,
  title,
  onClose,
}: {
  card: IDCard;
  name: string;
  role: string;
  title: string;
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
      data-ocid="id_card_staff.dialog"
    >
      <div className="bg-card border border-border rounded-lg p-6 space-y-4 max-w-sm w-full mx-4">
        <h3 className="font-display font-bold text-lg text-foreground">
          আইডি কার্ড প্রিভিউ
        </h3>
        <div ref={printRef}>
          <IDCardPrint
            name={name}
            role={role}
            title={title}
            cardNumber={card.cardNumber}
            issueDate={card.issueDate}
            qrData={card.qrData}
          />
        </div>
        <div className="flex gap-2">
          <Button
            onClick={handlePrint}
            className="flex-1"
            data-ocid="id_card_staff.confirm_button"
          >
            <Printer className="w-4 h-4 mr-2" /> প্রিন্ট করুন
          </Button>
          <Button
            variant="outline"
            onClick={onClose}
            data-ocid="id_card_staff.close_button"
          >
            বন্ধ করুন
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function AdminIDCardsStaffPage() {
  const [search, setSearch] = useState("");
  const [printTarget, setPrintTarget] = useState<{
    card: IDCard;
    name: string;
    role: string;
    title: string;
  } | null>(null);

  const { data: staff = [], isLoading: staffLoading } = useStaffMembers();
  const { data: cards = [], isLoading: cardsLoading } = useIDCards(
    IDCardPersonType.staff,
  );
  const issueCard = useIssueIDCard();

  const cardMap = useMemo(() => {
    const map = new Map<string, IDCard>();
    for (const c of cards) map.set(c.personId.toString(), c);
    return map;
  }, [cards]);

  const filtered = useMemo(
    () =>
      staff.filter(
        (m) =>
          m.name.toLowerCase().includes(search.toLowerCase()) ||
          m.role.toLowerCase().includes(search.toLowerCase()),
      ),
    [staff, search],
  );

  function handleIssue(m: {
    id: bigint;
    name: string;
    role: string;
    title: string;
  }) {
    const today = new Date().toISOString().split("T")[0];
    issueCard.mutate({
      personId: m.id,
      personType: IDCardPersonType.staff,
      cardNumber: `STF-${m.id}`,
      issueDate: today,
      qrData: JSON.stringify({
        id: m.id.toString(),
        name: m.name,
        role: m.role,
        title: m.title,
        school: "Begum Nur Un Nahar Govt. Primary School",
      }),
    });
  }

  const isLoading = staffLoading || cardsLoading;

  return (
    <div className="space-y-6" data-ocid="id_card_staff.page">
      <div>
        <h1 className="font-display font-bold text-2xl text-foreground">
          কর্মচারী আইডি কার্ড
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Staff ID Cards</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="কর্মচারী খুঁজুন..."
          className="pl-9"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          data-ocid="id_card_staff.search_input"
        />
      </div>

      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="bg-muted/40 px-4 py-3 border-b border-border">
          <h2 className="font-semibold text-sm text-foreground">কর্মচারী তালিকা</h2>
        </div>
        {isLoading ? (
          <div
            className="p-4 space-y-2"
            data-ocid="id_card_staff.loading_state"
          >
            {Array.from({ length: 5 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholder
              <Skeleton key={i} className="h-14 w-full" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="p-8 text-center text-muted-foreground"
            data-ocid="id_card_staff.empty_state"
          >
            কোনো কর্মচারী পাওয়া যায়নি।
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {filtered.map((m, idx) => {
              const card = cardMap.get(m.id.toString());
              return (
                <li
                  key={m.id.toString()}
                  className="flex items-center justify-between px-4 py-3 gap-3"
                  data-ocid={`id_card_staff.item.${idx + 1}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <CreditCard className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="font-medium text-sm text-foreground truncate">
                        {m.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {m.role} | {m.title}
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
                              name: m.name,
                              role: m.role,
                              title: m.title,
                            })
                          }
                          data-ocid={`id_card_staff.print_button.${idx + 1}`}
                        >
                          <Printer className="w-3.5 h-3.5 mr-1" /> প্রিন্ট
                        </Button>
                      </>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => handleIssue(m)}
                        disabled={issueCard.isPending}
                        data-ocid={`id_card_staff.issue_button.${idx + 1}`}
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
          role={printTarget.role}
          title={printTarget.title}
          onClose={() => setPrintTarget(null)}
        />
      )}
    </div>
  );
}
