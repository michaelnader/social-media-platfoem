import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { useAuth } from "../../lib/auth";

export function Navbar({
  onStartCreating,
  onSignIn,
}: {
  onStartCreating?: () => void;
  onSignIn?: () => void;
}) {
  const auth = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["Features", "How It Works", "Pricing", "FAQ"];

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backgroundColor: scrolled ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.4)",
        backdropFilter: "blur(24px)",
        borderBottom: scrolled ? "1px solid rgba(65,255,255,0.25)" : "1px solid transparent",
        transition: "all 0.3s ease",
        boxShadow: scrolled ? "0 4px 40px rgba(65,255,255,0.15)" : "none",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          height: 70,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <img
            src="/elama.png"
            alt="Elama AI"
            style={{
              height: 40,
              width: "auto",
              display: "block",
            }}
          />
        </div>

        {/* Center Nav Links */}
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: 36,
          }}
          className="hidden-mobile"
        >
          {links.map((link) => (
            <a
              key={link}
              href="#"
              style={{
                color: "#3a3a4a",
                textDecoration: "none",
                fontSize: 15,
                fontWeight: 500,
                letterSpacing: "0.02em",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#41ffff")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#3a3a4a")}
            >
              {link}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {auth.status !== "authenticated" && (
            <button
              onClick={onSignIn}
              className="hidden-mobile"
              style={{
                background: "transparent",
                border: "1px solid rgba(0,0,0,0.1)",
                borderRadius: 8,
                padding: "9px 16px",
                fontSize: 13,
                fontWeight: 700,
                color: "#3a3a4a",
                cursor: "pointer",
                letterSpacing: "0.02em",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(65,255,255,0.5)";
                (e.currentTarget as HTMLElement).style.color = "#0d0d0d";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,0,0,0.1)";
                (e.currentTarget as HTMLElement).style.color = "#3a3a4a";
              }}
            >
              Sign in
            </button>
          )}
          <button
            onClick={onStartCreating}
            style={{
              backgroundColor: "#41ffff",
              color: "#0d0d0d",
              border: "none",
              borderRadius: 8,
              padding: "10px 22px",
              fontSize: 14,
              fontWeight: 800,
              cursor: "pointer",
              letterSpacing: "0.03em",
              boxShadow: "0 0 25px rgba(65,255,255,0.6), inset 0 2px 0 rgba(255,255,255,0.3)",
              transition: "all 0.3s ease",
              display: "flex",
              alignItems: "center",
              gap: 7,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow =
                "0 0 40px rgba(65,255,255,0.8), inset 0 2px 0 rgba(255,255,255,0.4)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-1px) scale(1.05)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow =
                "0 0 25px rgba(65,255,255,0.6), inset 0 2px 0 rgba(255,255,255,0.3)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0) scale(1)";
            }}
          >
            {auth.status === "authenticated" ? (
              <>
                Open Studio
                <ArrowRight size={14} strokeWidth={3} />
              </>
            ) : (
              "Start Creating"
            )}
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: "none",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#0d0d0d",
            }}
            className="mobile-menu-btn"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            backgroundColor: "white",
            borderTop: "1px solid rgba(65,255,255,0.2)",
            padding: "16px 24px 24px",
          }}
        >
          {links.map((link) => (
            <a
              key={link}
              href="#"
              style={{
                display: "block",
                color: "#3a3a4a",
                textDecoration: "none",
                fontSize: 16,
                fontWeight: 500,
                padding: "12px 0",
                borderBottom: "1px solid rgba(0,0,0,0.05)",
              }}
            >
              {link}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
