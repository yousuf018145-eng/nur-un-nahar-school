import { createActor } from "@/backend";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  CRED_ROLE_KEY,
  CRED_TOKEN_KEY,
  CRED_USERNAME_KEY,
  type CredRole,
} from "@/services/credAuth";
import { useActor } from "@caffeineai/core-infrastructure";
import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

type ActorWithLogin = {
  login?: (
    identifier: string,
    password: string,
  ) => Promise<{ Ok: { token: string; role: CredRole } } | { Err: string }>;
};

export default function LoginPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { actor, isFetching } = useActor(createActor);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!username.trim() || !password) {
      setError(
        t("ইউজারনেম ও পাসওয়ার্ড দিন।", "Please enter username and password."),
      );
      return;
    }
    if (!actor || isFetching) return;
    setIsSubmitting(true);
    try {
      const authActor = actor as unknown as ActorWithLogin;
      if (typeof authActor.login === "function") {
        const result = await authActor.login(username, password);
        if ("Ok" in result) {
          localStorage.setItem(CRED_TOKEN_KEY, result.Ok.token);
          localStorage.setItem(CRED_ROLE_KEY, JSON.stringify(result.Ok.role));
          localStorage.setItem(CRED_USERNAME_KEY, username);
          navigate({ to: "/profile" });
        } else {
          setError(
            result.Err ||
              t("ইউজারনেম বা পাসওয়ার্ড ভুল।", "Incorrect username or password."),
          );
        }
      } else {
        setError(t("সার্ভার সংযোগ হচ্ছে না।", "Server connection error."));
      }
    } catch {
      setError(
        t("লগইন ব্যর্থ হয়েছে। আবার চেষ্টা করুন।", "Login failed. Please try again."),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-background px-4 py-12">
      <div
        className="w-full max-w-md bg-card border border-border rounded-xl shadow-subtle p-8 space-y-6"
        data-ocid="login.card"
      >
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <svg
              viewBox="0 0 24 24"
              className="w-7 h-7 text-primary"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-label="লক আইকন"
              role="img"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            {t("ওয়েবসাইটে লগইন করুন", "Login to Website")}
          </h1>
          <p className="text-sm text-muted-foreground">
            {t(
              "আপনার অ্যাকাউন্টে প্রবেশ করতে লগইন করুন",
              "Login to access your account",
            )}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="username"
              className="block text-sm font-medium text-foreground"
            >
              {t("ইউজারনেম / ইমেইল / ফোন", "Username / Email / Phone")}
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={t(
                "ইউজারনেম / ইমেইল / ফোন",
                "Username / Email / Phone",
              )}
              className="w-full px-4 py-2.5 rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring transition-smooth"
              data-ocid="login.input"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-foreground"
            >
              {t("পাসওয়ার্ড", "Password")}
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t("পাসওয়ার্ড", "Password")}
              className="w-full px-4 py-2.5 rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring transition-smooth"
              data-ocid="login.password_input"
            />
          </div>

          <div className="text-right">
            <Link
              to="/reset-password"
              className="text-sm text-primary hover:text-primary/80 transition-smooth"
              data-ocid="login.forgot_password.link"
            >
              {t("পাসওয়ার্ড বা ইউজারনেম ভুলে গেছেন?", "Forgot password or username?")}
            </Link>
          </div>

          {error && (
            <div
              className="bg-destructive/10 text-destructive rounded-md p-3 text-sm"
              data-ocid="login.error_state"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting || !actor || isFetching}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-md font-medium transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
            data-ocid="login.submit_button"
          >
            {isSubmitting
              ? t("লগইন হচ্ছে...", "Logging in...")
              : t("লগইন করুন", "Login")}
          </button>
        </form>

        {/* Sign up link */}
        <div className="text-center text-sm text-muted-foreground">
          {t("অ্যাকাউন্ট নেই?", "Don't have an account?")}{" "}
          <Link
            to="/signup"
            className="text-primary hover:text-primary/80 font-medium transition-smooth"
            data-ocid="login.signup.link"
          >
            {t("সাইন আপ করুন", "Sign up")}
          </Link>
        </div>
      </div>
    </div>
  );
}
