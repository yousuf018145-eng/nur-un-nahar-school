import { f as useLanguage, k as useNavigate, r as reactExports, C as CRED_TOKEN_KEY, m as CRED_USERNAME_KEY, l as CRED_ROLE_KEY, j as jsxRuntimeExports, o as getRoleLabel, p as getRoleLabelEn, L as Link } from "./index-ofIKMwah.js";
import { u as useActor, c as createActor } from "./backend-xriq1k0W.js";
function ProfilePage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { actor, isFetching } = useActor(createActor);
  const [profile, setProfile] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(true);
  const [error, setError] = reactExports.useState("");
  const [loggingOut, setLoggingOut] = reactExports.useState(false);
  const token = localStorage.getItem(CRED_TOKEN_KEY);
  const storedUsername = localStorage.getItem(CRED_USERNAME_KEY);
  reactExports.useEffect(() => {
    if (!token) {
      navigate({ to: "/login" });
      return;
    }
    if (!actor || isFetching) return;
    const authActor = actor;
    if (typeof authActor.getProfile === "function") {
      authActor.getProfile(token).then((p) => {
        if (p) {
          setProfile(p);
        } else {
          setError(
            t("প্রোফাইল তথ্য পাওয়া যায়নি।", "Profile information not found.")
          );
        }
      }).catch(
        () => setError(t("তথ্য লোড করতে সমস্যা হয়েছে।", "Failed to load profile."))
      ).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [actor, isFetching, token, navigate, t]);
  const handleLogout = async () => {
    if (!token) return;
    setLoggingOut(true);
    try {
      const authActor = actor;
      if (typeof authActor.logout === "function") {
        await authActor.logout(token);
      }
    } finally {
      localStorage.removeItem(CRED_TOKEN_KEY);
      localStorage.removeItem(CRED_ROLE_KEY);
      localStorage.removeItem(CRED_USERNAME_KEY);
      navigate({ to: "/" });
    }
  };
  const roleObj = (() => {
    const stored = localStorage.getItem(CRED_ROLE_KEY);
    if (!stored) return null;
    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  })();
  if (!token) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[70vh] flex items-center justify-center bg-background px-4 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "w-full max-w-md bg-card border border-border rounded-xl shadow-subtle p-8 space-y-6",
      "data-ocid": "profile.card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "svg",
            {
              viewBox: "0 0 24 24",
              className: "w-10 h-10 text-primary",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "1.5",
              "aria-label": "User icon",
              role: "img",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "7", r: "4" })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: t("আমার প্রোফাইল", "My Profile") })
        ] }),
        loading && !error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "text-center text-muted-foreground py-6",
            "data-ocid": "profile.loading_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-2" }),
              t("লোড হচ্ছে...", "Loading...")
            ]
          }
        ),
        error && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "bg-destructive/10 text-destructive rounded-lg p-3 text-sm text-center",
            "data-ocid": "profile.error_state",
            children: error
          }
        ),
        !loading && !error && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InfoRow,
            {
              label: t("ইউজারনেম", "Username"),
              value: (profile == null ? void 0 : profile.username) || storedUsername || t("অজানা", "Unknown")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InfoRow,
            {
              label: t("ইমেইল", "Email"),
              value: (profile == null ? void 0 : profile.email) || "—"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: t("ফোন", "Phone"), value: (profile == null ? void 0 : profile.phone) || "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InfoRow,
            {
              label: t("ভূমিকা", "Role"),
              value: (profile == null ? void 0 : profile.role) ? t(getRoleLabel(profile.role), getRoleLabelEn(profile.role)) : roleObj ? t(getRoleLabel(roleObj), getRoleLabelEn(roleObj)) : localStorage.getItem(CRED_ROLE_KEY) || "—"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-2 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: handleLogout,
              disabled: loggingOut,
              className: "w-full bg-destructive text-destructive-foreground hover:bg-destructive/90 px-6 py-3 rounded-md font-medium transition-smooth disabled:opacity-50",
              "data-ocid": "profile.logout_button",
              children: loggingOut ? t("লগআউট হচ্ছে...", "Logging out...") : t("লগআউট করুন", "Logout")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/",
              className: "block text-center text-sm text-muted-foreground hover:text-foreground transition-smooth",
              "data-ocid": "profile.home.link",
              children: [
                "← ",
                t("হোম পেজে ফিরুন", "Back to Home")
              ]
            }
          )
        ] })
      ]
    }
  ) });
}
function InfoRow({ label, value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 py-2 border-b border-border/50 last:border-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-muted-foreground min-w-0", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground font-medium text-right min-w-0 break-words", children: value })
  ] });
}
export {
  ProfilePage as default
};
