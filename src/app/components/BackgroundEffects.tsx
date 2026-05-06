import React from "react";
import { Heart, MessageCircle, Play, Sparkles, Hash, Star } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

function FloatingElement({
  children,
  style,
  delay = 0,
  duration = 8,
}: {
  children: React.ReactNode;
  style: React.CSSProperties;
  delay?: number;
  duration?: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        animation: `bg-float ${duration}s ease-in-out ${delay}s infinite alternate`,
        pointerEvents: "none",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function BackgroundEffects() {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        overflow: "hidden",
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      <style>{`
        @keyframes bg-float {
          0% { transform: translateY(0) rotate(0deg); }
          100% { transform: translateY(-30px) rotate(5deg); }
        }
        @keyframes schematic-pulse {
          0%, 100% { opacity: 0.03; }
          50% { opacity: 0.08; }
        }
      `}</style>
      
      {/* 1. The Background Grid and Glows */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(rgba(65,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(65,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          animation: "schematic-pulse 10s ease-in-out infinite",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at 10% 20%, rgba(65,255,255,0.08) 0%, transparent 40%), radial-gradient(circle at 90% 60%, rgba(65,255,255,0.06) 0%, transparent 40%)",
        }}
      />
      
      {/* 2. Massive Explosion of Floating UI Snippets & Mockups */}
      {/* Left side cluster */}
      <FloatingElement style={{ top: "15%", left: "5%", opacity: 0.8, filter: "blur(2px)" }} delay={0} duration={6}>
        <div style={{ padding: "10px 16px", background: "rgba(255,255,255,0.9)", border: "1px solid #41ffff", borderRadius: 12, boxShadow: "0 10px 30px rgba(65,255,255,0.15)" }}>
          <p style={{ fontSize: 12, fontWeight: 700, margin: 0 }}>Viral Hook Generated 🚀</p>
        </div>
      </FloatingElement>

      <FloatingElement style={{ top: "25%", left: "10%", transform: "rotate(-10deg)" }} delay={1} duration={7}>
        <div style={{ width: 140, height: 220, borderRadius: 16, overflow: "hidden", border: "2px solid rgba(65,255,255,0.4)", boxShadow: "0 0 40px rgba(65,255,255,0.2)" }}>
          <ImageWithFallback src="https://images.unsplash.com/photo-1762340277682-abb579ffa03c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aWt0b2slMjBtb2JpbGUlMjBzY3JlZW4lMjBhcHB8ZW58MXx8fHwxNzc3OTc1ODk1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="TikTok Mockup" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", bottom: 10, left: 10, background: "rgba(0,0,0,0.5)", padding: "4px 8px", borderRadius: 8, backdropFilter: "blur(4px)" }}>
            <span style={{ color: "white", fontSize: 10, fontWeight: "bold" }}>@creator</span>
          </div>
        </div>
      </FloatingElement>

      <FloatingElement style={{ top: "45%", left: "2%", opacity: 0.5, filter: "blur(4px)" }} delay={2}>
        <Heart size={48} color="#41ffff" fill="rgba(65,255,255,0.2)" />
      </FloatingElement>

      <FloatingElement style={{ top: "60%", left: "12%" }} delay={1.5}>
        <div style={{ display: "flex", gap: 8, background: "white", padding: 12, borderRadius: 100, border: "1px solid rgba(65,255,255,0.3)", boxShadow: "0 4px 20px rgba(65,255,255,0.1)" }}>
          <MessageCircle size={16} color="#0d0d0d" />
          <span style={{ fontSize: 12, fontWeight: 600, color: "#0d0d0d" }}>"This is exactly what I needed!"</span>
        </div>
      </FloatingElement>

      <FloatingElement style={{ top: "80%", left: "5%", filter: "blur(1px)" }} delay={0.5}>
         <div style={{ width: 120, height: 120, borderRadius: "50%", background: "radial-gradient(circle, rgba(65,255,255,0.1) 0%, transparent 70%)" }} />
      </FloatingElement>

      {/* Right side cluster */}
      <FloatingElement style={{ top: "10%", right: "8%", filter: "blur(1px)" }} delay={0.3}>
        <div style={{ width: 180, padding: 12, background: "white", borderRadius: 12, border: "1.5px solid rgba(65,255,255,0.2)", boxShadow: "0 10px 40px rgba(65,255,255,0.1)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#41ffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Star size={12} color="#0d0d0d" />
            </div>
            <span style={{ fontSize: 11, fontWeight: 700 }}>IG Caption</span>
          </div>
          <p style={{ fontSize: 10, color: "#555", margin: 0, lineHeight: 1.4 }}>"POV: You found the ultimate cheat code for content creation... 🤯"</p>
        </div>
      </FloatingElement>

      <FloatingElement style={{ top: "30%", right: "5%", transform: "rotate(15deg)" }} delay={2.5}>
        <div style={{ width: 150, height: 150, borderRadius: 20, overflow: "hidden", border: "2px solid rgba(65,255,255,0.5)", boxShadow: "0 0 30px rgba(65,255,255,0.2)" }}>
          <ImageWithFallback src="https://images.unsplash.com/photo-1631270403150-25cdb7749239?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnN0YWdyYW0lMjBmZWVkJTIwcGhvdG98ZW58MXx8fHwxNzc3OTc1ODk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="Instagram Mockup" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </FloatingElement>

      <FloatingElement style={{ top: "55%", right: "10%", filter: "blur(3px)", opacity: 0.6 }} delay={1.2}>
         <Play size={64} color="#41ffff" fill="rgba(65,255,255,0.2)" />
      </FloatingElement>

      <FloatingElement style={{ top: "75%", right: "8%" }} delay={0.8}>
        <div style={{ background: "rgba(255,255,255,0.8)", backdropFilter: "blur(10px)", padding: "12px 20px", borderRadius: 12, border: "1px solid #41ffff", boxShadow: "0 0 20px rgba(65,255,255,0.2)" }}>
          <span style={{ fontSize: 14, fontWeight: 800, background: "linear-gradient(90deg, #0d0d0d, #41ffff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            +10k Views
          </span>
        </div>
      </FloatingElement>
      
      {/* Center ambient elements */}
      <FloatingElement style={{ top: "40%", left: "50%", transform: "translateX(-50%)", filter: "blur(60px)", opacity: 0.3 }} delay={0} duration={10}>
         <div style={{ width: 400, height: 400, borderRadius: "50%", background: "#41ffff" }} />
      </FloatingElement>

      <FloatingElement style={{ top: "15%", left: "40%" }} delay={1.8}>
         <Hash size={32} color="#41ffff" opacity={0.4} />
      </FloatingElement>

      <FloatingElement style={{ top: "85%", right: "45%" }} delay={2.1}>
         <Sparkles size={24} color="#41ffff" opacity={0.5} />
      </FloatingElement>
    </div>
  );
}
