import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ChatShowcase } from "./components/ChatShowcase";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";
import { BackgroundEffects } from "./components/BackgroundEffects";
import { ChatScreen } from "./components/ChatScreen";
import { AuthScreen } from "./components/AuthScreen";
import { useAuth } from "../lib/auth";

type View =
  | { kind: "home" }
  | { kind: "auth"; mode: "login" | "signup" }
  | { kind: "chat" };

export default function App() {
  const auth = useAuth();
  const [view, setView] = useState<View>({ kind: "home" });

  if (auth.status === "loading") {
    return <SplashLoader />;
  }

  const goChat = () => {
    if (auth.status === "authenticated") setView({ kind: "chat" });
    else setView({ kind: "auth", mode: "signup" });
  };

  const goSignIn = () => {
    if (auth.status === "authenticated") setView({ kind: "chat" });
    else setView({ kind: "auth", mode: "login" });
  };

  if (view.kind === "chat") {
    if (auth.status !== "authenticated") {
      return (
        <AuthScreen
          initialMode="login"
          onBack={() => setView({ kind: "home" })}
          onSuccess={() => setView({ kind: "chat" })}
        />
      );
    }
    return <ChatScreen onBack={() => setView({ kind: "home" })} />;
  }

  if (view.kind === "auth") {
    return (
      <AuthScreen
        initialMode={view.mode}
        onBack={() => setView({ kind: "home" })}
        onSuccess={() => setView({ kind: "chat" })}
      />
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#ffffff",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
        color: "#0d0d0d",
        overflowX: "hidden",
        position: "relative",
      }}
    >
      <BackgroundEffects />
      <Navbar onStartCreating={goChat} onSignIn={goSignIn} />
      <main>
        <Hero onStartCreating={goChat} />
        <ChatShowcase />
        <Features />
      </main>
      <Footer />
    </div>
  );
}

function SplashLoader() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <style>{`
        @keyframes splash-pulse {
          0%, 100% { box-shadow: 0 0 30px rgba(65,255,255,0.4); transform: scale(1); }
          50% { box-shadow: 0 0 60px rgba(65,255,255,0.7); transform: scale(1.05); }
        }
      `}</style>
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 14,
          background: "linear-gradient(135deg, #41ffff 0%, #2ce6e6 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          animation: "splash-pulse 1.6s ease-in-out infinite",
          fontWeight: 900,
          fontSize: 22,
          color: "#0d0d0d",
        }}
      >
        E
      </div>
      <p
        style={{
          fontSize: 12,
          fontWeight: 700,
          color: "#41ffff",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          textShadow: "0 0 12px rgba(65,255,255,0.4)",
        }}
      >
        Booting Core
      </p>
    </div>
  );
}
