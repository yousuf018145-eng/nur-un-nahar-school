import { useState, useEffect } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { logout, getPrincipalText } from "@/services/auth";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Bell,
  Image,
  HelpCircle,
  Layers,
  UserCircle,
  ClipboardCheck,
  Wallet,
  GraduationCap,
  ClipboardList,
  CreditCard,
  ChevronDown,
  ChevronRight,
  LogOut,
  Menu,
  X,
  School,
} from "lucide-react";

type NavItem = {
  label: string;
  path?: string;
  icon: React.ReactNode;
  children?: { label: string; path: string }[];
};

const navItems: NavItem[] = [
  { label: "Dashboard", path: "/", icon: <LayoutDashboard size={16} /> },
  { label: "Students", path: "/students", icon: <GraduationCap size={16} /> },
  { label: "Teachers", path: "/teachers", icon: <UserCircle size={16} /> },
  { label: "Staff", path: "/staff", icon: <Users size={16} /> },
  { label: "Notices", path: "/notices", icon: <Bell size={16} /> },
  { label: "Articles", path: "/articles", icon: <BookOpen size={16} /> },
  { label: "Slider", path: "/slider", icon: <Layers size={16} /> },
  { label: "Gallery", path: "/gallery", icon: <Image size={16} /> },
  { label: "FAQ", path: "/faq", icon: <HelpCircle size={16} /> },
  {
    label: "Attendance",
    icon: <ClipboardCheck size={16} />,
    children: [
      { label: "Students", path: "/attendance/students" },
      { label: "Teachers", path: "/attendance/teachers" },
      { label: "Staff", path: "/attendance/staff" },
    ],
  },
  {
    label: "Accounts",
    icon: <Wallet size={16} />,
    children: [
      { label: "Fee Payments", path: "/accounts/fees" },
      { label: "Salaries", path: "/accounts/salaries" },
      { label: "Donations", path: "/accounts/donations" },
      { label: "Daily Income", path: "/accounts/income" },
      { label: "Daily Expense", path: "/accounts/expense" },
      { label: "Annual Summary", path: "/accounts/annual" },
    ],
  },
  {
    label: "Exams",
    icon: <ClipboardList size={16} />,
    children: [
      { label: "Manage Exams", path: "/exams" },
      { label: "Results", path: "/exams/results" },
      { label: "Admit Cards", path: "/exams/admit-cards" },
      { label: "Seat Plans", path: "/exams/seat-plans" },
    ],
  },
  { label: "Admissions", path: "/admissions", icon: <ClipboardList size={16} /> },
  {
    label: "ID Cards",
    icon: <CreditCard size={16} />,
    children: [
      { label: "Students", path: "/id-cards/students" },
      { label: "Teachers", path: "/id-cards/teachers" },
      { label: "Staff", path: "/id-cards/staff" },
    ],
  },
  { label: "Users", path: "/users", icon: <Users size={16} /> },
];

type Props = { children: React.ReactNode };

export function AdminLayout({ children }: Props) {
  const location = useLocation();
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [principal, setPrincipal] = useState("");

  useEffect(() => {
    getPrincipalText().then(setPrincipal).catch(() => {});
  }, []);

  const toggleSection = (label: string) => {
    setOpenSections((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const isActive = (path: string) => location.pathname === path;
  const isChildActive = (children: { path: string }[]) =>
    children.some((c) => location.pathname === c.path);

  const handleLogout = async () => {
    await logout();
    window.location.reload();
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-foreground/20 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-30 w-64 flex-shrink-0 bg-sidebar text-sidebar-foreground flex flex-col transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Brand */}
        <div className="flex items-center gap-3 px-4 py-4 border-b border-sidebar-border">
          <div className="w-9 h-9 rounded-lg bg-sidebar-primary flex items-center justify-center">
            <School size={18} className="text-sidebar-primary-foreground" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold leading-tight truncate">Admin Panel</p>
            <p className="text-xs text-sidebar-foreground/60 truncate">Nur Un Nahar School</p>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden ml-auto p-1 rounded hover:bg-sidebar-accent"
            aria-label="Close sidebar"
          >
            <X size={16} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
          {navItems.map((item) => {
            if (item.path) {
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors ${
                    isActive(item.path)
                      ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                      : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
                  }`}
                  data-ocid={`admin.nav.${item.label.toLowerCase().replace(/\s+/g, "_")}`}
                >
                  {item.icon}
                  {item.label}
                </Link>
              );
            }

            const isOpen = openSections[item.label] || isChildActive(item.children ?? []);
            return (
              <div key={item.label}>
                <button
                  type="button"
                  onClick={() => toggleSection(item.label)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors ${
                    isChildActive(item.children ?? [])
                      ? "bg-sidebar-accent/60 text-sidebar-accent-foreground font-medium"
                      : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
                  }`}
                  data-ocid={`admin.nav.${item.label.toLowerCase().replace(/\s+/g, "_")}.toggle`}
                >
                  {item.icon}
                  <span className="flex-1 text-left">{item.label}</span>
                  {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </button>
                {isOpen && (
                  <div className="ml-6 mt-0.5 space-y-0.5">
                    {item.children?.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        onClick={() => setSidebarOpen(false)}
                        className={`flex items-center px-3 py-1.5 rounded-md text-sm transition-colors ${
                          isActive(child.path)
                            ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                            : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
                        }`}
                        data-ocid={`admin.nav.${child.label.toLowerCase().replace(/\s+/g, "_")}`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* User / Logout */}
        <div className="border-t border-sidebar-border p-3">
          <div className="text-xs text-sidebar-foreground/50 truncate px-2 mb-2">
            {principal ? `${principal.slice(0, 12)}...` : "Internet Identity"}
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground transition-colors"
            data-ocid="admin.logout_button"
          >
            <LogOut size={14} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-card border-b border-border px-4 h-14 flex items-center gap-3 flex-shrink-0">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-md hover:bg-muted"
            aria-label="Open menu"
          >
            <Menu size={18} />
          </button>
          <h1 className="text-sm font-semibold text-foreground">
            Begum Nur Un Nahar Govt Primary School
          </h1>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
