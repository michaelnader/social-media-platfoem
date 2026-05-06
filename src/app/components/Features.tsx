import { FileText, Hash, Video, Linkedin, Instagram, Youtube, Zap, RefreshCw, Globe } from "lucide-react";

const features = [
  {
    icon: <FileText size={22} color="#41ffff" />,
    title: "Script Generator",
    desc: "Full video scripts for TikTok, Reels, and YouTube Shorts — structured with hooks, body, and CTAs.",
  },
  {
    icon: <Hash size={22} color="#41ffff" />,
    title: "Caption & Hashtag Packs",
    desc: "Platform-optimized captions with trending hashtag sets to maximize reach and discoverability.",
  },
  {
    icon: <Video size={22} color="#41ffff" />,
    title: "Content Concepts",
    desc: "Never run out of ideas. ELAMA generates 10+ unique video concepts from a single niche prompt.",
  },
  {
    icon: <Globe size={22} color="#41ffff" />,
    title: "Multi-Platform Output",
    desc: "One prompt, formatted for 6+ platforms. LinkedIn posts, tweets, Pinterest pins, and more.",
  },
  {
    icon: <RefreshCw size={22} color="#41ffff" />,
    title: "Instant Repurposing",
    desc: "Turn one piece of content into 10 formats. Blog → threads, video → carousel, podcast → post.",
  },
  {
    icon: <Zap size={22} color="#41ffff" />,
    title: "Lightning Fast",
    desc: "Generate a full content week in seconds. No waiting, no editing blocks, no creative burnout.",
  },
];

const platforms = [
  { icon: <Instagram size={20} />, name: "Instagram" },
  { icon: <Youtube size={20} />, name: "YouTube" },
  { icon: <Linkedin size={20} />, name: "LinkedIn" },
  { icon: <span style={{ fontSize: 16, fontWeight: 900 }}>𝕏</span>, name: "X / Twitter" },
  { icon: <Video size={20} />, name: "TikTok" },
  { icon: <Globe size={20} />, name: "Pinterest" },
];

export function Features() {
  return (
    <section
      style={{
        backgroundColor: "transparent",
        padding: "80px 24px 100px",
        position: "relative",
        zIndex: 10,
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <p
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: "#41ffff",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            Everything You Need
          </p>
          <h2
            style={{
              fontSize: "clamp(26px, 4vw, 42px)",
              fontWeight: 800,
              color: "#0d0d0d",
              letterSpacing: "-1px",
              lineHeight: 1.2,
            }}
          >
            Built for Creators Who{" "}
            <span style={{ color: "#41ffff" }}>Move Fast</span>
          </h2>
        </div>

        {/* Feature Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 24,
            marginBottom: 80,
          }}
        >
          {features.map((f, i) => (
            <div
              key={i}
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid rgba(65,255,255,0.15)",
                borderRadius: 16,
                padding: "28px 24px",
                transition: "all 0.25s ease",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(65,255,255,0.5)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 8px 40px rgba(65,255,255,0.1)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(65,255,255,0.15)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 12,
                  backgroundColor: "rgba(65,255,255,0.08)",
                  border: "1px solid rgba(65,255,255,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 16,
                }}
              >
                {f.icon}
              </div>
              <h3
                style={{
                  fontSize: 17,
                  fontWeight: 700,
                  color: "#0d0d0d",
                  marginBottom: 8,
                  letterSpacing: "-0.3px",
                }}
              >
                {f.title}
              </h3>
              <p style={{ fontSize: 14, color: "#606080", lineHeight: 1.65 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Platform badges */}
        <div style={{ textAlign: "center" }}>
          <p
            style={{
              fontSize: 13,
              color: "#9090a8",
              marginBottom: 20,
              letterSpacing: "0.02em",
            }}
          >
            Works across all major platforms
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            {platforms.map((p, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  backgroundColor: "#ffffff",
                  border: "1px solid rgba(65,255,255,0.2)",
                  borderRadius: 100,
                  padding: "8px 16px",
                  color: "#3a3a4a",
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                <span style={{ color: "#41ffff" }}>{p.icon}</span>
                {p.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
