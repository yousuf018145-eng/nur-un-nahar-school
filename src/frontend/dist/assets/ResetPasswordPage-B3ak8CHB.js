import { f as useLanguage, k as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-ofIKMwah.js";
import { u as useActor, c as createActor } from "./backend-xriq1k0W.js";
function ResetPasswordPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { actor, isFetching } = useActor(createActor);
  const [step, setStep] = reactExports.useState(1);
  const [identifier, setIdentifier] = reactExports.useState("");
  const [securityAnswer, setSecurityAnswer] = reactExports.useState("");
  const [newPassword, setNewPassword] = reactExports.useState("");
  const [confirmPassword, setConfirmPassword] = reactExports.useState("");
  const [isSubmitting, setIsSubmitting] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const [successMsg, setSuccessMsg] = reactExports.useState("");
  const inputClass = "w-full px-4 py-2.5 rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring transition-smooth";
  const handleStep1 = (e) => {
    e.preventDefault();
    setError("");
    if (!identifier.trim()) {
      setError(
        t("ইউজারনেম/ইমেইল/ফোন লিখুন।", "Please enter username/email/phone.")
      );
      return;
    }
    setStep(2);
  };
  const handleStep2 = (e) => {
    e.preventDefault();
    setError("");
    if (!securityAnswer.trim()) {
      setError(t("নিরাপত্তা উত্তর লিখুন।", "Please enter the security answer."));
      return;
    }
    setStep(3);
  };
  const handleStep3 = async (e) => {
    e.preventDefault();
    setError("");
    if (!newPassword || newPassword.length < 6) {
      setError(
        t(
          "পাসওয়ার্ড কমপক্ষে ৬ অক্ষর হতে হবে।",
          "Password must be at least 6 characters."
        )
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
      const authActor = actor;
      if (typeof authActor.resetPassword === "function") {
        const result = await authActor.resetPassword(
          identifier,
          securityAnswer,
          newPassword
        );
        if ("Ok" in result) {
          setSuccessMsg(
            t(
              "পাসওয়ার্ড পরিবর্তন সফল হয়েছে! লগইন পেজে যাচ্ছে...",
              "Password reset successful! Redirecting to login..."
            )
          );
          setTimeout(() => navigate({ to: "/login" }), 2e3);
        } else {
          setError(
            result.Err || t("পাসওয়ার্ড পরিবর্তন ব্যর্থ হয়েছে।", "Password reset failed.")
          );
        }
      } else {
        setError(t("সার্ভার সংযোগ সমস্যা।", "Server connection error."));
      }
    } catch {
      setError(
        t(
          "একটি সমস্যা হয়েছে। আবার চেষ্টা করুন।",
          "An error occurred. Please try again."
        )
      );
    } finally {
      setIsSubmitting(false);
    }
  };
  const stepLabels = [
    t("অ্যাকাউন্ট খুঁজুন", "Find Account"),
    t("নিরাপত্তা প্রশ্ন", "Security Question"),
    t("নতুন পাসওয়ার্ড", "New Password")
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[70vh] flex items-center justify-center bg-background px-4 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "w-full max-w-md bg-card border border-border rounded-xl shadow-subtle p-8 space-y-6",
      "data-ocid": "reset_password.card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "svg",
            {
              viewBox: "0 0 24 24",
              className: "w-7 h-7 text-primary",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2",
              "aria-label": "Reset icon",
              role: "img",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2.5 2v6h6M21.5 22v-6h-6" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M22 11.5A10 10 0 0 0 3.2 7.2M2 12.5a10 10 0 0 0 18.8 4.2" })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: t("পাসওয়ার্ড পুনরুদ্ধার", "Reset Password") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex items-center justify-between gap-2",
            "data-ocid": "reset_password.steps",
            children: stepLabels.map((label, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `w-8 h-8 rounded-full flex items-center justify-center mx-auto text-sm font-bold transition-smooth ${step === i + 1 ? "bg-primary text-primary-foreground" : step > i + 1 ? "bg-primary/30 text-primary" : "bg-muted text-muted-foreground"}`,
                  children: i + 1
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 hidden sm:block", children: label })
            ] }, label))
          }
        ),
        successMsg && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "bg-primary/10 text-primary rounded-lg p-3 text-sm text-center font-medium",
            "data-ocid": "reset_password.success_state",
            children: successMsg
          }
        ),
        error && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "bg-destructive/10 text-destructive rounded-lg p-3 text-sm",
            "data-ocid": "reset_password.error_state",
            children: error
          }
        ),
        step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleStep1, className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "reset-identifier",
                className: "block text-sm font-medium text-foreground",
                children: t("ইউজারনেম / ইমেইল / ফোন", "Username / Email / Phone")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "reset-identifier",
                type: "text",
                value: identifier,
                onChange: (e) => setIdentifier(e.target.value),
                placeholder: t(
                  "ইউজারনেম / ইমেইল / ফোন লিখুন",
                  "Enter username / email / phone"
                ),
                className: inputClass,
                "data-ocid": "reset_password.identifier_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "submit",
              className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-md font-medium transition-smooth",
              "data-ocid": "reset_password.step1_button",
              children: t("পরবর্তী", "Next")
            }
          )
        ] }),
        step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleStep2, className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground bg-muted/50 rounded-md px-3 py-2", children: t(
            "আপনার নিরাপত্তা প্রশ্নের উত্তর দিন",
            "Enter the answer to your security question"
          ) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "reset-answer",
                className: "block text-sm font-medium text-foreground",
                children: t("আপনার উত্তর", "Your Answer")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "reset-answer",
                type: "text",
                value: securityAnswer,
                onChange: (e) => setSecurityAnswer(e.target.value),
                placeholder: t("উত্তর লিখুন", "Enter your answer"),
                className: inputClass,
                "data-ocid": "reset_password.answer_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  setStep(1);
                  setError("");
                },
                className: "flex-1 bg-muted text-foreground hover:bg-muted/70 px-4 py-3 rounded-md font-medium transition-smooth",
                "data-ocid": "reset_password.back_button",
                children: t("পূর্ববর্তী", "Back")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "submit",
                className: "flex-1 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-3 rounded-md font-medium transition-smooth",
                "data-ocid": "reset_password.step2_button",
                children: t("পরবর্তী", "Next")
              }
            )
          ] })
        ] }),
        step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleStep3, className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "reset-new-password",
                className: "block text-sm font-medium text-foreground",
                children: t("নতুন পাসওয়ার্ড", "New Password")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "reset-new-password",
                type: "password",
                value: newPassword,
                onChange: (e) => setNewPassword(e.target.value),
                placeholder: t("নতুন পাসওয়ার্ড লিখুন", "Enter new password"),
                className: inputClass,
                "data-ocid": "reset_password.new_password_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "reset-confirm-password",
                className: "block text-sm font-medium text-foreground",
                children: t("পাসওয়ার্ড নিশ্চিত করুন", "Confirm Password")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "reset-confirm-password",
                type: "password",
                value: confirmPassword,
                onChange: (e) => setConfirmPassword(e.target.value),
                placeholder: t("পাসওয়ার্ড আবার লিখুন", "Re-enter password"),
                className: inputClass,
                "data-ocid": "reset_password.confirm_password_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  setStep(2);
                  setError("");
                },
                className: "flex-1 bg-muted text-foreground hover:bg-muted/70 px-4 py-3 rounded-md font-medium transition-smooth",
                "data-ocid": "reset_password.back2_button",
                children: t("পূর্ববর্তী", "Back")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "submit",
                disabled: isSubmitting || !actor || isFetching,
                className: "flex-1 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-3 rounded-md font-medium transition-smooth disabled:opacity-50",
                "data-ocid": "reset_password.submit_button",
                children: isSubmitting ? t("পরিবর্তন হচ্ছে...", "Resetting...") : t("পাসওয়ার্ড পরিবর্তন করুন", "Reset Password")
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center text-sm text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/login",
            className: "text-primary hover:text-primary/80 font-medium transition-smooth",
            "data-ocid": "reset_password.login.link",
            children: [
              "← ",
              t("লগইন পেজে ফিরুন", "Back to Login")
            ]
          }
        ) })
      ]
    }
  ) });
}
export {
  ResetPasswordPage as default
};
