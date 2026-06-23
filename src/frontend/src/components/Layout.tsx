import { useLanguage } from "@/contexts/LanguageContext";
import Navigation from "./Navigation";
import SchoolHeader from "./SchoolHeader";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header>
        <SchoolHeader />
        <Navigation />
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-primary text-primary-foreground mt-auto">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-display font-semibold text-base mb-2">
                {t(
                  "বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয়",
                  "Begum Nur Un Nahar Govt. Primary School",
                )}
              </h3>
              <p className="text-sm text-primary-foreground/80">
                {t("১৮৫ নং | স্থাপিত: ২০০২ ইং", "No. 185 | Est. 2002")}
              </p>
              <p className="text-sm text-primary-foreground/80">
                {t(
                  "পূর্ব পোলমগরা, মীরসরাই, চট্টগ্রাম",
                  "East Polmogra, Mirsarai, Chittagong",
                )}
              </p>
            </div>
            <div className="md:text-right">
              <p className="text-sm text-primary-foreground/70">
                © {new Date().getFullYear()}. Built with love using{" "}
                <a
                  href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-primary-foreground transition-smooth"
                >
                  caffeine.ai
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
