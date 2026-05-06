import { ArrowRight, Sparkles, MessageSquare } from "lucide-react";

export function Hero({ onStartCreating }: { onStartCreating?: () => void }) {
  return (
    <section
      style={{
        paddingTop: 180,
        paddingBottom: 100,
        textAlign: "center",
        position: "relative",
        zIndex: 10,
        overflow: "visible",
      }}
    >
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          padding: "0 24px",
          position: "relative",
        }}
      >
        {/* Floating Prompt Bubbles around Hero */}
        <div style={{ position: "absolute", top: -20, left: -40, animation: "float 6s ease-in-out infinite" }}>
          <div style={{ background: "rgba(255,255,255,0.9)", border: "1px solid rgba(65,255,255,0.4)", padding: "8px 14px", borderRadius: "16px 16px 4px 16px", boxShadow: "0 10px 25px rgba(65,255,255,0.15)", display: "flex", gap: 6, alignItems: "center" }}>
            <MessageSquare size={14} color="#41ffff" />
            <span style={{ fontSize: 12, fontWeight: 700, color: "#0d0d0d" }}>"Create a viral reel script..."</span>
          </div>
        </div>

        <div style={{ position: "absolute", bottom: 80, right: -60, animation: "float 7s ease-in-out 1s infinite alternate" }}>
          <div style={{ background: "rgba(255,255,255,0.9)", border: "1px solid rgba(65,255,255,0.4)", padding: "8px 14px", borderRadius: "16px 16px 16px 4px", boxShadow: "0 10px 25px rgba(65,255,255,0.15)", display: "flex", gap: 6, alignItems: "center" }}>
            <MessageSquare size={14} color="#41ffff" />
            <span style={{ fontSize: 12, fontWeight: 700, color: "#0d0d0d" }}>"Write 5 hook ideas..."</span>
          </div>
        </div>

        {/* Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            backgroundColor: "rgba(65,255,255,0.08)",
            border: "1px solid rgba(65,255,255,0.3)",
            borderRadius: 100,
            padding: "8px 20px",
            marginBottom: 36,
            boxShadow: "0 0 20px rgba(65,255,255,0.15)",
          }}
        >
          <Sparkles size={14} color="#41ffff" />
          <span
            style={{
              fontSize: 13,
              fontWeight: 800,
              color: "#41ffff",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            AI-Powered Command Center
          </span>
        </div>

        {/* Headline */}
        <h1
          style={{
            fontSize: "clamp(46px, 8vw, 92px)",
            fontWeight: 900,
            color: "#0d0d0d",
            lineHeight: 1.05,
            letterSpacing: "-3px",
            marginBottom: 28,
            position: "relative",
          }}
        >
          One Prompt.{" "}
          <br className="mobile-break" />
          <span
            style={{
              position: "relative",
              display: "inline-block",
            }}
          >
            {/* The actual text */}
            <span
              style={{
                color: "#41ffff",
                WebkitTextStroke: "1px rgba(0,0,0,0.1)",
                textShadow: "0 0 40px rgba(65,255,255,0.6), 0 0 80px rgba(65,255,255,0.3)",
              }}
            >
              Infinite
            </span>
          </span>{" "}
          Content.
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: "clamp(18px, 2.5vw, 22px)",
            fontWeight: 500,
            color: "#4a4a5e",
            lineHeight: 1.6,
            marginBottom: 50,
            maxWidth: 680,
            margin: "0 auto 50px",
          }}
        >
          Your personal hyper-intelligent content command center. Just tell ELAMA what you want, and watch it manifest entire multi-platform campaigns instantly.
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={onStartCreating}
            style={{
              backgroundColor: "#41ffff",
              color: "#0d0d0d",
              border: "none",
              borderRadius: 12,
              padding: "18px 40px",
              fontSize: 18,
              fontWeight: 800,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 10,
              boxShadow: "0 0 40px rgba(65,255,255,0.6), 0 10px 30px rgba(65,255,255,0.3), inset 0 2px 0 rgba(255,255,255,0.4)",
              transition: "all 0.3s cubic-bezier(0.25, 1, 0.5, 1)",
              letterSpacing: "0.02em",
              position: "relative",
              overflow: "hidden",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow =
                "0 0 60px rgba(65,255,255,0.8), 0 15px 40px rgba(65,255,255,0.4), inset 0 2px 0 rgba(255,255,255,0.5)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-4px) scale(1.02)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow =
                "0 0 40px rgba(65,255,255,0.6), 0 10px 30px rgba(65,255,255,0.3), inset 0 2px 0 rgba(255,255,255,0.4)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0) scale(1)";
            }}
          >
            Start Creating Free
            <ArrowRight size={20} strokeWidth={3} />
          </button>
        </div>

        {/* Social proof micro-text */}
        <div style={{ marginTop: 40, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <div style={{ display: "flex", gap: -5 }}>
             {[1,2,3,4,5].map((i) => (
                <div key={i} style={{ width: 32, height: 32, borderRadius: "50%", border: "2px solid white", background: "#f0f0f5", marginLeft: i > 1 ? -12 : 0, zIndex: 10 - i, overflow: "hidden" }}>
                  <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" style={{ width: "100%", height: "100%" }} />
                </div>
             ))}
          </div>
          <p
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: "#7a7a92",
              letterSpacing: "0.02em",
            }}
          >
            Over <strong style={{ color: "#0d0d0d" }}>50,000+</strong> creators are scaling with ELAMA
          </p>
        </div>
      </div>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        @media (min-width: 768px) {
          .mobile-break { display: none; }
        }
      `}</style>
    </section>
  );
}
