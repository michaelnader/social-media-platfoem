import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Sparkles,
  Zap,
  Mail,
  Lock,
  User as UserIcon,
  Eye,
  EyeOff,
  Loader2,
  ArrowRight,
  ShieldCheck,
  MessageSquare,
} from "lucide-react";
import { useAuth } from "../../lib/auth";
import { ApiException } from "../../lib/api";

type Mode = "login" | "signup";

export function AuthScreen({
  initialMode = "login",
  onBack,
  onSuccess,
}: {
  initialMode?: Mode;
  onBack: () => void;
  onSuccess: () => void;
}) {
  const { login, signup } = useAuth();
  const [mode, setMode] = useState<Mode>(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === "signup") {
      if (name.trim().length < 1) return setError("Please enter your name.");
      if (password.length < 8) return setError("Password must be at least 8 characters.");
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Enter a valid email address.");

    setSubmitting(true);
    try {
      if (mode === "signup") {
        await signup(email.trim().toLowerCase(), password, name.trim());
      } else {
        await login(email.trim().toLowerCase(), password);
      }
      onSuccess();
    } catch (err) {
      if (err instanceof ApiException) {
        if (err.code === "validation_error") {
          const fieldErrors = (err.details as { fieldErrors?: Record<string, string[]> })
            ?.fieldErrors;
          const first = fieldErrors
            ? Object.values(fieldErrors).flat()[0]
            : undefined;
          setError(first ?? err.message);
        } else {
          setError(err.message);
        }
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const isSignup = mode === "signup";

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#ffffff",
        color: "#0d0d0d",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <style>{`
        @keyframes auth-float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(2deg); }
        }
        @keyframes auth-fade-up {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer-text {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.95); opacity: 1; }
          100% { transform: scale(1.6); opacity: 0; }
        }

        .auth-fade-up { animation: auth-fade-up 0.5s cubic-bezier(0.25, 1, 0.5, 1) both; }

        .gradient-headline {
          background: linear-gradient(90deg, #0d0d0d 0%, #41ffff 50%, #0d0d0d 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer-text 6s ease-in-out infinite;
        }

        .input-shell { transition: all 0.2s; }
        .input-shell:focus-within {
          border-color: #41ffff !important;
          box-shadow: 0 0 0 4px rgba(65,255,255,0.15) !important;
        }
        .input-shell:focus-within .input-icon { color: #41ffff !important; }

        .toggle-tab { transition: all 0.2s; }
        .toggle-tab.active {
          background: #ffffff !important;
          color: #0d0d0d !important;
          box-shadow: 0 4px 14px rgba(65,255,255,0.25), 0 0 0 1px rgba(65,255,255,0.4);
        }

        .submit-btn:not(:disabled):hover {
          box-shadow: 0 0 50px rgba(65,255,255,0.8), 0 12px 32px rgba(65,255,255,0.35), inset 0 2px 0 rgba(255,255,255,0.45) !important;
          transform: translateY(-2px) scale(1.01);
        }

        .ghost-btn { transition: all 0.2s; }
        .ghost-btn:hover { background: rgba(65,255,255,0.08) !important; border-color: rgba(65,255,255,0.4) !important; }

        @media (max-width: 980px) {
          .auth-hero { display: none !important; }
          .auth-form-wrap { max-width: 480px !important; }
        }
      `}</style>

      {/* Background grid + glows */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(rgba(65,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(65,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 12% 18%, rgba(65,255,255,0.12) 0%, transparent 45%), radial-gradient(circle at 88% 82%, rgba(65,255,255,0.10) 0%, transparent 45%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Top bar */}
      <header
        style={{
          position: "relative",
          zIndex: 10,
          padding: "20px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          maxWidth: 1400,
          width: "100%",
          margin: "0 auto",
        }}
      >
        <button
          onClick={onBack}
          className="ghost-btn"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(255,255,255,0.6)",
            border: "1px solid rgba(0,0,0,0.08)",
            borderRadius: 10,
            padding: "8px 14px",
            color: "#3a3a4a",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
            backdropFilter: "blur(12px)",
          }}
        >
          <ArrowLeft size={16} />
          Back
        </button>
        <img
          src="/elama.png"
          alt="Elama AI"
          style={{ height: 36, width: "auto", display: "block" }}
        />
        <div style={{ width: 80 }} />
      </header>

      {/* Main split layout */}
      <div
        style={{
          flex: 1,
          position: "relative",
          zIndex: 5,
          display: "flex",
          maxWidth: 1280,
          width: "100%",
          margin: "0 auto",
          padding: "20px 24px 60px",
          gap: 56,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Left: Hero */}
        <div
          className="auth-hero auth-fade-up"
          style={{
            flex: 1,
            maxWidth: 520,
            position: "relative",
          }}
        >
          {/* Floating prompt bubble */}
          <div
            style={{
              position: "absolute",
              top: -8,
              right: 30,
              animation: "auth-float 6s ease-in-out infinite",
            }}
          >
            <div
              style={{
                background: "rgba(255,255,255,0.92)",
                border: "1px solid rgba(65,255,255,0.4)",
                padding: "8px 14px",
                borderRadius: "16px 16px 4px 16px",
                boxShadow: "0 10px 25px rgba(65,255,255,0.18)",
                display: "flex",
                gap: 6,
                alignItems: "center",
              }}
            >
              <MessageSquare size={13} color="#41ffff" />
              <span style={{ fontSize: 12, fontWeight: 700, color: "#0d0d0d" }}>
                "Plan a viral launch..."
              </span>
            </div>
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              backgroundColor: "rgba(65,255,255,0.08)",
              border: "1px solid rgba(65,255,255,0.3)",
              borderRadius: 100,
              padding: "7px 16px",
              marginBottom: 24,
              boxShadow: "0 0 20px rgba(65,255,255,0.15)",
            }}
          >
            <Sparkles size={13} color="#41ffff" />
            <span
              style={{
                fontSize: 11,
                fontWeight: 800,
                color: "#41ffff",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              {isSignup ? "Join 50,000+ creators" : "Welcome back, creator"}
            </span>
          </div>

          <h1
            style={{
              fontSize: "clamp(38px, 4.5vw, 56px)",
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-2px",
              margin: "0 0 18px",
            }}
          >
            <span className="gradient-headline">
              {isSignup ? "Start creating in seconds." : "Pick up where you left off."}
            </span>
          </h1>

          <p
            style={{
              fontSize: 17,
              color: "#4a4a5e",
              lineHeight: 1.6,
              margin: "0 0 32px",
              fontWeight: 500,
              maxWidth: 460,
            }}
          >
            {isSignup
              ? "Spin up reels, captions, and full multi-platform campaigns from a single prompt. Your command center is one click away."
              : "Your chats, your brand voice, your saved campaigns — exactly where you left them."}
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { icon: Zap, text: "One prompt. Infinite content." },
              { icon: ShieldCheck, text: "Encrypted sessions, end-to-end." },
              { icon: Sparkles, text: "Built for short-form virality." },
            ].map(({ icon: Icon, text }) => (
              <div
                key={text}
                style={{ display: "flex", alignItems: "center", gap: 12 }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 9,
                    background:
                      "linear-gradient(135deg, rgba(65,255,255,0.25) 0%, rgba(65,255,255,0.08) 100%)",
                    border: "1px solid rgba(65,255,255,0.4)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 0 14px rgba(65,255,255,0.2)",
                    flexShrink: 0,
                  }}
                >
                  <Icon size={14} color="#41ffff" />
                </div>
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#3a3a4a",
                  }}
                >
                  {text}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 36,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div style={{ display: "flex" }}>
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    border: "2px solid white",
                    background: "#f0f0f5",
                    marginLeft: i > 1 ? -10 : 0,
                    overflow: "hidden",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  }}
                >
                  <img
                    src={`https://i.pravatar.cc/100?img=${i + 10}`}
                    alt=""
                    style={{ width: "100%", height: "100%" }}
                  />
                </div>
              ))}
            </div>
            <p
              style={{
                fontSize: 13,
                color: "#7a7a92",
                fontWeight: 500,
                margin: 0,
              }}
            >
              <strong style={{ color: "#0d0d0d", fontWeight: 800 }}>50,000+</strong> creators
              already on board
            </p>
          </div>
        </div>

        {/* Right: Form */}
        <div
          className="auth-form-wrap auth-fade-up"
          style={{
            flex: 1,
            maxWidth: 460,
            width: "100%",
            position: "relative",
          }}
        >
          <div
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%)",
              border: "1px solid rgba(65,255,255,0.3)",
              borderRadius: 22,
              padding: 32,
              backdropFilter: "blur(24px)",
              boxShadow:
                "0 30px 80px rgba(65,255,255,0.15), 0 8px 30px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.6)",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: 4,
                background: "rgba(13,13,13,0.04)",
                border: "1px solid rgba(0,0,0,0.05)",
                borderRadius: 12,
                padding: 4,
                marginBottom: 26,
              }}
            >
              {(["login", "signup"] as Mode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => {
                    setMode(m);
                    setError(null);
                  }}
                  className={`toggle-tab ${m === mode ? "active" : ""}`}
                  style={{
                    flex: 1,
                    border: "none",
                    background: "transparent",
                    padding: "10px 14px",
                    borderRadius: 9,
                    fontSize: 14,
                    fontWeight: 800,
                    color: "#7a7a92",
                    cursor: "pointer",
                    letterSpacing: "0.02em",
                  }}
                >
                  {m === "login" ? "Sign in" : "Create account"}
                </button>
              ))}
            </div>

            <h2
              style={{
                fontSize: 26,
                fontWeight: 900,
                margin: "0 0 6px",
                letterSpacing: "-0.5px",
              }}
            >
              {isSignup ? "Create your account" : "Sign in"}
            </h2>
            <p
              style={{
                fontSize: 14,
                color: "#7a7a92",
                margin: "0 0 24px",
                fontWeight: 500,
              }}
            >
              {isSignup
                ? "Free forever. No credit card needed."
                : "Welcome back. Let's keep creating."}
            </p>

            <form
              onSubmit={submit}
              style={{ display: "flex", flexDirection: "column", gap: 14 }}
            >
              {isSignup && (
                <Field label="Full name" htmlFor="name">
                  <InputShell icon={UserIcon}>
                    <input
                      id="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alaa Khalil"
                      required
                      style={inputStyle}
                    />
                  </InputShell>
                </Field>
              )}

              <Field label="Email" htmlFor="email">
                <InputShell icon={Mail}>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@elama.ai"
                    required
                    style={inputStyle}
                  />
                </InputShell>
              </Field>

              <Field
                label="Password"
                htmlFor="password"
                hint={isSignup ? "At least 8 characters" : undefined}
                trailing={
                  !isSignup ? (
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      style={{
                        fontSize: 12,
                        color: "#41ffff",
                        fontWeight: 700,
                        textDecoration: "none",
                        letterSpacing: "0.02em",
                      }}
                    >
                      Forgot password?
                    </a>
                  ) : undefined
                }
              >
                <InputShell icon={Lock}>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete={isSignup ? "new-password" : "current-password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    minLength={isSignup ? 8 : 1}
                    required
                    style={inputStyle}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    style={{
                      width: 28,
                      height: 28,
                      border: "none",
                      background: "transparent",
                      color: "#7a7a92",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: 6,
                    }}
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </InputShell>
              </Field>

              {error && (
                <div
                  role="alert"
                  style={{
                    background: "rgba(255, 70, 90, 0.08)",
                    border: "1px solid rgba(255, 70, 90, 0.3)",
                    borderRadius: 10,
                    padding: "10px 14px",
                    color: "#d63b54",
                    fontSize: 13,
                    fontWeight: 600,
                    lineHeight: 1.5,
                  }}
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="submit-btn"
                style={{
                  marginTop: 8,
                  backgroundColor: "#41ffff",
                  color: "#0d0d0d",
                  border: "none",
                  borderRadius: 12,
                  padding: "15px 22px",
                  fontSize: 16,
                  fontWeight: 900,
                  cursor: submitting ? "not-allowed" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  letterSpacing: "0.02em",
                  boxShadow:
                    "0 0 35px rgba(65,255,255,0.55), 0 8px 24px rgba(65,255,255,0.25), inset 0 2px 0 rgba(255,255,255,0.4)",
                  transition: "all 0.25s cubic-bezier(0.25, 1, 0.5, 1)",
                  opacity: submitting ? 0.85 : 1,
                }}
              >
                {submitting ? (
                  <>
                    <Loader2 size={18} className="spin" style={{ animation: "spin 0.8s linear infinite" }} />
                    {isSignup ? "Creating account..." : "Signing in..."}
                  </>
                ) : (
                  <>
                    {isSignup ? "Create account" : "Sign in"}
                    <ArrowRight size={18} strokeWidth={3} />
                  </>
                )}
              </button>
            </form>

            <style>{`
              @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
              }
            `}</style>

            <p
              style={{
                fontSize: 13,
                color: "#7a7a92",
                textAlign: "center",
                margin: "22px 0 0",
                fontWeight: 500,
              }}
            >
              {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
              <button
                onClick={() => {
                  setMode(isSignup ? "login" : "signup");
                  setError(null);
                }}
                style={{
                  border: "none",
                  background: "transparent",
                  color: "#0d0d0d",
                  fontWeight: 800,
                  cursor: "pointer",
                  fontSize: 13,
                  textDecoration: "underline",
                  textDecorationColor: "rgba(65,255,255,0.7)",
                  textUnderlineOffset: 3,
                  textDecorationThickness: 2,
                }}
              >
                {isSignup ? "Sign in" : "Create one free"}
              </button>
            </p>
          </div>

          <p
            style={{
              fontSize: 11,
              color: "#7a7a92",
              textAlign: "center",
              marginTop: 18,
              letterSpacing: "0.02em",
              lineHeight: 1.6,
            }}
          >
            By continuing you agree to our{" "}
            <a href="#" onClick={(e) => e.preventDefault()} style={linkStyle}>
              Terms
            </a>{" "}
            and{" "}
            <a href="#" onClick={(e) => e.preventDefault()} style={linkStyle}>
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  flex: 1,
  border: "none",
  outline: "none",
  background: "transparent",
  fontSize: 15,
  color: "#0d0d0d",
  fontFamily: "inherit",
  padding: "12px 0",
  minWidth: 0,
};

const linkStyle: React.CSSProperties = {
  color: "#0d0d0d",
  fontWeight: 700,
  textDecoration: "underline",
  textDecorationColor: "rgba(65,255,255,0.5)",
  textUnderlineOffset: 2,
};

function Field({
  label,
  htmlFor,
  hint,
  trailing,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  trailing?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 6,
        }}
      >
        <label
          htmlFor={htmlFor}
          style={{
            fontSize: 12,
            fontWeight: 800,
            color: "#3a3a4a",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          {label}
        </label>
        {trailing}
      </div>
      {children}
      {hint && (
        <p
          style={{
            fontSize: 11,
            color: "#7a7a92",
            margin: "5px 2px 0",
            fontWeight: 500,
          }}
        >
          {hint}
        </p>
      )}
    </div>
  );
}

function InputShell({
  icon: Icon,
  children,
}: {
  icon: React.ComponentType<{ size?: number; color?: string; className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div
      className="input-shell"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        background: "rgba(255,255,255,0.8)",
        border: "1px solid rgba(0,0,0,0.1)",
        borderRadius: 10,
        padding: "0 12px",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.6)",
      }}
    >
      <Icon size={16} className="input-icon" color="#7a7a92" />
      {children}
    </div>
  );
}
