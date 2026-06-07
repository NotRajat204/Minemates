import { useState } from "react";
import { useSignIn, useSignUp } from "@clerk/react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Zap, Mail, Lock, User, AlertCircle } from "lucide-react";
import { SiDiscord, SiGoogle } from "react-icons/si";

type Mode = "signin" | "signup";

export default function AuthPage() {
  const { signIn, errors: signInErrors } = useSignIn();
  const { signUp, errors: signUpErrors } = useSignUp();
  const [, setLocation] = useLocation();

  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<"google" | "discord" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const reset = () => { setError(null); setSuccess(null); };

  const handleOAuth = async (provider: "google" | "discord") => {
    reset();
    setOauthLoading(provider);
    const client = mode === "signin" ? signIn : signUp;
    if (!client) {
      setError("Auth not ready. Please try again.");
      setOauthLoading(null);
      return;
    }
    const redirectUrl = window.location.href;
    try {
      const result = await client.sso({
        strategy: `oauth_${provider}`,
        redirectUrl,
        redirectCallbackUrl: redirectUrl,
      });
      if (result.error) {
        setError(result.error.message || `${provider} sign-in failed.`);
        setOauthLoading(null);
      }
      // On success, Clerk redirects the browser
    } catch (e: any) {
      setError(e?.message || `${provider} sign-in failed. Try again.`);
      setOauthLoading(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    reset();
    setLoading(true);
    try {
      if (mode === "signin") {
        if (!signIn) { setError("Auth not ready."); return; }
        const result = await signIn.create({
          identifier: email,
          password,
        });
        if (result.error) {
          setError(result.error.message || "Sign-in failed.");
          return;
        }
        // Check if sign-in is complete
        if (signIn.status === "complete") {
          const finalizeResult = await signIn.finalize();
          if (finalizeResult.error) {
            setError(finalizeResult.error.message || "Failed to finalize sign-in.");
            return;
          }
          setLocation("/");
        } else {
          setError("Sign-in requires additional verification.");
        }
      } else {
        if (!signUp) { setError("Auth not ready."); return; }
        if (username.length < 3) { setError("Username must be at least 3 characters."); return; }
        if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
        const result = await signUp.create({
          emailAddress: email,
          password,
          username,
        });
        if (result.error) {
          setError(result.error.message || "Sign-up failed.");
          return;
        }
        if (signUp.status === "complete") {
          const finalizeResult = await signUp.finalize();
          if (finalizeResult.error) {
            setError(finalizeResult.error.message || "Failed to finalize sign-up.");
            return;
          }
          setLocation("/");
        } else if (signUp.status === "missing_requirements") {
          setSuccess("Check your email to verify your account.");
        } else {
          setError("Sign-up requires additional verification.");
        }
      }
    } catch (e: any) {
      setError(e?.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const BLOCKS = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    color: i % 2 === 0 ? "#39FF14" : "#9B59B6",
  }));

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 60% 50% at 30% 30%, rgba(57,255,20,0.05) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 70% 70%, rgba(155,89,182,0.07) 0%, transparent 50%)",
      }} />
      {BLOCKS.map((b) => (
        <motion.div key={b.id} className="absolute rounded-sm opacity-10 pointer-events-none"
          style={{ width: 14, height: 14, backgroundColor: b.color, left: `${b.x}%`, top: `${b.y}%` }}
          animate={{ y: [0, -18, 0], rotate: [0, 180, 360] }}
          transition={{ duration: 7 + b.id, repeat: Infinity, delay: b.id * 0.4, ease: "easeInOut" }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-10 h-10 grid grid-cols-2 grid-rows-2 gap-0.5">
            <div className="bg-green-400 rounded-sm" style={{ boxShadow: "0 0 8px rgba(57,255,20,0.8)" }} />
            <div className="bg-purple-500 rounded-sm" />
            <div className="bg-purple-500 rounded-sm" />
            <div className="bg-green-400 rounded-sm" style={{ boxShadow: "0 0 8px rgba(57,255,20,0.8)" }} />
          </div>
          <span className="text-green-400" style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "13px", textShadow: "0 0 12px rgba(57,255,20,0.7)" }}>
            MineMates
          </span>
        </div>

        <div className="bg-card border border-card-border rounded-2xl p-8 shadow-2xl">
          <div className="flex gap-1 p-1 bg-muted rounded-xl mb-6">
            {(["signin", "signup"] as Mode[]).map((m) => (
              <button key={m} onClick={() => { setMode(m); reset(); }}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${mode === m ? "bg-green-400 text-black" : "text-muted-foreground hover:text-foreground"}`}
                style={mode === m ? { boxShadow: "0 0 12px rgba(57,255,20,0.4)" } : {}}
                data-testid={`auth-tab-${m}`}
              >
                {m === "signin" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 mb-6">
            <motion.button
              whileHover={oauthLoading ? {} : { scale: 1.02 }}
              whileTap={oauthLoading ? {} : { scale: 0.98 }}
              onClick={() => handleOAuth("google")}
              disabled={!!oauthLoading}
              className="flex items-center justify-center gap-3 w-full py-3 rounded-xl border border-border bg-muted/40 text-foreground font-semibold text-sm hover:bg-muted transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              data-testid="google-auth-btn"
            >
              {oauthLoading === "google" ? (
                <svg className="animate-spin w-4 h-4 text-foreground" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              ) : (
                <SiGoogle className="w-4 h-4" style={{ color: "#EA4335" }} />
              )}
              {oauthLoading === "google" ? "Redirecting to Google…" : "Continue with Google"}
            </motion.button>

            <motion.button
              whileHover={oauthLoading ? {} : { scale: 1.02 }}
              whileTap={oauthLoading ? {} : { scale: 0.98 }}
              onClick={() => handleOAuth("discord")}
              disabled={!!oauthLoading}
              className="flex items-center justify-center gap-3 w-full py-3 rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 font-semibold text-sm hover:bg-indigo-500/15 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              data-testid="discord-auth-btn"
            >
              {oauthLoading === "discord" ? (
                <svg className="animate-spin w-4 h-4 text-indigo-300" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              ) : (
                <SiDiscord className="w-4 h-4" style={{ color: "#5865F2" }} />
              )}
              {oauthLoading === "discord" ? "Redirecting to Discord…" : "Continue with Discord"}
            </motion.button>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground uppercase tracking-widest">or</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <AnimatePresence>
            {error && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                className="flex items-center gap-2.5 p-3 mb-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
                data-testid="auth-error"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </motion.div>
            )}
            {success && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                className="flex items-center gap-2.5 p-3 mb-4 rounded-xl bg-green-400/10 border border-green-400/30 text-green-400 text-sm"
                data-testid="auth-success"
              >
                <Zap className="w-4 h-4 flex-shrink-0" />
                {success}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-4">
            <AnimatePresence mode="wait">
              {mode === "signup" && (
                <motion.div key="username-field"
                  initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <label className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5">
                    Username
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      value={username} onChange={(e) => setUsername(e.target.value)}
                      placeholder="YourGamertag"
                      className="w-full pl-10 pr-4 py-3 bg-muted border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-green-400 transition-colors text-sm"
                      required={mode === "signup"}
                      data-testid="username-input"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 bg-muted border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-green-400 transition-colors text-sm"
                  required data-testid="email-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type={showPw ? "text" : "password"} value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-12 py-3 bg-muted border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-green-400 transition-colors text-sm"
                  required data-testid="password-input"
                />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="toggle-password"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "0 0 24px rgba(57,255,20,0.6)" }}
              whileTap={{ scale: 0.98 }}
              type="submit" disabled={loading}
              className="w-full py-3.5 rounded-xl font-bold text-black bg-green-400 transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
              style={{ boxShadow: "0 0 16px rgba(57,255,20,0.4)", fontFamily: "'Rajdhani', sans-serif", letterSpacing: "0.05em", fontSize: "15px" }}
              data-testid="auth-submit"
            >
              {loading ? (
                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  {mode === "signin" ? "Sign In" : "Create Account"}
                </>
              )}
            </motion.button>
          </form>

          <p className="text-center text-xs text-muted-foreground mt-5">
            {mode === "signin" ? "New to MineMates? " : "Already have an account? "}
            <button onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); reset(); }}
              className="text-green-400 hover:underline font-semibold" data-testid="auth-mode-toggle"
            >
              {mode === "signin" ? "Create an account" : "Sign in"}
            </button>
          </p>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-4">
          By signing up you agree to our{" "}
          <a href="#" className="text-green-400 hover:underline">Terms</a> and{" "}
          <a href="#" className="text-green-400 hover:underline">Privacy Policy</a>
        </p>
      </motion.div>
    </div>
  );
}
