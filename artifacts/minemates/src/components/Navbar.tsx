import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useUser, useAuth } from "@clerk/react";
import { useLocation } from "wouter";
import { Search, Menu, X, Zap, User } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const [, setLocation] = useLocation();
  const { user } = useUser();
  const { signOut } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Find Players", "Servers", "Matchmaking", "Community"];

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && searchVal.trim()) {
      setLocation(`/player/${searchVal.trim()}`);
      setSearchVal("");
    }
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-background/80 border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <button
            className="flex items-center gap-3 flex-shrink-0"
            onClick={() => setLocation("/")}
            data-testid="navbar-logo"
          >
            <div className="w-8 h-8 grid grid-cols-2 grid-rows-2 gap-0.5">
              <div className="bg-green-400 rounded-sm" style={{ boxShadow: "0 0 6px rgba(74, 222, 128, 0.8)" }} />
              <div className="bg-purple-500 rounded-sm" />
              <div className="bg-purple-500 rounded-sm" />
              <div className="bg-green-400 rounded-sm" style={{ boxShadow: "0 0 6px rgba(74, 222, 128, 0.8)" }} />
            </div>
            <span
              className="text-green-400 text-sm font-mono tracking-wider hidden sm:block"
              style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "11px", textShadow: "0 0 10px rgba(57,255,20,0.7)" }}
            >
              MineMates
            </span>
          </button>

          {/* Nav Links */}
          <div className="hidden lg:flex items-center gap-6">
            {links.map((link) => (
              <a
                key={link}
                href="#"
                className="text-muted-foreground hover:text-green-400 transition-colors duration-200 text-sm font-semibold tracking-wide uppercase"
                data-testid={`nav-link-${link.toLowerCase().replace(" ", "-")}`}
              >
                {link}
              </a>
            ))}
          </div>

          {/* Search */}
          <div className="hidden md:flex items-center gap-2 flex-1 max-w-xs">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="search"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                onKeyDown={handleSearch}
                placeholder="Search players…"
                className="w-full pl-9 pr-3 py-1.5 bg-muted/60 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-green-400 transition-colors"
                data-testid="navbar-search"
              />
            </div>
          </div>

          {/* Auth area */}
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <div className="flex items-center gap-2">
                  {user.imageUrl ? (
                    <img src={user.imageUrl} alt="" className="w-8 h-8 rounded-lg border border-border" />
                  ) : (
                    <div className="w-8 h-8 rounded-lg bg-green-400/15 border border-green-400/30 flex items-center justify-center">
                      <User className="w-4 h-4 text-green-400" />
                    </div>
                  )}
                  <span className="text-sm font-semibold text-foreground hidden sm:inline">
                    {user.username || user.firstName || "Player"}
                  </span>
                </div>
                <button
                  onClick={() => signOut?.()}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden sm:block"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setLocation("/auth")}
                  className="hidden sm:block text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="sign-in-link"
                >
                  Sign In
                </button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setLocation("/auth")}
                  className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold text-black bg-green-400 transition-all duration-200"
                  style={{ boxShadow: "0 0 16px rgba(57,255,20,0.5)", fontFamily: "'Rajdhani', sans-serif" }}
                  data-testid="join-now-button"
                >
                  <Zap className="w-4 h-4" />
                  Join Now
                </motion.button>
              </>
            )}

            <button
              className="lg:hidden text-muted-foreground hover:text-foreground"
              onClick={() => setMobileOpen(!mobileOpen)}
              data-testid="mobile-menu-toggle"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden backdrop-blur-xl bg-background/95 border-b border-border"
          >
            <div className="px-4 py-4 space-y-3">
              {links.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="block text-muted-foreground hover:text-green-400 transition-colors font-semibold tracking-wide uppercase text-sm py-2"
                  onClick={() => setMobileOpen(false)}
                >
                  {link}
                </a>
              ))}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="search"
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  onKeyDown={handleSearch}
                  placeholder="Search players…"
                  className="w-full pl-9 pr-3 py-2 bg-muted border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-green-400"
                />
              </div>
              {user ? (
                <button
                  onClick={() => { signOut?.(); setMobileOpen(false); }}
                  className="w-full py-2 rounded-lg text-sm font-bold text-red-400 border border-red-400/30 bg-red-400/10"
                >
                  Sign Out
                </button>
              ) : (
                <button
                  onClick={() => { setLocation("/auth"); setMobileOpen(false); }}
                  className="w-full py-2 rounded-lg text-sm font-bold text-black bg-green-400"
                  style={{ boxShadow: "0 0 16px rgba(57,255,20,0.5)" }}
                >
                  Join Now
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
