import { createActor } from "@/backend";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  CRED_ROLE_KEY,
  CRED_TOKEN_KEY,
  CRED_USERNAME_KEY,
  type CredRole,
  type UserProfile,
  getRoleLabel,
  getRoleLabelEn,
} from "@/services/credAuth";
import { useActor } from "@caffeineai/core-infrastructure";
import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

type ActorWithAuth = {
  getProfile?: (token: string) => Promise<UserProfile | null>;
  logout?: (token: string) => Promise<{ Ok: string } | { Err: string }>;
};

export default function ProfilePage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { actor, isFetching } = useActor(createActor);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  const token = localStorage.getItem(CRED_TOKEN_KEY);
  const storedUsername = localStorage.getItem(CRED_USERNAME_KEY);

  useEffect(() => {
    if (!token) {
      navigate({ to: "/login" });
      return;
    }
    if (!actor || isFetching) return;

    const authActor = actor as unknown as ActorWithAuth;
    if (typeof authActor.getProfile === "function") {
      authActor
        .getProfile(token)
        .then((p) => {
          if (p) {
            setProfile(p);
          } else {
            setError(
              t("প্রোফাইল তথ্য পাওয়া যায়নি।", "Profile information not found."),
            );
          }
        })
        .catch(() =>
          setError(t("তথ্য লোড করতে সমস্যা হয়েছে।", "Failed to load profile.")),
        )
        .finally(() => setLoading(false));
    } else {
      // Fallback: show stored data
      setLoading(false);
    }
  }, [actor, isFetching, token, navigate, t]);

  const handleLogout = async () => {
    if (!token) return;
    setLoggingOut(true);
    try {
      const authActor = actor as unknown as ActorWithAuth;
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

  const roleObj: CredRole | null = (() => {
    const stored = localStorage.getItem(CRED_ROLE_KEY);
    if (!stored) return null;
    try {
      return JSON.parse(stored) as CredRole;
    } catch {
      return null;
    }
  })();

  if (!token) return null;

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-background px-4 py-12">
      <div
        className="w-full max-w-md bg-card border border-border rounded-xl shadow-subtle p-8 space-y-6"
        data-ocid="profile.card"
      >
        {/* Avatar */}
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
            <svg
              viewBox="0 0 24 24"
              className="w-10 h-10 text-primary"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-label="User icon"
              role="img"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            {t("আমার প্রোফাইল", "My Profile")}
          </h1>
        </div>

        {loading && !error && (
          <div
            className="text-center text-muted-foreground py-6"
            data-ocid="profile.loading_state"
          >
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            {t("লোড হচ্ছে...", "Loading...")}
          </div>
        )}

        {error && (
          <div
            className="bg-destructive/10 text-destructive rounded-lg p-3 text-sm text-center"
            data-ocid="profile.error_state"
          >
            {error}
          </div>
        )}

        {!loading && !error && (
          <div className="space-y-4">
            <InfoRow
              label={t("ইউজারনেম", "Username")}
              value={profile?.username || storedUsername || t("অজানা", "Unknown")}
            />
            <InfoRow
              label={t("ইমেইল", "Email")}
              value={profile?.email || "—"}
            />
            <InfoRow label={t("ফোন", "Phone")} value={profile?.phone || "—"} />
            <InfoRow
              label={t("ভূমিকা", "Role")}
              value={
                profile?.role
                  ? t(getRoleLabel(profile.role), getRoleLabelEn(profile.role))
                  : roleObj
                    ? t(getRoleLabel(roleObj), getRoleLabelEn(roleObj))
                    : localStorage.getItem(CRED_ROLE_KEY) || "—"
              }
            />
          </div>
        )}

        <div className="pt-2 space-y-3">
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full bg-destructive text-destructive-foreground hover:bg-destructive/90 px-6 py-3 rounded-md font-medium transition-smooth disabled:opacity-50"
            data-ocid="profile.logout_button"
          >
            {loggingOut
              ? t("লগআউট হচ্ছে...", "Logging out...")
              : t("লগআউট করুন", "Logout")}
          </button>

          <Link
            to="/"
            className="block text-center text-sm text-muted-foreground hover:text-foreground transition-smooth"
            data-ocid="profile.home.link"
          >
            ← {t("হোম পেজে ফিরুন", "Back to Home")}
          </Link>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2 border-b border-border/50 last:border-0">
      <span className="text-sm font-medium text-muted-foreground min-w-0">
        {label}
      </span>
      <span className="text-sm text-foreground font-medium text-right min-w-0 break-words">
        {value}
      </span>
    </div>
  );
}
