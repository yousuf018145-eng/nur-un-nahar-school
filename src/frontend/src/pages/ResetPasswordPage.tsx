import { createActor } from "@/backend";
import { useLanguage } from "@/contexts/LanguageContext";
import { useActor } from "@caffeineai/core-infrastructure";
import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

type ActorWithReset = {
  resetPassword?: (
    identifier: string,
    securityAnswer: string,
    newPassword: string,
  ) => Promise<{ Ok: string } | { Err: string }>;
};

type Step = 1 | 2 | 3;

export default function ResetPasswordPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { actor, isFetching } = useActor(createActor);

  const [step, setStep] = useState<Step>(1);
  const [identifier, setIdentifier] = useState("");

  const [securityAnswer, setSecurityAnswer] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const inputClass =
    "w-full px-4 py-2.5 rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring transition-smooth";

  // Step 1: find account by identifier
  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!identifier.trim()) {
      setError(
        t("ইউজারনেম/ইমেইল/ফোন লিখুন।", "Please enter username/email/phone."),
      );
      return;
    }
    setStep(2);
  };

  // Step 2: verify security answer
  const handleStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!securityAnswer.trim()) {
      setError(t("নিরাপত্তা উত্তর লিখুন।", "Please enter the security answer."));
      return;
    }
    setStep(3);
  };

  // Step 3: set new password
  const handleStep3 = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!newPassword || newPassword.length < 6) {
      setError(
        t(
          "পাসওয়ার্ড কমপক্ষে ৬ অক্ষর হতে হবে।",
          "Password must be at least 6 characters.",
        ),
      );
      return;
    }
    if (newPassword !== confirmPassword) {
      setError(t("পাসওয়ার্ড মিলছে না।", "Passwords do not match."));
      return;
    }
    if (!actor || isFetching) return;

    setIsSubmitting(true);
    try {
      const authActor = actor as unknown as ActorWithReset;
      if (typeof authActor.resetPassword === "function") {
        const result = await authActor.resetPassword(
          identifier,
          securityAnswer,
          newPassword,
        );
        if ("Ok" in result) {
          setSuccessMsg(
            t(
              "পাসওয়ার্ড পরিবর্তন সফল হয়েছে! লগইন পেজে যাচ্ছে...",
              "Password reset successful! Redirecting to login...",
            ),
          );
          setTimeout(() => navigate({ to: "/login" }), 2000);
        } else {
          setError(
            result.Err ||
              t("পাসওয়ার্ড পরিবর্তন ব্যর্থ হয়েছে।", "Password reset failed."),
          );
        }
      } else {
        setError(t("সার্ভার সংযোগ সমস্যা।", "Server connection error."));
      }
    } catch {
      setError(
        t(
          "একটি সমস্যা হয়েছে। আবার চেষ্টা করুন।",
          "An error occurred. Please try again.",
        ),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const stepLabels = [
    t("অ্যাকাউন্ট খুঁজুন", "Find Account"),
    t("নিরাপত্তা প্রশ্ন", "Security Question"),
    t("নতুন পাসওয়ার্ড", "New Password"),
  ];

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-background px-4 py-12">
      <div
        className="w-full max-w-md bg-card border border-border rounded-xl shadow-subtle p-8 space-y-6"
        data-ocid="reset_password.card"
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
              aria-label="Reset icon"
              role="img"
            >
              <path d="M2.5 2v6h6M21.5 22v-6h-6" />
              <path d="M22 11.5A10 10 0 0 0 3.2 7.2M2 12.5a10 10 0 0 0 18.8 4.2" />
            </svg>
          </div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            {t("পাসওয়ার্ড পুনরুদ্ধার", "Reset Password")}
          </h1>
        </div>

        {/* Step indicators */}
        <div
          className="flex items-center justify-between gap-2"
          data-ocid="reset_password.steps"
        >
          {stepLabels.map((label, i) => (
            <div key={label} className="flex-1 text-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto text-sm font-bold transition-smooth ${
                  step === i + 1
                    ? "bg-primary text-primary-foreground"
                    : step > i + 1
                      ? "bg-primary/30 text-primary"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {i + 1}
              </div>
              <p className="text-xs text-muted-foreground mt-1 hidden sm:block">
                {label}
              </p>
            </div>
          ))}
        </div>

        {successMsg && (
          <div
            className="bg-primary/10 text-primary rounded-lg p-3 text-sm text-center font-medium"
            data-ocid="reset_password.success_state"
          >
            {successMsg}
          </div>
        )}

        {error && (
          <div
            className="bg-destructive/10 text-destructive rounded-lg p-3 text-sm"
            data-ocid="reset_password.error_state"
          >
            {error}
          </div>
        )}

        {/* Step 1 */}
        {step === 1 && (
          <form onSubmit={handleStep1} className="space-y-4">
            <div className="space-y-2">
              <label
                htmlFor="reset-identifier"
                className="block text-sm font-medium text-foreground"
              >
                {t("ইউজারনেম / ইমেইল / ফোন", "Username / Email / Phone")}
              </label>
              <input
                id="reset-identifier"
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={t(
                  "ইউজারনেম / ইমেইল / ফোন লিখুন",
                  "Enter username / email / phone",
                )}
                className={inputClass}
                data-ocid="reset_password.identifier_input"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-md font-medium transition-smooth"
              data-ocid="reset_password.step1_button"
            >
              {t("পরবর্তী", "Next")}
            </button>
          </form>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <form onSubmit={handleStep2} className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground bg-muted/50 rounded-md px-3 py-2">
                {t(
                  "আপনার নিরাপত্তা প্রশ্নের উত্তর দিন",
                  "Enter the answer to your security question",
                )}
              </p>
            </div>
            <div className="space-y-2">
              <label
                htmlFor="reset-answer"
                className="block text-sm font-medium text-foreground"
              >
                {t("আপনার উত্তর", "Your Answer")}
              </label>
              <input
                id="reset-answer"
                type="text"
                value={securityAnswer}
                onChange={(e) => setSecurityAnswer(e.target.value)}
                placeholder={t("উত্তর লিখুন", "Enter your answer")}
                className={inputClass}
                data-ocid="reset_password.answer_input"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setError("");
                }}
                className="flex-1 bg-muted text-foreground hover:bg-muted/70 px-4 py-3 rounded-md font-medium transition-smooth"
                data-ocid="reset_password.back_button"
              >
                {t("পূর্ববর্তী", "Back")}
              </button>
              <button
                type="submit"
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-3 rounded-md font-medium transition-smooth"
                data-ocid="reset_password.step2_button"
              >
                {t("পরবর্তী", "Next")}
              </button>
            </div>
          </form>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <form onSubmit={handleStep3} className="space-y-4">
            <div className="space-y-2">
              <label
                htmlFor="reset-new-password"
                className="block text-sm font-medium text-foreground"
              >
                {t("নতুন পাসওয়ার্ড", "New Password")}
              </label>
              <input
                id="reset-new-password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder={t("নতুন পাসওয়ার্ড লিখুন", "Enter new password")}
                className={inputClass}
                data-ocid="reset_password.new_password_input"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="reset-confirm-password"
                className="block text-sm font-medium text-foreground"
              >
                {t("পাসওয়ার্ড নিশ্চিত করুন", "Confirm Password")}
              </label>
              <input
                id="reset-confirm-password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder={t("পাসওয়ার্ড আবার লিখুন", "Re-enter password")}
                className={inputClass}
                data-ocid="reset_password.confirm_password_input"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setStep(2);
                  setError("");
                }}
                className="flex-1 bg-muted text-foreground hover:bg-muted/70 px-4 py-3 rounded-md font-medium transition-smooth"
                data-ocid="reset_password.back2_button"
              >
                {t("পূর্ববর্তী", "Back")}
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !actor || isFetching}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-3 rounded-md font-medium transition-smooth disabled:opacity-50"
                data-ocid="reset_password.submit_button"
              >
                {isSubmitting
                  ? t("পরিবর্তন হচ্ছে...", "Resetting...")
                  : t("পাসওয়ার্ড পরিবর্তন করুন", "Reset Password")}
              </button>
            </div>
          </form>
        )}

        <div className="text-center text-sm text-muted-foreground">
          <Link
            to="/login"
            className="text-primary hover:text-primary/80 font-medium transition-smooth"
            data-ocid="reset_password.login.link"
          >
            ← {t("লগইন পেজে ফিরুন", "Back to Login")}
          </Link>
        </div>
      </div>
    </div>
  );
}
