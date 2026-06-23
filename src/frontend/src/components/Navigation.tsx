import { useLanguage } from "@/contexts/LanguageContext";
import { CRED_TOKEN_KEY, CRED_USERNAME_KEY } from "@/services/credAuth";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { to: "/", labelBn: "হোম", labelEn: "Home" },
  { to: "/students", labelBn: "শিক্ষার্থী", labelEn: "Students" },
  { to: "/teachers", labelBn: "শিক্ষক", labelEn: "Teachers" },
  { to: "/notices", labelBn: "নোটিশ", labelEn: "Notices" },
  { to: "/articles", labelBn: "আর্টিকেল", labelEn: "Articles" },
  { to: "/gallery", labelBn: "ফটো গ্যালারী", labelEn: "Gallery" },
  { to: "/faq", labelBn: "সচরাচর জিজ্ঞাসা", labelEn: "FAQ" },
  { to: "/staff", labelBn: "ব্যক্তিবর্গ", labelEn: "Staff" },
  { to: "/admission", labelBn: "ভর্তি", labelEn: "Admission" },
] as const;

export default function Navigation() {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { lang, setLang, t } = useLanguage();
  const navigate = useNavigate();
  const [credUsername, setCredUsername] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem(CRED_TOKEN_KEY);
      const username = localStorage.getItem(CRED_USERNAME_KEY);
      setCredUsername(token ? username : null);
    };
    checkAuth();
    window.addEventListener("storage", checkAuth);
    return () => window.removeEventListener("storage", checkAuth);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem(CRED_TOKEN_KEY);
    localStorage.removeItem("credRole");
    localStorage.removeItem(CRED_USERNAME_KEY);
    setCredUsername(null);
    navigate({ to: "/" });
  };

  return (
    <nav className="bg-primary" data-ocid="main.nav">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between">
          <ul className="flex items-center gap-0 overflow-x-auto flex-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.to === "/"
                  ? currentPath === "/"
                  : currentPath.startsWith(item.to);
              const slug =
                item.to === "/" ? "home" : item.to.slice(1).replace(/\//g, "-");
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={`block px-4 py-3 text-sm font-medium transition-smooth whitespace-nowrap ${
                      isActive ? "nav-link-active" : "nav-link-inactive"
                    }`}
                    data-ocid={`main.nav.${slug}.link`}
                  >
                    {t(item.labelBn, item.labelEn)}
                  </Link>
                </li>
              );
            })}
          </ul>
          {credUsername ? (
            <div className="ml-2 flex items-center gap-2 flex-shrink-0">
              <Link
                to="/profile"
                className="px-3 py-1.5 text-sm font-medium rounded-md bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/25 transition-smooth whitespace-nowrap"
                data-ocid="main.nav.profile.link"
              >
                {credUsername}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="px-3 py-1.5 text-sm font-semibold rounded-md bg-destructive/80 text-primary-foreground hover:bg-destructive transition-smooth whitespace-nowrap"
                data-ocid="main.nav.logout.button"
              >
                {t("লগআউট", "Logout")}
              </button>
            </div>
          ) : (
            <div className="ml-2 flex items-center gap-1 flex-shrink-0">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-semibold rounded-md bg-primary-foreground text-primary hover:bg-primary-foreground/90 transition-smooth whitespace-nowrap"
                data-ocid="main.nav.login.link"
              >
                {t("লগইন", "Login")}
              </Link>
              <Link
                to="/signup"
                className="px-3 py-1.5 text-sm font-medium rounded-md bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/25 transition-smooth whitespace-nowrap"
                data-ocid="main.nav.signup.link"
              >
                {t("সাইনআপ", "Signup")}
              </Link>
            </div>
          )}
          <button
            type="button"
            onClick={() => setLang(lang === "bn" ? "en" : "bn")}
            className="ml-2 px-3 py-1.5 text-xs font-semibold rounded-md bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/25 transition-smooth whitespace-nowrap flex-shrink-0"
            data-ocid="main.lang_toggle"
            aria-label={
              lang === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"
            }
          >
            {lang === "bn" ? "EN" : "বাং"}
          </button>
        </div>
      </div>
    </nav>
  );
}
