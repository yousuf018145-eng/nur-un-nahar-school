import { createActor } from "@/backend";
import { useLanguage } from "@/contexts/LanguageContext";
import type { CredRole, RoleKey } from "@/services/credAuth";
import { useActor } from "@caffeineai/core-infrastructure";
import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

type ActorWithSignup = {
  signup?: (
    username: string,
    email: string,
    phone: string,
    password: string,
    role: CredRole,
    securityQuestion: string,
    securityAnswer: string,
  ) => Promise<{ Ok: { token: string; role: CredRole } } | { Err: string }>;
};

const ROLES: { key: RoleKey; labelBn: string; labelEn: string }[] = [
  { key: "Teacher", labelBn: "শিক্ষক", labelEn: "Teacher" },
  { key: "Parent", labelBn: "অভিভাবক", labelEn: "Parent" },
  { key: "Employee", labelBn: "কর্মচারী", labelEn: "Employee" },
];

const SECURITY_QUESTIONS = [
  "আপনার প্রথম বিদ্যালয়ের নাম কী?",
  "আপনার মায়ের স্নাতকের নাম কী?",
  "আপনার প্রিয় শিক্ষকের নাম কী?",
  "আপনার জন্ম শহরের নাম কী?",
];

export default function SignUpPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { actor, isFetching } = useActor(createActor);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<RoleKey>("Parent");
  const [securityQuestion, setSecurityQuestion] = useState(
    SECURITY_QUESTIONS[0],
  );
  const [securityAnswer, setSecurityAnswer] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!username.trim()) {
      setError(t("ইউজারনেম দিন।", "Please enter a username."));
      return;
    }
    if (!password || password.length < 6) {
      setError(
        t(
          "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।",
          "Password must be at least 6 characters.",
        ),
      );
      return;
    }
    if (password !== confirmPassword) {
      setError(t("পাসওয়ার্ড মিলছে না।", "Passwords do not match."));
      return;
    }
    if (!securityAnswer.trim()) {
      setError(
        t("নিরাপত্তা প্রশ্নের উত্তর দিন।", "Please answer the security question."),
      );
      return;
    }
    if (!actor || isFetching) return;
    setIsSubmitting(true);
    try {
      const authActor = actor as unknown as ActorWithSignup;
      const role: CredRole = { [selectedRole]: null } as unknown as CredRole;
      if (typeof authActor.signup === "function") {
        const result = await authActor.signup(
          username,
          email,
          phone,
          password,
          role,
          securityQuestion,
          securityAnswer,
        );
        if ("Ok" in result) {
          navigate({ to: "/login" });
        } else {
          setError(
            result.Err || t("নিবন্ধন ব্যর্থ হয়েছে।", "Registration failed."),
          );
        }
      } else {
        setError(t("সার্ভার সংযোগ সমস্যা।", "Server connection error."));
      }
    } catch {
      setError(
        t(
          "নিবন্ধন ব্যর্থ হয়েছে। আবার চেষ্টা করুন।",
          "Registration failed. Please try again.",
        ),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-background px-4 py-12">
      <div
        className="w-full max-w-md bg-card border border-border rounded-xl shadow-subtle p-8 space-y-6"
        data-ocid="signup.card"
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
              aria-label="User icon"
              role="img"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            {t("নতুন অ্যাকাউন্ট তৈরি করুন", "Create New Account")}
          </h1>
          <p className="text-sm text-muted-foreground">
            {t(
              "নিচের তথ্যগুলো পূরণ করে নিবন্ধন করুন",
              "Fill in the details below to register",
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
              {t("ইউজারনেম", "Username")}
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={t("ইউজারনেম", "Username")}
              className="w-full px-4 py-2.5 rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring transition-smooth"
              data-ocid="signup.username_input"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-foreground"
            >
              {t("ইমেইল", "Email")}
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("ইমেইল", "Email")}
              className="w-full px-4 py-2.5 rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring transition-smooth"
              data-ocid="signup.email_input"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-foreground"
            >
              {t("ফোন নম্বর", "Phone Number")}
            </label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={t("ফোন নম্বর", "Phone Number")}
              className="w-full px-4 py-2.5 rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring transition-smooth"
              data-ocid="signup.phone_input"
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
              data-ocid="signup.password_input"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium text-foreground"
            >
              {t("পাসওয়ার্ড নিশ্চিত করুন", "Confirm Password")}
            </label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder={t("পাসওয়ার্ড নিশ্চিত করুন", "Confirm Password")}
              className="w-full px-4 py-2.5 rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring transition-smooth"
              data-ocid="signup.confirm_password_input"
            />
          </div>

          {/* Role selector */}
          <div className="space-y-2">
            <p className="block text-sm font-medium text-foreground">
              {t("ভূমিকা", "Role")}
            </p>
            <div className="flex gap-2 flex-wrap">
              {ROLES.map((r) => (
                <button
                  key={r.key}
                  type="button"
                  onClick={() => setSelectedRole(r.key)}
                  className={`px-4 py-2 rounded-md text-sm font-medium border transition-smooth ${
                    selectedRole === r.key
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-foreground border-input hover:bg-muted"
                  }`}
                  data-ocid={`signup.role.${r.key.toLowerCase()}`}
                >
                  {t(r.labelBn, r.labelEn)}
                </button>
              ))}
            </div>
          </div>

          {/* Security question */}
          <div className="space-y-2">
            <label
              htmlFor="securityQuestion"
              className="block text-sm font-medium text-foreground"
            >
              {t("নিরাপত্তা প্রশ্ন", "Security Question")}
            </label>
            <select
              id="securityQuestion"
              value={securityQuestion}
              onChange={(e) => setSecurityQuestion(e.target.value)}
              className="w-full px-4 py-2.5 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring transition-smooth"
              data-ocid="signup.security_question_select"
            >
              {SECURITY_QUESTIONS.map((q) => (
                <option key={q} value={q}>
                  {q}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="securityAnswer"
              className="block text-sm font-medium text-foreground"
            >
              {t("নিরাপত্তা উত্তর", "Security Answer")}
            </label>
            <input
              id="securityAnswer"
              type="text"
              value={securityAnswer}
              onChange={(e) => setSecurityAnswer(e.target.value)}
              placeholder={t("উত্তর লিখুন", "Enter answer")}
              className="w-full px-4 py-2.5 rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring transition-smooth"
              data-ocid="signup.security_answer_input"
            />
          </div>

          {error && (
            <div
              className="bg-destructive/10 text-destructive rounded-md p-3 text-sm"
              data-ocid="signup.error_state"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting || !actor || isFetching}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-md font-medium transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
            data-ocid="signup.submit_button"
          >
            {isSubmitting
              ? t("নিবন্ধন হচ্ছে...", "Signing up...")
              : t("সাইন আপ করুন", "Sign Up")}
          </button>
        </form>

        {/* Login link */}
        <div className="text-center text-sm text-muted-foreground">
          {t("ইতিমধ্যে অ্যাকাউন্ট আছে?", "Already have an account?")}{" "}
          <Link
            to="/login"
            className="text-primary hover:text-primary/80 font-medium transition-smooth"
            data-ocid="signup.login.link"
          >
            {t("লগইন করুন", "Login")}
          </Link>
        </div>
      </div>
    </div>
  );
}
