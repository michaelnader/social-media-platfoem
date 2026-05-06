import { useState, useEffect } from "react";
import { Send, Hash, Heart, Play, Star, Zap, Video, Camera, Mic, Share2, MessageCircle, Sparkles } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const ELAMA_RESPONSE = `Campaign generated! 🚀 Here are your assets:

**Viral Reel Concept:**
"POV: You found the ultimate AI cheat code..."`;

const TYPING_SPEED = 20;

export function ChatShowcase() {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [inputValue, setInputValue] = useState("");
  const [started, setStarted] = useState(false);
  const [showMedia, setShowMedia] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!started) return;
    setDisplayedText("");
    setIsTyping(true);
    let i = 0;
    const interval = setInterval(() => {
      if (i < ELAMA_RESPONSE.length) {
        setDisplayedText(ELAMA_RESPONSE.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setIsTyping(false);
        setTimeout(() => setShowMedia(true), 400);
      }
    }, TYPING_SPEED);
    return () => clearInterval(interval);
  }, [started]);

  const formatResponse = (text: string) => {
    return text.split("\n").map((line, i) => {
      if (line.startsWith("**") && line.endsWith("**")) {
        return (
          <span key={i} style={{ display: "block", fontWeight: 700, color: "#fff", marginTop: i > 0 ? 8 : 0, fontSize: 15 }}>
            {line.replace(/\*\*/g, "")}
          </span>
        );
      }
      return (
        <span key={i} style={{ display: "block", lineHeight: 1.6, color: "#cbd5e1" }}>
          {line}
        </span>
      );
    });
  };

  return (
    <section
      style={{
        padding: "40px 24px 120px",
        position: "relative",
        zIndex: 10,
      }}
    >
      <style>{`
        @keyframes pulse-glow-intense {
          0%, 100% { box-shadow: 0 0 40px rgba(65,255,255,0.4), 0 20px 80px rgba(65,255,255,0.15), inset 0 0 0 1px rgba(65,255,255,0.5); }
          50% { box-shadow: 0 0 80px rgba(65,255,255,0.6), 0 30px 100px rgba(65,255,255,0.3), inset 0 0 0 2px rgba(65,255,255,0.8); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes popIn {
          0% { opacity: 0; transform: scale(0.95) translateY(10px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        .chat-command-center {
          animation: pulse-glow-intense 4s ease-in-out infinite;
        }
        .cursor-blink {
          animation: blink 0.8s step-end infinite;
        }
      `}</style>

      {/* Section Label */}
      <div style={{ textAlign: "center", marginBottom: 64 }}>
        <p
          style={{
            fontSize: 14,
            fontWeight: 800,
            color: "#41ffff",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            marginBottom: 16,
            textShadow: "0 0 20px rgba(65,255,255,0.5)"
          }}
        >
          Live Command Center
        </p>
        <h2
          style={{
            fontSize: "clamp(32px, 5vw, 54px)",
            fontWeight: 900,
            color: "#0d0d0d",
            letterSpacing: "-1.5px",
            lineHeight: 1.1,
          }}
        >
          Watch ELAMA Create in{" "}
          <span style={{ color: "#41ffff", textShadow: "0 0 30px rgba(65,255,255,0.4)" }}>Real Time</span>
        </h2>
      </div>

      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          position: "relative",
        }}
      >
        {/* Chat Command Center */}
        <div
          className="chat-command-center"
          style={{
            backgroundColor: "#07070a", // Deep Navy/Black core
            borderRadius: 24,
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* Top structural border decoration */}
          <div style={{ position: "absolute", top: 0, left: "20%", right: "20%", height: 2, background: "linear-gradient(90deg, transparent, #41ffff, transparent)", opacity: 0.8 }} />

          {/* Header */}
          <div
            style={{
              padding: "20px 24px",
              borderBottom: "1px solid rgba(65,255,255,0.15)",
              display: "flex",
              alignItems: "center",
              gap: 16,
              background: "linear-gradient(180deg, rgba(65,255,255,0.08) 0%, transparent 100%)",
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: "#41ffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 0 20px rgba(65,255,255,0.6), inset 0 2px 5px rgba(255,255,255,0.5)",
              }}
            >
              <Zap size={22} color="#0d0d0d" fill="#0d0d0d" />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 18, color: "#ffffff", letterSpacing: "0.02em" }}>ELAMA CORE</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: "#41ffff",
                    boxShadow: "0 0 10px rgba(65,255,255,1)",
                  }}
                />
                <span style={{ fontSize: 13, color: "#41ffff", fontWeight: 600, letterSpacing: "0.05em" }}>SYSTEM ACTIVE</span>
              </div>
            </div>
            <div style={{ marginLeft: "auto", display: "flex", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.05)", padding: "6px 12px", borderRadius: 8 }}>
                <Video size={14} color="#a1a1aa" />
                <Camera size={14} color="#a1a1aa" />
                <Mic size={14} color="#a1a1aa" />
              </div>
            </div>
          </div>

          {/* Chat Messages */}
          <div style={{ padding: "30px 24px", minHeight: 450, maxHeight: 600, overflowY: "auto", backgroundImage: "radial-gradient(circle at 50% 50%, rgba(65,255,255,0.03) 0%, transparent 60%)" }}>
            
            {/* User Message */}
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 28 }}>
              <div
                style={{
                  backgroundColor: "rgba(255,255,255,0.1)",
                  color: "#ffffff",
                  borderRadius: "20px 20px 4px 20px",
                  padding: "16px 20px",
                  maxWidth: "75%",
                  fontSize: 15,
                  lineHeight: 1.6,
                  border: "1px solid rgba(255,255,255,0.1)",
                  backdropFilter: "blur(10px)",
                }}
              >
                Launch a multi-platform campaign for my AI content tool. Need a viral reel and a stunning IG post mockup.
              </div>
            </div>

            {/* ELAMA Response */}
            <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  backgroundColor: "#41ffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 0 15px rgba(65,255,255,0.6)",
                  flexShrink: 0,
                  marginTop: 4,
                }}
              >
                <Zap size={18} color="#0d0d0d" fill="#0d0d0d" />
              </div>
              
              <div style={{ maxWidth: "85%", width: "100%" }}>
                <div
                  style={{
                    backgroundColor: "rgba(65,255,255,0.05)",
                    border: "1px solid rgba(65,255,255,0.25)",
                    borderRadius: "4px 20px 20px 20px",
                    padding: "18px 24px",
                    fontSize: 14.5,
                    color: "#e2e8f0",
                    lineHeight: 1.6,
                    whiteSpace: "pre-line",
                    boxShadow: "inset 0 0 20px rgba(65,255,255,0.02)",
                  }}
                >
                  {displayedText ? (
                    <>
                      {formatResponse(displayedText)}
                      {isTyping && (
                        <span
                          className="cursor-blink"
                          style={{
                            display: "inline-block",
                            width: 3,
                            height: 16,
                            backgroundColor: "#41ffff",
                            marginLeft: 4,
                            verticalAlign: "middle",
                            boxShadow: "0 0 8px #41ffff",
                          }}
                        />
                      )}
                    </>
                  ) : (
                    <span style={{ color: "#41ffff", opacity: 0.7, fontStyle: "italic" }}>Synthesizing campaign assets...</span>
                  )}
                </div>

                {/* Rich Media Response Container */}
                {showMedia && (
                  <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, animation: "popIn 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards" }}>
                    
                    {/* Reel Mockup */}
                    <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(65,255,255,0.15)", borderRadius: 16, padding: 12 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                        <Video size={16} color="#41ffff" />
                        <span style={{ color: "#41ffff", fontSize: 13, fontWeight: 700 }}>Generated Reel</span>
                      </div>
                      <div style={{ position: "relative", width: "100%", aspectRatio: "9/16", borderRadius: 12, overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)" }}>
                         <ImageWithFallback src="https://images.unsplash.com/photo-1762340277682-abb579ffa03c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aWt0b2slMjBtb2JpbGUlMjBzY3JlZW4lMjBhcHB8ZW58MXx8fHwxNzc3OTc1ODk1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="Reel Mockup" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                         {/* Play overlay */}
                         <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.3)" }}>
                           <div style={{ width: 48, height: 48, borderRadius: "50%", background: "rgba(65,255,255,0.2)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(65,255,255,0.5)" }}>
                             <Play size={20} color="#41ffff" fill="#41ffff" style={{ marginLeft: 4 }} />
                           </div>
                         </div>
                         {/* Text overlay */}
                         <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: 12, background: "linear-gradient(0deg, rgba(0,0,0,0.8) 0%, transparent 100%)" }}>
                            <p style={{ color: "white", fontSize: 11, fontWeight: 600, margin: 0 }}>POV: AI does all the work for you 🤯</p>
                         </div>
                      </div>
                    </div>

                    {/* Instagram Post Mockup */}
                    <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(65,255,255,0.15)", borderRadius: 16, padding: 12 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                        <Camera size={16} color="#41ffff" />
                        <span style={{ color: "#41ffff", fontSize: 13, fontWeight: 700 }}>Instagram Carousel</span>
                      </div>
                      <div style={{ position: "relative", width: "100%", aspectRatio: "1/1", borderRadius: 12, overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)", marginBottom: 10 }}>
                         <ImageWithFallback src="https://images.unsplash.com/photo-1763771787104-6fa25b9becc1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBuZW9uJTIwY3lhbiUyMGFic3RyYWN0JTIwZ2VvbWV0cmljfGVufDF8fHx8MTc3Nzk3NTkwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="Post Mockup" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      </div>
                      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                        <Heart size={18} color="#fff" />
                        <MessageCircle size={18} color="#fff" />
                        <Share2 size={18} color="#fff" />
                        <div style={{ marginLeft: "auto", display: "flex", gap: 4 }}>
                          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#41ffff" }} />
                          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "rgba(255,255,255,0.2)" }} />
                          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "rgba(255,255,255,0.2)" }} />
                        </div>
                      </div>
                      <p style={{ color: "#cbd5e1", fontSize: 11, marginTop: 8, lineHeight: 1.4 }}>
                        <strong style={{ color: "white" }}>@elama</strong> 10x your output in seconds...
                      </p>
                    </div>

                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Input Command Line */}
          <div
            style={{
              padding: "20px 24px",
              borderTop: "1px solid rgba(65,255,255,0.2)",
              backgroundColor: "rgba(0,0,0,0.4)",
              backdropFilter: "blur(20px)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                backgroundColor: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(65,255,255,0.4)",
                borderRadius: 16,
                padding: "12px 18px",
                transition: "all 0.3s",
                boxShadow: "inset 0 0 10px rgba(0,0,0,0.5)",
              }}
            >
              <Sparkles size={18} color="#41ffff" />
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Command ELAMA to generate..."
                style={{
                  flex: 1,
                  border: "none",
                  outline: "none",
                  backgroundColor: "transparent",
                  fontSize: 15,
                  color: "#ffffff",
                }}
              />
              <button
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  backgroundColor: "#41ffff",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 0 20px rgba(65,255,255,0.5)",
                  transition: "all 0.2s",
                  flexShrink: 0,
                }}
              >
                <Send size={18} color="#0d0d0d" />
              </button>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12, padding: "0 4px" }}>
              <p style={{ fontSize: 12, color: "#8b8b9f", margin: 0 }}>System ready. Awaiting prompt.</p>
              <div style={{ display: "flex", gap: 12 }}>
                {['TikTok', 'Instagram', 'YouTube'].map(platform => (
                  <span key={platform} style={{ fontSize: 11, color: "#41ffff", fontWeight: 600, opacity: 0.8, background: "rgba(65,255,255,0.1)", padding: "2px 8px", borderRadius: 100 }}>
                    {platform}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
