import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Banknote,
  BookOpen,
  BookOpenCheck,
  CalendarCheck2,
  CreditCard,
  FileBadge,
  FileBarChart2,
  FileCheck2,
  FileText,
  Gift,
  GraduationCap,
  HelpCircle,
  Image,
  Images,
  LogOut,
  Megaphone,
  SlidersHorizontal,
  TrendingDown,
  TrendingUp,
  UserCheck,
  UserSquare2,
  Users,
} from "lucide-react";

interface NavItem {
  to: string;
  label: string;
  icon: React.ElementType;
}

interface NavGroup {
  groupLabel: string;
  items: NavItem[];
}

type NavEntry = NavItem | NavGroup;

function isNavGroup(entry: NavEntry): entry is NavGroup {
  return "groupLabel" in entry;
}

const ADMIN_NAV: NavEntry[] = [
  { to: "/admin", label: "ড্যাশবোর্ড", icon: BookOpen },
  { to: "/admin/students", label: "শিক্ষার্থী", icon: GraduationCap },
  { to: "/admin/teachers", label: "শিক্ষক", icon: Users },
  { to: "/admin/staff", label: "ব্যক্তিবর্গ", icon: UserSquare2 },
  { to: "/admin/notices", label: "নোটিশ", icon: Megaphone },
  { to: "/admin/articles", label: "আর্টিকেল", icon: FileText },
  { to: "/admin/faq", label: "সচরাচর জিজ্ঞাসা", icon: HelpCircle },
  { to: "/admin/slider", label: "স্লাইডার", icon: SlidersHorizontal },
  { to: "/admin/gallery", label: "ফটো গ্যালারী", icon: Images },
  {
    groupLabel: "হাজিরা",
    items: [
      {
        to: "/admin/attendance/students",
        label: "শিক্ষার্থী",
        icon: CalendarCheck2,
      },
      { to: "/admin/attendance/teachers", label: "শিক্ষক", icon: UserCheck },
      { to: "/admin/attendance/staff", label: "কর্মচারী", icon: UserCheck },
    ],
  },
  {
    groupLabel: "হিসাব",
    items: [
      { to: "/admin/accounts/fees", label: "ফি প্রদান", icon: Banknote },
      { to: "/admin/accounts/salaries", label: "বেতন", icon: CreditCard },
      { to: "/admin/accounts/donations", label: "অনুদান", icon: Gift },
      { to: "/admin/accounts/income", label: "দৈনন্দিন আয়", icon: TrendingUp },
      {
        to: "/admin/accounts/expense",
        label: "দৈনন্দিন ব্যয়",
        icon: TrendingDown,
      },
      {
        to: "/admin/accounts/annual",
        label: "বার্ষিক রিপোর্ট",
        icon: FileBarChart2,
      },
    ],
  },
  {
    groupLabel: "পরীক্ষা",
    items: [
      { to: "/admin/exams", label: "পরীক্ষা তালিকা", icon: BookOpenCheck },
      { to: "/admin/exams/results", label: "ফলাফল", icon: FileCheck2 },
      { to: "/admin/exams/admit-cards", label: "প্রবেশ পত্র", icon: FileBadge },
      { to: "/admin/exams/seat-plans", label: "সিট প্ল্যান", icon: Image },
    ],
  },
  { to: "/admin/admissions", label: "ভর্তি আবেদন", icon: FileText },
  {
    groupLabel: "আইডি কার্ড",
    items: [
      { to: "/admin/id-cards/students", label: "শিক্ষার্থী", icon: GraduationCap },
      { to: "/admin/id-cards/teachers", label: "শিক্ষক", icon: Users },
      { to: "/admin/id-cards/staff", label: "কর্মচারী", icon: UserSquare2 },
    ],
  },
];

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const { clear, identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const handleLogout = () => {
    clear();
    queryClient.clear();
  };

  const principalShort = identity
    ? `${identity.getPrincipal().toString().slice(0, 12)}...`
    : "";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Admin top bar */}
      <header
        className="bg-primary text-primary-foreground shadow-subtle"
        data-ocid="admin.header"
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-base">
              বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয়
            </h1>
            <p className="text-xs text-primary-foreground/70">অ্যাডমিন প্যানেল</p>
          </div>
          <div className="flex items-center gap-3">
            {principalShort && (
              <span className="text-xs text-primary-foreground/70 hidden sm:block font-mono">
                {principalShort}
              </span>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              data-ocid="admin.logout_button"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary/80 bg-transparent"
            >
              <LogOut className="w-3.5 h-3.5 mr-1.5" />
              লগআউট
            </Button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 max-w-7xl mx-auto w-full">
        {/* Sidebar */}
        <aside
          className="w-56 bg-sidebar border-r border-sidebar-border flex-shrink-0"
          data-ocid="admin.sidebar"
        >
          <nav className="p-3">
            <Link
              to="/"
              className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground mb-4 px-2 py-1 transition-smooth"
              data-ocid="admin.back_to_public.link"
            >
              ← পাবলিক সাইট
            </Link>
            <ul className="space-y-0.5">
              {ADMIN_NAV.map((entry) => {
                if (isNavGroup(entry)) {
                  return (
                    <li key={entry.groupLabel}>
                      <p className="px-3 pt-3 pb-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        {entry.groupLabel}
                      </p>
                      <ul className="space-y-0.5">
                        {entry.items.map(({ to, label, icon: Icon }) => {
                          const isActive = currentPath.startsWith(to);
                          const slug = to
                            .replace(/\/admin\//, "")
                            .replace(/\//g, "-");
                          return (
                            <li key={to}>
                              <Link
                                to={to}
                                className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                                  isActive
                                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                                }`}
                                data-ocid={`admin.nav.${slug}.link`}
                              >
                                <Icon className="w-4 h-4" />
                                {label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </li>
                  );
                }
                const { to, label, icon: Icon } = entry;
                const isActive =
                  to === "/admin"
                    ? currentPath === "/admin"
                    : currentPath.startsWith(to);
                const slug =
                  to === "/admin"
                    ? "dashboard"
                    : to.replace(/\/admin\//, "").replace(/\//g, "-");
                return (
                  <li key={to}>
                    <Link
                      to={to}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                        isActive
                          ? "bg-sidebar-primary text-sidebar-primary-foreground"
                          : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                      }`}
                      data-ocid={`admin.nav.${slug}.link`}
                    >
                      <Icon className="w-4 h-4" />
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Main */}
        <main className="flex-1 p-6 bg-background">{children}</main>
      </div>

      <footer className="bg-muted/40 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 py-3 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-smooth"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
