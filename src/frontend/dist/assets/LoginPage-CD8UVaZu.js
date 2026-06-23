import { f as useLanguage, k as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Link, C as CRED_TOKEN_KEY, l as CRED_ROLE_KEY, m as CRED_USERNAME_KEY } from "./index-ofIKMwah.js";
import { u as useActor, c as createActor } from "./backend-xriq1k0W.js";
function LoginPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { actor, isFetching } = useActor(createActor);
  const [username, setUsername] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [isSubmitting, setIsSubmitting] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!username.trim() || !password) {
      setError(
        t("ইউজারনেম ও পাসওয়ার্ড দিন।", "Please enter username and password.")
      );
      return;
    }
    if (!actor || isFetching) return;
    setIsSubmitting(true);
    try {
      const authActor = actor;
      if (typeof authActor.login === "function") {
        const result = await authActor.login(username, password);
        if ("Ok" in result) {
          localStorage.setItem(CRED_TOKEN_KEY, result.Ok.token);
          localStorage.setItem(CRED_ROLE_KEY, JSON.stringify(result.Ok.role));
          localStorage.setItem(CRED_USERNAME_KEY, username);
          navigate({ to: "/profile" });
        } else {
          setError(
            result.Err || t("ইউজারনেম বা পাসওয়ার্ড ভুল।", "Incorrect username or password.")
          );
        }
      } else {
        setError(t("সার্ভার সংযোগ হচ্ছে না।", "Server connection error."));
      }
    } catch {
      setError(
        t("লগইন ব্যর্থ হয়েছে। আবার চেষ্টা করুন।", "Login failed. Please try again.")
      );
    } finally {
      setIsSubmitting(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[70vh] flex items-center justify-center bg-background px-4 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "w-full max-w-md bg-card border border-border rounded-xl shadow-subtle p-8 space-y-6",
      "data-ocid": "login.card",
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
              "aria-label": "লক আইকন",
              role: "img",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3", y: "11", width: "18", height: "11", rx: "2", ry: "2" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: t("ওয়েবসাইটে লগইন করুন", "Login to Website") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t(
            "আপনার অ্যাকাউন্টে প্রবেশ করতে লগইন করুন",
            "Login to access your account"
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "username",
                className: "block text-sm font-medium text-foreground",
                children: t("ইউজারনেম / ইমেইল / ফোন", "Username / Email / Phone")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "username",
                type: "text",
                value: username,
                onChange: (e) => setUsername(e.target.value),
                placeholder: t(
                  "ইউজারনেম / ইমেইল / ফোন",
                  "Username / Email / Phone"
                ),
                className: "w-full px-4 py-2.5 rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring transition-smooth",
                "data-ocid": "login.input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "password",
                className: "block text-sm font-medium text-foreground",
                children: t("পাসওয়ার্ড", "Password")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "password",
                type: "password",
                value: password,
                onChange: (e) => setPassword(e.target.value),
                placeholder: t("পাসওয়ার্ড", "Password"),
                className: "w-full px-4 py-2.5 rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring transition-smooth",
                "data-ocid": "login.password_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/reset-password",
              className: "text-sm text-primary hover:text-primary/80 transition-smooth",
              "data-ocid": "login.forgot_password.link",
              children: t("পাসওয়ার্ড বা ইউজারনেম ভুলে গেছেন?", "Forgot password or username?")
            }
          ) }),
          error && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "bg-destructive/10 text-destructive rounded-md p-3 text-sm",
              "data-ocid": "login.error_state",
              children: error
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "submit",
              disabled: isSubmitting || !actor || isFetching,
              className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-md font-medium transition-smooth disabled:opacity-50 disabled:cursor-not-allowed",
              "data-ocid": "login.submit_button",
              children: isSubmitting ? t("লগইন হচ্ছে...", "Logging in...") : t("লগইন করুন", "Login")
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center text-sm text-muted-foreground", children: [
          t("অ্যাকাউন্ট নেই?", "Don't have an account?"),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/signup",
              className: "text-primary hover:text-primary/80 font-medium transition-smooth",
              "data-ocid": "login.signup.link",
              children: t("সাইন আপ করুন", "Sign up")
            }
          )
        ] })
      ]
    }
  ) });
}
export {
  LoginPage as default
};
