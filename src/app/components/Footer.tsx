import { useState } from "react";
import { Zap, ArrowRight, Twitter, Instagram, Youtube, Linkedin } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <footer
      style={{
        backgroundColor: "#ffffff",
        borderTop: "1px solid rgba(65,255,255,0.15)",
        padding: "60px 24px 32px",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Top row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 48,
            marginBottom: 56,
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 8,
                  backgroundColor: "#41ffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 0 10px rgba(65,255,255,0.4)",
                }}
              >
                <Zap size={15} color="#0d0d0d" fill="#0d0d0d" />
              </div>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  color: "#0d0d0d",
                  letterSpacing: "-0.5px",
                }}
              >
                ELAMA{" "}
                <span
                  style={{
                    color: "#41ffff",
                    textShadow: "0 0 10px rgba(65,255,255,0.4)",
                  }}
                >
                  AI
                </span>
              </span>
            </div>
            <p
              style={{
                fontSize: 14,
                color: "#706880",
                lineHeight: 1.65,
                maxWidth: 240,
              }}
            >
              The AI content studio for creators who want to grow without burning out.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
              {[Twitter, Instagram, Youtube, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 8,
                    border: "1px solid rgba(65,255,255,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#7070a0",
                    textDecoration: "none",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "#41ffff";
                    (e.currentTarget as HTMLElement).style.color = "#41ffff";
                    (e.currentTarget as HTMLElement).style.boxShadow =
                      "0 0 10px rgba(65,255,255,0.2)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor =
                      "rgba(65,255,255,0.2)";
                    (e.currentTarget as HTMLElement).style.color = "#7070a0";
                    (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Product links */}
          <div>
            <h4
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: "#0d0d0d",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              Product
            </h4>
            {["Features", "How It Works", "Pricing", "Changelog", "API Access"].map((l) => (
              <a
                key={l}
                href="#"
                style={{
                  display: "block",
                  fontSize: 14,
                  color: "#7070a0",
                  textDecoration: "none",
                  marginBottom: 10,
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#41ffff")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#7070a0")}
              >
                {l}
              </a>
            ))}
          </div>

          {/* Company links */}
          <div>
            <h4
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: "#0d0d0d",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              Company
            </h4>
            {["About Us", "Blog", "Careers", "Press Kit", "Contact"].map((l) => (
              <a
                key={l}
                href="#"
                style={{
                  display: "block",
                  fontSize: 14,
                  color: "#7070a0",
                  textDecoration: "none",
                  marginBottom: 10,
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#41ffff")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#7070a0")}
              >
                {l}
              </a>
            ))}
          </div>

          {/* Newsletter */}
          <div>
            <h4
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: "#0d0d0d",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              Stay in the Loop
            </h4>
            <p
              style={{
                fontSize: 13,
                color: "#9090b0",
                marginBottom: 16,
                lineHeight: 1.55,
              }}
            >
              Get AI content tips, platform updates, and creator insights weekly.
            </p>
            {submitted ? (
              <div
                style={{
                  backgroundColor: "rgba(65,255,255,0.08)",
                  border: "1px solid rgba(65,255,255,0.3)",
                  borderRadius: 10,
                  padding: "12px 16px",
                  fontSize: 14,
                  color: "#41ffff",
                  fontWeight: 600,
                  textAlign: "center",
                }}
              >
                ✓ You're subscribed!
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div
                  style={{
                    display: "flex",
                    border: "1.5px solid rgba(65,255,255,0.35)",
                    borderRadius: 10,
                    overflow: "hidden",
                    backgroundColor: "#ffffff",
                    transition: "border-color 0.2s",
                  }}
                  onFocus={(e) =>
                    ((e.currentTarget as HTMLElement).style.borderColor = "#41ffff")
                  }
                  onBlur={(e) =>
                    ((e.currentTarget as HTMLElement).style.borderColor =
                      "rgba(65,255,255,0.35)")
                  }
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    style={{
                      flex: 1,
                      border: "none",
                      outline: "none",
                      padding: "11px 14px",
                      fontSize: 14,
                      color: "#0d0d0d",
                      backgroundColor: "transparent",
                      minWidth: 0,
                    }}
                  />
                  <button
                    type="submit"
                    style={{
                      backgroundColor: "#41ffff",
                      border: "none",
                      padding: "11px 14px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "background-color 0.2s",
                      flexShrink: 0,
                    }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.backgroundColor = "#00e5e5")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.backgroundColor = "#41ffff")
                    }
                  >
                    <ArrowRight size={16} color="#0d0d0d" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            borderTop: "1px solid rgba(65,255,255,0.1)",
            paddingTop: 24,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <p style={{ fontSize: 13, color: "#9090b0" }}>
            © {new Date().getFullYear()} ELAMA AI. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: 20 }}>
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((l) => (
              <a
                key={l}
                href="#"
                style={{
                  fontSize: 13,
                  color: "#9090b0",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#41ffff")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#9090b0")}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
