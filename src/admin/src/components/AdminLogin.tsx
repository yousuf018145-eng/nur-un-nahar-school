import { useState } from "react";
import { login } from "@/services/auth";
import { School, ShieldCheck } from "lucide-react";

type Props = { onLogin: () => void };

export function AdminLogin({ onLogin }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setLoading(true);
    setError("");
    try {
      await login();
      onLogin();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-card rounded-xl border border-border shadow-subtle p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <School size={32} className="text-primary" />
            </div>
            <h1 className="text-xl font-semibold text-foreground">
              Begum Nur Un Nahar
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Govt Primary School — Admin Panel
            </p>
          </div>

          {/* Identity info */}
          <div className="bg-muted/60 rounded-lg p-4 mb-6 flex gap-3">
            <ShieldCheck size={18} className="text-primary mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">Internet Identity Login</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Secure authentication via Internet Computer. Only authorized
                administrators can access this panel.
              </p>
            </div>
          </div>

          {error && (
            <div
              className="mb-4 p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-sm text-destructive"
              data-ocid="admin.login.error_state"
            >
              {error}
            </div>
          )}

          <button
            type="button"
            onClick={handleLogin}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            data-ocid="admin.login.submit_button"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Connecting...
              </>
            ) : (
              <>
                <ShieldCheck size={16} />
                Login with Internet Identity
              </>
            )}
          </button>

          <p className="text-center text-xs text-muted-foreground mt-4">
            185 Purba Polomgara, Mirsharai, Chittagong · Est. 2002
          </p>
        </div>
      </div>
    </div>
  );
}
