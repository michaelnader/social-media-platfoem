import { useState, useRef, useEffect, useMemo, useCallback } from "react";
import {
  Send,
  Sparkles,
  Zap,
  ArrowLeft,
  Plus,
  MessageSquare,
  Video,
  Hash,
  Search,
  Paperclip,
  Mic,
  Copy,
  RefreshCw,
  Crown,
  ArrowDown,
  Wand2,
  Film,
  Image as ImageIcon,
  FileText,
  TrendingUp,
  Lightbulb,
  Target,
  Play,
  Heart,
  Share2,
  Check,
  Camera,
  CornerDownLeft,
  LogOut,
  Trash2,
  Loader2,
} from "lucide-react";
import { useAuth } from "../../lib/auth";
import { api, type ChatSummary } from "../../lib/api";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  attachments?: AttachmentBlock[];
  streaming?: boolean;
};

type AttachmentBlock =
  | { kind: "reel"; title: string; caption: string; image: string }
  | { kind: "caption"; platform: string; text: string; hashtags: string[] }
  | { kind: "hashtags"; tags: string[] }
  | { kind: "outline"; title: string; bullets: string[] };

type Mode = {
  id: string;
  label: string;
  icon: typeof Wand2;
  desc: string;
};

const MODES: Mode[] = [
  { id: "all", label: "All-in-one", icon: Wand2, desc: "Full multi-platform campaign" },
  { id: "reel", label: "Image", icon: ImageIcon, desc: "AI-generated image" },
  { id: "caption", label: "Caption", icon: FileText, desc: "IG / TikTok captions" },
  { id: "strategy", label: "Strategy", icon: Target, desc: "Growth & positioning" },
];

const PROMPT_CARDS = [
  {
    icon: Film,
    title: "Viral Reel Script",
    prompt: "Write a 30-second reel script with a strong hook for my AI productivity tool.",
    accent: "Reel",
  },
  {
    icon: TrendingUp,
    title: "Multi-Platform Campaign",
    prompt: "Plan a 7-day launch campaign across TikTok, Instagram, and YouTube Shorts.",
    accent: "Campaign",
  },
  {
    icon: Lightbulb,
    title: "5 Hook Variations",
    prompt: "Give me 5 hook openings for a video about how I 10x'd my output with AI.",
    accent: "Ideation",
  },
  {
    icon: Hash,
    title: "Hashtag Stack",
    prompt: "Build a hashtag stack mixing high-volume, niche, and branded tags for AI creators.",
    accent: "SEO",
  },
];

function bucketDate(iso: string): "Today" | "Yesterday" | "Last 7 days" | "Older" {
  const d = new Date(iso.replace(" ", "T") + "Z");
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return "Last 7 days";
  return "Older";
}

const QUICK_REPLIES: Record<string, AttachmentBlock[]> = {
  reel: [
    {
      kind: "reel",
      title: "Generated Reel · 0:30",
      caption: "POV: AI just did 8 hours of work in 8 seconds 🤯",
      image:
        "https://images.unsplash.com/photo-1762340277682-abb579ffa03c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
    },
    {
      kind: "outline",
      title: "Beat-by-beat",
      bullets: [
        "0–3s · Hook: contrarian question",
        "3–10s · Problem: the old workflow pain",
        "10–22s · Reveal: the AI shortcut in action",
        "22–30s · CTA: link in bio + reply with your niche",
      ],
    },
  ],
  caption: [
    {
      kind: "caption",
      platform: "Instagram",
      text: "Built a launch campaign in the time it took to make coffee ☕\n\nELAMA is the cheat code creators have been waiting for.",
      hashtags: ["#aitools", "#contentcreator", "#productivity", "#elamaai"],
    },
  ],
  hashtags: [
    {
      kind: "hashtags",
      tags: [
        "#aitools",
        "#contentstrategy",
        "#creatoreconomy",
        "#shortform",
        "#viralmarketing",
        "#contentcreator",
        "#aiforcreators",
        "#elama",
        "#growthhacking",
        "#socialmediatips",
      ],
    },
  ],
  campaign: [
    {
      kind: "reel",
      title: "Day 1 · Hook Reel",
      caption: "The AI cheat code creators have been hiding 🤫",
      image:
        "https://images.unsplash.com/photo-1762340277682-abb579ffa03c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
    },
    {
      kind: "caption",
      platform: "Instagram · Day 2",
      text: "Three creators. Same niche. One difference.\nThey're using ELAMA. You're not — yet.",
      hashtags: ["#aicreators", "#elama", "#contentstrategy"],
    },
    {
      kind: "outline",
      title: "7-Day Sequence",
      bullets: [
        "Day 1 · Curiosity hook reel",
        "Day 2 · Social proof carousel",
        "Day 3 · Behind-the-scenes process",
        "Day 4 · Tutorial / demo",
        "Day 5 · Customer story",
        "Day 6 · Bold POV / hot take",
        "Day 7 · CTA + offer",
      ],
    },
  ],
};

function pickAttachments(prompt: string): AttachmentBlock[] {
  const p = prompt.toLowerCase();
  if (p.includes("hashtag")) return QUICK_REPLIES.hashtags;
  if (p.includes("caption") || p.includes("post")) return QUICK_REPLIES.caption;
  if (p.includes("campaign") || p.includes("launch") || p.includes("multi"))
    return QUICK_REPLIES.campaign;
  return QUICK_REPLIES.reel;
}

export function ChatScreen({ onBack }: { onBack: () => void }) {
  const auth = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [mode, setMode] = useState<string>("all");
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const [search, setSearch] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [composerFocused, setComposerFocused] = useState(false);

  const [chats, setChats] = useState<ChatSummary[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [loadingChats, setLoadingChats] = useState(true);
  const [loadingChat, setLoadingChat] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const isEmpty = messages.length === 0;
  const userName = auth.status === "authenticated" ? auth.user.name : "";
  const userPlan = auth.status === "authenticated" ? auth.user.plan : "free";
  const userInitial = userName ? userName.trim().charAt(0).toUpperCase() : "?";

  const refreshChats = useCallback(async () => {
    try {
      const { chats } = await api.chats.list();
      setChats(chats);
    } catch {
      /* ignore — sidebar gracefully empty */
    } finally {
      setLoadingChats(false);
    }
  }, []);

  useEffect(() => {
    refreshChats();
  }, [refreshChats]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isThinking]);

  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight, 180) + "px";
  }, [input]);

  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = el.scrollHeight - el.scrollTop - el.clientHeight;
    setShowScrollBtn(distance > 200);
  };

  const startNewChat = () => {
    setActiveChatId(null);
    setMessages([]);
    textareaRef.current?.focus();
  };

  const openChat = async (id: string) => {
    if (id === activeChatId) return;
    setLoadingChat(true);
    setActiveChatId(id);
    setMessages([]);
    try {
      const { chat, messages: msgs } = await api.chats.get(id);
      setMode(chat.mode);
      setMessages(
        msgs
          .filter((m) => m.role !== "system")
          .map((m) => ({
            id: m.id,
            role: m.role as "user" | "assistant",
            content: m.content,
            attachments: m.role === "assistant" ? pickAttachments(m.content) : undefined,
          }))
      );
    } catch {
      setMessages([]);
    } finally {
      setLoadingChat(false);
    }
  };

  const deleteChat = async (id: string) => {
    setChats((prev) => prev.filter((c) => c.id !== id));
    if (id === activeChatId) startNewChat();
    try {
      await api.chats.remove(id);
    } catch {
      refreshChats();
    }
  };

  const streamReply = (assistantId: string, fullText: string, attachments: AttachmentBlock[]) => {
    let i = 0;
    const interval = setInterval(() => {
      i += 3;
      setMessages((m) =>
        m.map((msg) =>
          msg.id === assistantId ? { ...msg, content: fullText.slice(0, i) } : msg
        )
      );
      if (i >= fullText.length) {
        clearInterval(interval);
        setMessages((m) =>
          m.map((msg) =>
            msg.id === assistantId
              ? { ...msg, content: fullText, streaming: false, attachments }
              : msg
          )
        );
        setIsThinking(false);
      }
    }, 18);
  };

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isThinking) return;

    const tempUserId = `tmp_u_${Date.now()}`;
    const tempAssistantId = `tmp_a_${Date.now() + 1}`;
    setMessages((m) => [
      ...m,
      { id: tempUserId, role: "user", content: trimmed },
      { id: tempAssistantId, role: "assistant", content: "", streaming: true },
    ]);
    setInput("");
    setIsThinking(true);

    try {
      let chatId = activeChatId;
      if (!chatId) {
        const { chat } = await api.chats.create({
          title: trimmed.length > 60 ? trimmed.slice(0, 57) + "…" : trimmed,
          mode,
        });
        chatId = chat.id;
        setActiveChatId(chatId);
        setChats((prev) => [chat, ...prev]);
      }

      const { messages: returned } = await api.chats.sendMessage(chatId, trimmed);
      const userMsg = returned.find((m) => m.role === "user");
      const assistantMsg = returned.find((m) => m.role === "assistant");

      if (!assistantMsg) throw new Error("No assistant reply");

      const attachments = pickAttachments(trimmed);
      setMessages((m) =>
        m.map((msg) => {
          if (msg.id === tempUserId && userMsg)
            return { ...msg, id: userMsg.id, content: userMsg.content };
          if (msg.id === tempAssistantId)
            return { ...msg, id: assistantMsg.id, content: "", streaming: true };
          return msg;
        })
      );

      streamReply(assistantMsg.id, assistantMsg.content, attachments);

      setChats((prev) => {
        const existing = prev.find((c) => c.id === chatId);
        if (!existing) return prev;
        return [
          { ...existing, updatedAt: new Date().toISOString() },
          ...prev.filter((c) => c.id !== chatId),
        ];
      });
    } catch (err) {
      setIsThinking(false);
      setMessages((m) =>
        m.map((msg) =>
          msg.id === tempAssistantId
            ? {
                ...msg,
                content:
                  err instanceof Error && err.message
                    ? `Couldn't reach the core: ${err.message}`
                    : "Couldn't reach the core. Please try again.",
                streaming: false,
              }
            : msg
        )
      );
    }
  };

  const handleKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  };

  const copy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const regenerate = (id: string) => {
    const idx = messages.findIndex((m) => m.id === id && m.role === "assistant");
    if (idx <= 0) return;
    const userMsg = [...messages.slice(0, idx)].reverse().find((m) => m.role === "user");
    if (!userMsg) return;
    setMessages((m) => m.filter((msg) => msg.id !== id));
    send(userMsg.content);
  };

  const groupedConvos = useMemo(() => {
    const filtered = chats.filter((c) =>
      c.title.toLowerCase().includes(search.toLowerCase())
    );
    const groups: Record<string, ChatSummary[]> = {};
    filtered.forEach((c) => {
      const bucket = bucketDate(c.updatedAt);
      groups[bucket] = groups[bucket] || [];
      groups[bucket].push(c);
    });
    return groups;
  }, [chats, search]);

  return (
    <div
      style={{
        height: "100vh",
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
        @keyframes msg-pop {
          0% { opacity: 0; transform: translateY(10px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes dot-bounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
          40% { transform: translateY(-5px); opacity: 1; }
        }
        @keyframes hero-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes border-flow {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.95); opacity: 1; }
          100% { transform: scale(1.6); opacity: 0; }
        }

        .msg-row { animation: msg-pop 0.4s cubic-bezier(0.25, 1, 0.5, 1) both; }
        .typing-dot { animation: dot-bounce 1.2s ease-in-out infinite; display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: #41ffff; box-shadow: 0 0 8px #41ffff; margin: 0 2px; }

        .gradient-text {
          background: linear-gradient(90deg, #0d0d0d 0%, #41ffff 50%, #0d0d0d 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: gradient-shift 6s ease-in-out infinite;
        }

        .core-frame {
          position: relative;
        }
        .core-frame::before {
          content: "";
          position: absolute;
          inset: -1px;
          border-radius: 25px;
          background: linear-gradient(90deg, rgba(65,255,255,0.6), rgba(65,255,255,0.1), rgba(65,255,255,0.6));
          background-size: 200% 100%;
          animation: border-flow 8s linear infinite;
          z-index: -1;
          opacity: 0.7;
        }

        .prompt-card {
          transition: transform 0.25s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.25s, border-color 0.25s;
        }
        .prompt-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 50px rgba(65,255,255,0.25), 0 0 0 1px rgba(65,255,255,0.6) !important;
          border-color: rgba(65,255,255,0.6) !important;
        }
        .prompt-card:hover .prompt-card-icon {
          transform: scale(1.1) rotate(-4deg);
          box-shadow: 0 0 30px rgba(65,255,255,0.7) !important;
        }
        .prompt-card-icon { transition: all 0.3s; }

        .quick-chip { transition: all 0.2s; }
        .quick-chip:hover { background: rgba(65,255,255,0.12) !important; border-color: rgba(65,255,255,0.6) !important; transform: translateY(-1px); }
        .quick-chip.active { background: rgba(65,255,255,0.18) !important; border-color: #41ffff !important; color: #ffffff !important; box-shadow: 0 0 15px rgba(65,255,255,0.35); }

        .conv-item { transition: all 0.18s; }
        .conv-item:hover { background: rgba(65,255,255,0.08) !important; border-color: rgba(65,255,255,0.3) !important; transform: translateX(2px); }
        .conv-row:hover .conv-delete { opacity: 1 !important; }
        .conv-delete:hover { background: rgba(255,70,90,0.12) !important; color: #d63b54 !important; }
        @keyframes spin { from { transform: rotate(0); } to { transform: rotate(360deg); } }
        .spin { animation: spin 0.9s linear infinite; }

        .send-btn-active:hover { box-shadow: 0 0 35px rgba(65,255,255,0.85), inset 0 2px 0 rgba(255,255,255,0.45) !important; transform: translateY(-1px) scale(1.05); }
        .ghost-btn { transition: all 0.2s; }
        .ghost-btn:hover { background: rgba(65,255,255,0.08) !important; color: #0d0d0d !important; border-color: rgba(65,255,255,0.4) !important; }

        .msg-action { transition: all 0.18s; opacity: 0; transform: translateY(-2px); }
        .msg-group:hover .msg-action { opacity: 1; transform: translateY(0); }
        .msg-action:hover { background: rgba(65,255,255,0.15) !important; color: #41ffff !important; }

        .composer-shell { transition: all 0.25s; }
        .composer-shell.focused {
          border-color: rgba(65,255,255,0.85) !important;
          box-shadow: 0 0 0 4px rgba(65,255,255,0.1), inset 0 0 12px rgba(0,0,0,0.5) !important;
        }

        .upgrade-card {
          background: linear-gradient(135deg, rgba(65,255,255,0.18) 0%, rgba(65,255,255,0.05) 100%);
          background-size: 200% 200%;
          animation: gradient-shift 8s ease-in-out infinite;
        }

        .pulse-ring-wrap { position: relative; }
        .pulse-ring {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 2px solid #41ffff;
          animation: pulse-ring 2.4s cubic-bezier(0.25, 1, 0.5, 1) infinite;
        }

        .scroll-fade-bottom::after {
          content: "";
          position: absolute;
          left: 0; right: 0; bottom: 0;
          height: 40px;
          background: linear-gradient(180deg, transparent, #eef5f7);
          pointer-events: none;
        }

        @media (max-width: 1024px) {
          .chat-sidebar { width: 240px !important; }
        }
        @media (max-width: 900px) {
          .chat-sidebar { display: none !important; }
        }
        @media (max-width: 720px) {
          .mode-selector { display: none !important; }
          .topbar-extras { gap: 6px !important; }
          .upgrade-text { display: none !important; }
        }
      `}</style>

      {/* Background */}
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
            "radial-gradient(circle at 8% 12%, rgba(65,255,255,0.10) 0%, transparent 45%), radial-gradient(circle at 92% 88%, rgba(65,255,255,0.08) 0%, transparent 45%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Top Bar */}
      <header
        style={{
          position: "relative",
          zIndex: 10,
          backgroundColor: "rgba(255,255,255,0.7)",
          backdropFilter: "blur(24px)",
          borderBottom: "1px solid rgba(65,255,255,0.25)",
          boxShadow: "0 4px 30px rgba(65,255,255,0.08)",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            maxWidth: 1500,
            margin: "0 auto",
            padding: "0 24px",
            height: 70,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, minWidth: 0 }}>
            <button
              onClick={onBack}
              className="ghost-btn"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "transparent",
                border: "1px solid rgba(0,0,0,0.08)",
                borderRadius: 10,
                padding: "8px 14px",
                color: "#3a3a4a",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              <ArrowLeft size={16} />
              Home
            </button>
            <div
              style={{
                width: 1,
                height: 28,
                backgroundColor: "rgba(0,0,0,0.08)",
              }}
            />
            <img
              src="/elama.png"
              alt="Elama AI"
              style={{ height: 36, width: "auto", display: "block" }}
            />
          </div>

          {/* Mode selector */}
          <div
            className="mode-selector"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              background: "rgba(255,255,255,0.6)",
              border: "1px solid rgba(65,255,255,0.25)",
              borderRadius: 12,
              padding: 4,
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.6), 0 4px 14px rgba(65,255,255,0.08)",
            }}
          >
            {MODES.map((m) => {
              const Icon = m.icon;
              const active = m.id === mode;
              return (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  title={m.desc}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "7px 12px",
                    borderRadius: 8,
                    border: "none",
                    background: active
                      ? "linear-gradient(180deg, #41ffff 0%, #2ce6e6 100%)"
                      : "transparent",
                    color: active ? "#0d0d0d" : "#3a3a4a",
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: "pointer",
                    transition: "all 0.2s",
                    boxShadow: active ? "0 4px 14px rgba(65,255,255,0.5)" : "none",
                    letterSpacing: "0.01em",
                  }}
                >
                  <Icon size={13} strokeWidth={active ? 3 : 2.2} />
                  {m.label}
                </button>
              );
            })}
          </div>

          <div
            className="topbar-extras"
            style={{ display: "flex", alignItems: "center", gap: 12 }}
          >
            <div
              className="pulse-ring-wrap"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(65,255,255,0.08)",
                border: "1px solid rgba(65,255,255,0.3)",
                borderRadius: 100,
                padding: "6px 14px",
              }}
            >
              <div style={{ position: "relative", width: 8, height: 8 }}>
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: "#41ffff",
                    boxShadow: "0 0 10px rgba(65,255,255,1)",
                  }}
                />
                <span className="pulse-ring" />
              </div>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  color: "#0d0d0d",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                Core
              </span>
            </div>
            <button
              className="upgrade-card"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                border: "1px solid rgba(65,255,255,0.5)",
                borderRadius: 10,
                padding: "8px 14px",
                color: "#0d0d0d",
                fontSize: 13,
                fontWeight: 800,
                cursor: "pointer",
                letterSpacing: "0.02em",
                boxShadow: "0 0 20px rgba(65,255,255,0.2)",
              }}
            >
              <Crown size={14} color="#41ffff" fill="#41ffff" />
              <span className="upgrade-text">Upgrade</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          position: "relative",
          zIndex: 5,
          display: "flex",
          maxWidth: 1500,
          width: "100%",
          margin: "0 auto",
          padding: 20,
          gap: 20,
        }}
      >
        {/* Sidebar */}
        <aside
          className="chat-sidebar"
          style={{
            width: 280,
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            minHeight: 0,
          }}
        >
          <button
            onClick={startNewChat}
            className="send-btn-active"
            style={{
              backgroundColor: "#41ffff",
              color: "#0d0d0d",
              border: "none",
              borderRadius: 12,
              padding: "13px 18px",
              fontSize: 14,
              fontWeight: 800,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              letterSpacing: "0.02em",
              boxShadow:
                "0 0 25px rgba(65,255,255,0.55), inset 0 2px 0 rgba(255,255,255,0.35)",
              transition: "all 0.25s ease",
            }}
          >
            <Plus size={16} strokeWidth={3} />
            New Chat
            <span
              style={{
                marginLeft: "auto",
                fontSize: 11,
                background: "rgba(13,13,13,0.12)",
                padding: "2px 7px",
                borderRadius: 6,
                fontWeight: 700,
                letterSpacing: "0.04em",
              }}
            >
              ⌘N
            </span>
          </button>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(255,255,255,0.6)",
              border: "1px solid rgba(0,0,0,0.06)",
              borderRadius: 10,
              padding: "9px 12px",
              backdropFilter: "blur(12px)",
            }}
          >
            <Search size={14} color="#7a7a92" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search chats"
              style={{
                flex: 1,
                border: "none",
                outline: "none",
                background: "transparent",
                fontSize: 13,
                color: "#0d0d0d",
                minWidth: 0,
              }}
            />
          </div>

          <div
            style={{
              flex: 1,
              minHeight: 0,
              overflowY: "auto",
              background: "rgba(255,255,255,0.55)",
              border: "1px solid rgba(65,255,255,0.18)",
              borderRadius: 14,
              padding: 12,
              backdropFilter: "blur(12px)",
              boxShadow: "0 10px 40px rgba(65,255,255,0.05)",
            }}
          >
            {loadingChats ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "24px 0",
                  color: "#7a7a92",
                  fontSize: 12,
                  gap: 8,
                }}
              >
                <Loader2 size={14} className="spin" />
                Loading chats…
              </div>
            ) : Object.entries(groupedConvos).length === 0 ? (
              <p
                style={{
                  fontSize: 12,
                  color: "#7a7a92",
                  margin: "16px 8px",
                  textAlign: "center",
                  lineHeight: 1.5,
                }}
              >
                {chats.length === 0
                  ? "No chats yet. Start a new one above."
                  : "No matches."}
              </p>
            ) : (
              Object.entries(groupedConvos).map(([group, convos]) => (
                <div key={group} style={{ marginBottom: 14 }}>
                  <p
                    style={{
                      fontSize: 10,
                      fontWeight: 800,
                      color: "#41ffff",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      margin: "4px 4px 8px",
                      textShadow: "0 0 12px rgba(65,255,255,0.3)",
                    }}
                  >
                    {group}
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    {convos.map((c) => {
                      const active = c.id === activeChatId;
                      return (
                        <div
                          key={c.id}
                          className="conv-item conv-row"
                          onClick={() => openChat(c.id)}
                          style={{
                            position: "relative",
                            padding: "10px 12px",
                            borderRadius: 10,
                            border: active
                              ? "1px solid rgba(65,255,255,0.5)"
                              : "1px solid transparent",
                            background: active ? "rgba(65,255,255,0.1)" : "transparent",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "flex-start",
                            gap: 10,
                            width: "100%",
                          }}
                        >
                          <MessageSquare
                            size={13}
                            color="#41ffff"
                            style={{ marginTop: 3, flexShrink: 0 }}
                          />
                          <div style={{ minWidth: 0, flex: 1 }}>
                            <div
                              style={{
                                fontSize: 13,
                                fontWeight: 700,
                                color: "#0d0d0d",
                                marginBottom: 2,
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                              }}
                            >
                              {c.title}
                            </div>
                            <div
                              style={{
                                fontSize: 11,
                                color: "#7a7a92",
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                textTransform: "uppercase",
                                letterSpacing: "0.04em",
                                fontWeight: 600,
                              }}
                            >
                              {c.mode}
                            </div>
                          </div>
                          <button
                            className="conv-delete"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (confirm(`Delete "${c.title}"?`)) deleteChat(c.id);
                            }}
                            aria-label="Delete chat"
                            style={{
                              border: "none",
                              background: "transparent",
                              color: "#7a7a92",
                              cursor: "pointer",
                              padding: 4,
                              borderRadius: 6,
                              display: "flex",
                              alignItems: "center",
                              opacity: 0,
                              transition: "all 0.15s",
                            }}
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* User card */}
          <div
            className="upgrade-card"
            style={{
              border: "1px solid rgba(65,255,255,0.3)",
              borderRadius: 14,
              padding: 12,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: "linear-gradient(135deg, #41ffff 0%, #2ce6e6 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 900,
                color: "#0d0d0d",
                fontSize: 14,
                boxShadow: "0 0 14px rgba(65,255,255,0.5)",
                flexShrink: 0,
              }}
            >
              {userInitial}
            </div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 800,
                  color: "#0d0d0d",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {userName || "Guest"}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "#41ffff",
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                }}
              >
                {userPlan} Plan
              </div>
            </div>
            <button
              onClick={() => {
                if (confirm("Sign out?")) {
                  auth.logout().then(() => onBack());
                }
              }}
              className="ghost-btn"
              aria-label="Sign out"
              title="Sign out"
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                border: "1px solid rgba(0,0,0,0.06)",
                background: "rgba(255,255,255,0.5)",
                color: "#3a3a4a",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <LogOut size={14} />
            </button>
          </div>
        </aside>

        {/* Chat Surface */}
        <section
          className="core-frame"
          style={{
            flex: 1,
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            background: "linear-gradient(180deg, #f8fbfc 0%, #eef5f7 100%)",
            borderRadius: 24,
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* Chat header */}
          <div
            style={{
              padding: "16px 22px",
              borderBottom: "1px solid rgba(8,145,178,0.18)",
              display: "flex",
              alignItems: "center",
              gap: 14,
              background:
                "linear-gradient(180deg, rgba(65,255,255,0.18) 0%, transparent 100%)",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                backgroundColor: "#41ffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow:
                  "0 0 18px rgba(65,255,255,0.6), inset 0 2px 5px rgba(255,255,255,0.5)",
              }}
            >
              <Zap size={18} color="#0d0d0d" fill="#0d0d0d" />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontWeight: 800,
                  fontSize: 15,
                  color: "#0f172a",
                  letterSpacing: "0.02em",
                }}
              >
                ELAMA Core ·{" "}
                <span style={{ color: "#0891b2" }}>
                  {MODES.find((m) => m.id === mode)?.label}
                </span>
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "#64748b",
                  fontWeight: 500,
                  marginTop: 2,
                }}
              >
                {MODES.find((m) => m.id === mode)?.desc}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                gap: 6,
              }}
            >
              {["TikTok", "Instagram", "YouTube"].map((p) => (
                <span
                  key={p}
                  style={{
                    fontSize: 10,
                    color: "#0891b2",
                    fontWeight: 700,
                    background: "rgba(65,255,255,0.18)",
                    padding: "3px 8px",
                    borderRadius: 100,
                    border: "1px solid rgba(8,145,178,0.3)",
                    letterSpacing: "0.04em",
                  }}
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* Messages or Empty Hero */}
          <div
            ref={scrollRef}
            onScroll={onScroll}
            className="scroll-fade-bottom"
            style={{
              flex: 1,
              overflowY: "auto",
              backgroundImage:
                "radial-gradient(circle at 50% 30%, rgba(65,255,255,0.04) 0%, transparent 60%)",
              position: "relative",
            }}
          >
            {loadingChat ? (
              <div
                style={{
                  minHeight: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                  gap: 12,
                  color: "#0891b2",
                }}
              >
                <Loader2 size={26} className="spin" />
                <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", margin: 0 }}>
                  Loading chat
                </p>
              </div>
            ) : isEmpty ? (
              <EmptyHero onPick={(prompt) => send(prompt)} />
            ) : (
              <div
                style={{
                  maxWidth: 780,
                  margin: "0 auto",
                  padding: "32px 24px 40px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 26,
                }}
              >
                {messages.map((m) =>
                  m.role === "user" ? (
                    <div
                      key={m.id}
                      className="msg-row msg-group"
                      style={{
                        display: "flex",
                        justifyContent: "flex-end",
                        gap: 10,
                        alignItems: "flex-start",
                      }}
                    >
                      <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "flex-end", maxWidth: "78%" }}>
                        <div
                          style={{
                            backgroundColor: "#41ffff",
                            color: "#0d0d0d",
                            borderRadius: "20px 20px 4px 20px",
                            padding: "14px 18px",
                            fontSize: 15,
                            lineHeight: 1.6,
                            border: "1px solid rgba(8,145,178,0.3)",
                            boxShadow: "0 2px 8px rgba(65,255,255,0.25)",
                            whiteSpace: "pre-wrap",
                          }}
                        >
                          {m.content}
                        </div>
                      </div>
                      <div
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: 8,
                          background: "linear-gradient(135deg, #41ffff 0%, #2ce6e6 100%)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 12,
                          fontWeight: 900,
                          color: "#0d0d0d",
                          flexShrink: 0,
                          marginTop: 2,
                          boxShadow: "0 0 10px rgba(65,255,255,0.4)",
                        }}
                      >
                        A
                      </div>
                    </div>
                  ) : (
                    <AssistantMessage
                      key={m.id}
                      msg={m}
                      copied={copiedId === m.id}
                      onCopy={() => copy(m.id, m.content)}
                      onRegenerate={() => regenerate(m.id)}
                    />
                  )
                )}

                {isThinking &&
                  messages[messages.length - 1]?.role === "assistant" &&
                  !messages[messages.length - 1]?.content && (
                    <div className="msg-row" style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                      <div
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 9,
                          backgroundColor: "#41ffff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          boxShadow: "0 0 14px rgba(65,255,255,0.6)",
                          flexShrink: 0,
                          marginTop: 2,
                        }}
                      >
                        <Zap size={15} color="#0d0d0d" fill="#0d0d0d" />
                      </div>
                      <div
                        style={{
                          backgroundColor: "#ffffff",
                          border: "1px solid rgba(8,145,178,0.25)",
                          borderRadius: "4px 18px 18px 18px",
                          padding: "14px 18px",
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          boxShadow: "0 2px 8px rgba(15,23,42,0.04)",
                        }}
                      >
                        <span
                          style={{
                            fontSize: 13,
                            color: "#0891b2",
                            fontWeight: 600,
                            letterSpacing: "0.04em",
                          }}
                        >
                          Synthesizing
                        </span>
                        <span className="typing-dot" style={{ animationDelay: "0s" }} />
                        <span className="typing-dot" style={{ animationDelay: "0.15s" }} />
                        <span className="typing-dot" style={{ animationDelay: "0.3s" }} />
                      </div>
                    </div>
                  )}
              </div>
            )}

            {/* Floating scroll-to-bottom */}
            {showScrollBtn && (
              <button
                onClick={() =>
                  scrollRef.current?.scrollTo({
                    top: scrollRef.current.scrollHeight,
                    behavior: "smooth",
                  })
                }
                style={{
                  position: "sticky",
                  bottom: 12,
                  marginLeft: "auto",
                  marginRight: 12,
                  display: "flex",
                  width: 38,
                  height: 38,
                  borderRadius: "50%",
                  background: "rgba(65,255,255,0.15)",
                  border: "1px solid rgba(65,255,255,0.5)",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  color: "#41ffff",
                  backdropFilter: "blur(10px)",
                  boxShadow: "0 4px 20px rgba(65,255,255,0.3)",
                  float: "right",
                }}
                aria-label="Scroll to bottom"
              >
                <ArrowDown size={16} />
              </button>
            )}
          </div>

          {/* Composer */}
          <div
            style={{
              padding: "14px 22px 18px",
              borderTop: "1px solid rgba(8,145,178,0.2)",
              backgroundColor: "rgba(255,255,255,0.7)",
              backdropFilter: "blur(20px)",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                maxWidth: 780,
                margin: "0 auto",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div
                className={`composer-shell ${composerFocused ? "focused" : ""}`}
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  gap: 8,
                  backgroundColor: "#ffffff",
                  border: "1px solid rgba(8,145,178,0.4)",
                  borderRadius: 16,
                  padding: "8px 8px 8px 14px",
                  boxShadow: "0 1px 3px rgba(15,23,42,0.06), inset 0 0 0 1px rgba(255,255,255,0.6)",
                }}
              >
                <button
                  className="ghost-btn"
                  style={{
                    width: 36,
                    height: 36,
                    border: "none",
                    background: "transparent",
                    color: "#64748b",
                    cursor: "pointer",
                    borderRadius: 8,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                  aria-label="Attach"
                >
                  <Paperclip size={17} />
                </button>
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  onFocus={() => setComposerFocused(true)}
                  onBlur={() => setComposerFocused(false)}
                  placeholder={`Ask ELAMA to ${MODES.find((m) => m.id === mode)?.label.toLowerCase()}...`}
                  rows={1}
                  style={{
                    flex: 1,
                    border: "none",
                    outline: "none",
                    backgroundColor: "transparent",
                    fontSize: 15,
                    color: "#0f172a",
                    resize: "none",
                    fontFamily: "inherit",
                    lineHeight: 1.5,
                    padding: "8px 0",
                    minHeight: 24,
                  }}
                />
                <button
                  className="ghost-btn"
                  style={{
                    width: 36,
                    height: 36,
                    border: "none",
                    background: "transparent",
                    color: "#64748b",
                    cursor: "pointer",
                    borderRadius: 8,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                  aria-label="Voice input"
                >
                  <Mic size={17} />
                </button>
                <button
                  className={input.trim() && !isThinking ? "send-btn-active" : ""}
                  onClick={() => send(input)}
                  disabled={!input.trim() || isThinking}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    backgroundColor:
                      input.trim() && !isThinking ? "#41ffff" : "rgba(65,255,255,0.2)",
                    border: "none",
                    cursor: input.trim() && !isThinking ? "pointer" : "not-allowed",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow:
                      input.trim() && !isThinking
                        ? "0 0 22px rgba(65,255,255,0.7), inset 0 2px 0 rgba(255,255,255,0.35)"
                        : "none",
                    transition: "all 0.2s",
                    flexShrink: 0,
                  }}
                  aria-label="Send"
                >
                  <Send size={17} color="#0d0d0d" />
                </button>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontSize: 11,
                  color: "#64748b",
                  padding: "0 4px",
                  letterSpacing: "0.02em",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                    <CornerDownLeft size={11} /> send
                  </span>
                  <span>Shift + ⏎ newline</span>
                </div>
                <span>
                  {input.length > 0 && (
                    <span style={{ color: input.length > 800 ? "#ef4444" : "#64748b" }}>
                      {input.length} / 1000
                    </span>
                  )}
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function EmptyHero({ onPick }: { onPick: (prompt: string) => void }) {
  return (
    <div
      style={{
        minHeight: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
      }}
    >
      <div style={{ maxWidth: 720, width: "100%", textAlign: "center" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(65,255,255,0.08)",
            border: "1px solid rgba(65,255,255,0.3)",
            borderRadius: 100,
            padding: "6px 16px",
            marginBottom: 22,
            animation: "hero-float 5s ease-in-out infinite",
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
              textShadow: "0 0 12px rgba(65,255,255,0.4)",
            }}
          >
            Command Center · Online
          </span>
        </div>

        <h1
          style={{
            fontSize: "clamp(34px, 5vw, 48px)",
            fontWeight: 900,
            color: "#0f172a",
            lineHeight: 1.05,
            letterSpacing: "-1.2px",
            margin: "0 0 14px",
          }}
        >
          What are we{" "}
          <span
            style={{
              color: "#0891b2",
              textShadow:
                "0 0 30px rgba(65,255,255,0.4), 0 0 60px rgba(65,255,255,0.2)",
            }}
          >
            creating
          </span>{" "}
          today?
        </h1>
        <p
          style={{
            fontSize: 15,
            fontWeight: 500,
            color: "#64748b",
            lineHeight: 1.6,
            margin: "0 auto 36px",
            maxWidth: 520,
          }}
        >
          Drop a prompt or pick a starting point. ELAMA will turn it into platform-ready
          assets in seconds.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 12,
            textAlign: "left",
          }}
        >
          {PROMPT_CARDS.map((c, i) => {
            const Icon = c.icon;
            return (
              <button
                key={c.title}
                onClick={() => onPick(c.prompt)}
                className="prompt-card"
                style={{
                  textAlign: "left",
                  background:
                    "linear-gradient(180deg, #ffffff 0%, #f5fbfc 100%)",
                  border: "1px solid rgba(8,145,178,0.25)",
                  borderRadius: 14,
                  padding: 16,
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  animation: `msg-pop 0.5s ease ${i * 0.06}s both`,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    className="prompt-card-icon"
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background:
                        "linear-gradient(135deg, rgba(65,255,255,0.25) 0%, rgba(65,255,255,0.08) 100%)",
                      border: "1px solid rgba(65,255,255,0.4)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 0 18px rgba(65,255,255,0.25)",
                    }}
                  >
                    <Icon size={17} color="#41ffff" />
                  </div>
                  <span
                    style={{
                      fontSize: 9,
                      fontWeight: 800,
                      color: "#0891b2",
                      letterSpacing: "0.16em",
                      textTransform: "uppercase",
                      background: "rgba(65,255,255,0.18)",
                      padding: "3px 8px",
                      borderRadius: 6,
                      border: "1px solid rgba(8,145,178,0.3)",
                    }}
                  >
                    {c.accent}
                  </span>
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 800,
                      color: "#0f172a",
                      marginBottom: 4,
                      letterSpacing: "0.01em",
                    }}
                  >
                    {c.title}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "#64748b",
                      lineHeight: 1.5,
                    }}
                  >
                    {c.prompt}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <p
          style={{
            marginTop: 28,
            fontSize: 11,
            color: "#64748b",
            letterSpacing: "0.04em",
          }}
        >
          Tip · Type <kbd style={kbdStyle}>/</kbd> for commands ·{" "}
          <kbd style={kbdStyle}>Shift + ⏎</kbd> for a new line
        </p>
      </div>
    </div>
  );
}

const kbdStyle: React.CSSProperties = {
  background: "rgba(65,255,255,0.18)",
  border: "1px solid rgba(8,145,178,0.35)",
  borderRadius: 5,
  padding: "1px 6px",
  fontSize: 10,
  fontWeight: 700,
  color: "#0891b2",
  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
};

function AssistantMessage({
  msg,
  copied,
  onCopy,
  onRegenerate,
}: {
  msg: Message;
  copied: boolean;
  onCopy: () => void;
  onRegenerate: () => void;
}) {
  return (
    <div className="msg-row msg-group" style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 9,
          backgroundColor: "#41ffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 0 14px rgba(65,255,255,0.6)",
          flexShrink: 0,
          marginTop: 2,
        }}
      >
        <Zap size={15} color="#0d0d0d" fill="#0d0d0d" />
      </div>
      <div style={{ flex: 1, minWidth: 0, maxWidth: "85%" }}>
        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid rgba(8,145,178,0.25)",
            borderRadius: "4px 18px 18px 18px",
            padding: "14px 18px",
            fontSize: 14.5,
            color: "#0f172a",
            lineHeight: 1.65,
            whiteSpace: "pre-wrap",
            boxShadow: "0 2px 8px rgba(15,23,42,0.04)",
          }}
        >
          {msg.content}
          {msg.streaming && (
            <span
              style={{
                display: "inline-block",
                width: 7,
                height: 14,
                background: "#41ffff",
                marginLeft: 3,
                verticalAlign: "middle",
                boxShadow: "0 0 8px #41ffff",
                animation: "dot-bounce 0.8s step-end infinite",
              }}
            />
          )}
        </div>

        {msg.attachments && msg.attachments.length > 0 && (
          <div
            style={{
              marginTop: 12,
              display: "grid",
              gridTemplateColumns:
                msg.attachments.length === 1 ? "1fr" : "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 12,
            }}
          >
            {msg.attachments.map((att, i) => (
              <AttachmentCard key={i} att={att} />
            ))}
          </div>
        )}

        {!msg.streaming && (
          <div style={{ display: "flex", gap: 4, marginTop: 8, paddingLeft: 4 }}>
            <button
              className="msg-action"
              onClick={onCopy}
              title={copied ? "Copied" : "Copy"}
              style={msgActionStyle}
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              {copied ? "Copied" : "Copy"}
            </button>
            <button
              className="msg-action"
              onClick={onRegenerate}
              title="Regenerate"
              style={msgActionStyle}
            >
              <RefreshCw size={13} />
              Regenerate
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const msgActionStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 5,
  background: "transparent",
  border: "1px solid rgba(15,23,42,0.1)",
  color: "#64748b",
  fontSize: 11,
  fontWeight: 600,
  padding: "5px 9px",
  borderRadius: 7,
  cursor: "pointer",
  letterSpacing: "0.02em",
};

function AttachmentCard({ att }: { att: AttachmentBlock }) {
  if (att.kind === "reel") {
    return (
      <div
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(65,255,255,0.2)",
          borderRadius: 14,
          padding: 12,
          animation: "msg-pop 0.5s ease both",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <Video size={14} color="#41ffff" />
          <span style={{ color: "#41ffff", fontSize: 12, fontWeight: 800, letterSpacing: "0.02em" }}>
            {att.title}
          </span>
        </div>
        <div
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "9/14",
            borderRadius: 12,
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <img
            src={att.image}
            alt="Reel preview"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(0,0,0,0.25)",
            }}
          >
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: "50%",
                background: "rgba(65,255,255,0.25)",
                backdropFilter: "blur(4px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid rgba(65,255,255,0.6)",
              }}
            >
              <Play size={18} color="#41ffff" fill="#41ffff" style={{ marginLeft: 3 }} />
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              padding: 10,
              background: "linear-gradient(0deg, rgba(0,0,0,0.85) 0%, transparent 100%)",
            }}
          >
            <p style={{ color: "white", fontSize: 11, fontWeight: 600, margin: 0, lineHeight: 1.4 }}>
              {att.caption}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (att.kind === "caption") {
    return (
      <div
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(65,255,255,0.2)",
          borderRadius: 14,
          padding: 14,
          animation: "msg-pop 0.5s ease both",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Camera size={14} color="#41ffff" />
            <span style={{ color: "#41ffff", fontSize: 12, fontWeight: 800 }}>{att.platform}</span>
          </div>
          <button
            style={{
              background: "rgba(65,255,255,0.12)",
              border: "1px solid rgba(65,255,255,0.3)",
              color: "#41ffff",
              fontSize: 10,
              fontWeight: 700,
              padding: "3px 8px",
              borderRadius: 6,
              cursor: "pointer",
              letterSpacing: "0.04em",
            }}
          >
            COPY
          </button>
        </div>
        <p
          style={{
            fontSize: 13,
            color: "#e2e8f0",
            lineHeight: 1.6,
            margin: 0,
            whiteSpace: "pre-wrap",
          }}
        >
          {att.text}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12 }}>
          {att.hashtags.map((h) => (
            <span
              key={h}
              style={{
                fontSize: 11,
                color: "#41ffff",
                fontWeight: 600,
                background: "rgba(65,255,255,0.08)",
                padding: "3px 8px",
                borderRadius: 6,
                border: "1px solid rgba(65,255,255,0.2)",
              }}
            >
              {h}
            </span>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            gap: 16,
            marginTop: 12,
            paddingTop: 12,
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <Heart size={14} color="#a1a1aa" />
          <MessageSquare size={14} color="#a1a1aa" />
          <Share2 size={14} color="#a1a1aa" />
        </div>
      </div>
    );
  }

  if (att.kind === "hashtags") {
    return (
      <div
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(65,255,255,0.2)",
          borderRadius: 14,
          padding: 14,
          animation: "msg-pop 0.5s ease both",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <Hash size={14} color="#41ffff" />
          <span style={{ color: "#41ffff", fontSize: 12, fontWeight: 800 }}>Hashtag Stack</span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {att.tags.map((t) => (
            <span
              key={t}
              style={{
                fontSize: 12,
                color: "#e2e8f0",
                fontWeight: 600,
                background: "rgba(65,255,255,0.08)",
                padding: "5px 10px",
                borderRadius: 8,
                border: "1px solid rgba(65,255,255,0.25)",
                cursor: "pointer",
                transition: "all 0.18s",
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(65,255,255,0.2)",
        borderRadius: 14,
        padding: 14,
        animation: "msg-pop 0.5s ease both",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <FileText size={14} color="#41ffff" />
        <span style={{ color: "#41ffff", fontSize: 12, fontWeight: 800 }}>{att.title}</span>
      </div>
      <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 7 }}>
        {att.bullets.map((b, i) => (
          <li
            key={i}
            style={{
              display: "flex",
              gap: 10,
              alignItems: "flex-start",
              fontSize: 13,
              color: "#cbd5e1",
              lineHeight: 1.5,
            }}
          >
            <span
              style={{
                width: 18,
                height: 18,
                borderRadius: 5,
                background: "rgba(65,255,255,0.15)",
                border: "1px solid rgba(65,255,255,0.35)",
                color: "#41ffff",
                fontSize: 10,
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                marginTop: 1,
              }}
            >
              {i + 1}
            </span>
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}
