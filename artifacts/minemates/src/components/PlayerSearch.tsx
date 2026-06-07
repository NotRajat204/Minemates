import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, RefreshCw } from "lucide-react";
import PlayerCard from "@/components/PlayerCard";

const MODES = ["All", "PvP", "Survival", "Bedwars", "SkyWars", "Creative"];

interface Profile {
  id: number;
  username: string;
  displayName: string | null;
  level: number;
  gameModes: string[];
  isOnline: boolean;
  wins: number;
  hoursPlayed: number;
  color: string;
  initials: string;
}

export default function PlayerSearch() {
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("All");
  const [loading, setLoading] = useState(false);
  const [players, setPlayers] = useState<Profile[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fetchPlayers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/profiles");
      if (!res.ok) throw new Error("Failed to load players");
      const data = await res.json();
      setPlayers(data.profiles ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlayers();
  }, []);

  const filtered = players.filter((p) => {
    const matchName = p.username.toLowerCase().includes(query.toLowerCase()) ||
      (p.displayName?.toLowerCase() ?? "").includes(query.toLowerCase());
    const matchMode = mode === "All" || (p.gameModes ?? []).includes(mode);
    return matchName && matchMode;
  });

  const cardData = filtered.map((p) => ({
    username: p.username,
    level: p.level,
    gameModes: p.gameModes ?? [],
    online: p.isOnline,
    wins: p.wins,
    hours: p.hoursPlayed,
    color: p.color,
    initials: p.initials,
  }));

  return (
    <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto" id="find-players">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2
          className="text-3xl sm:text-5xl font-bold mb-4"
          style={{ fontFamily: "'Rajdhani', sans-serif" }}
        >
          Find{" "}
          <span className="text-green-400" style={{ textShadow: "0 0 20px rgba(57,255,20,0.5)" }}>
            Minecraft
          </span>{" "}
          Players
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Search by username, filter by game mode. Find your perfect teammate in seconds.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="flex flex-col sm:flex-row gap-3 mb-8 max-w-2xl mx-auto"
      >
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by username..."
            className="w-full pl-12 pr-4 py-3 bg-card border border-card-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-green-400 focus:shadow-[0_0_16px_rgba(57,255,20,0.15)] transition-all text-base"
            data-testid="player-search-input"
          />
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="pl-9 pr-8 py-3 bg-card border border-card-border rounded-xl text-foreground focus:outline-none focus:border-green-400 transition-all appearance-none cursor-pointer text-base"
              data-testid="game-mode-filter"
            >
              {MODES.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
          <button
            onClick={fetchPlayers}
            className="px-3 py-3 bg-card border border-card-border rounded-xl text-muted-foreground hover:text-foreground hover:border-green-400/40 transition-all"
            title="Refresh"
            data-testid="refresh-players"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </motion.div>

      {error && (
        <div className="text-center py-8 text-red-400">
          <p className="text-lg mb-2">Failed to load players</p>
          <p className="text-sm text-muted-foreground">{error}</p>
          <button onClick={fetchPlayers} className="mt-3 px-4 py-2 rounded-lg bg-card border border-card-border text-foreground hover:border-green-400/40 text-sm">
            Retry
          </button>
        </div>
      )}

      {!error && loading && cardData.length === 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-52 bg-card border border-card-border rounded-xl animate-pulse" />
          ))}
        </div>
      ) : cardData.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16 text-muted-foreground"
        >
          <div className="text-4xl mb-3">🕹️</div>
          <p className="text-lg">No players found. Try a different search.</p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cardData.map((p, i) => (
            <PlayerCard key={p.username} {...p} index={i} />
          ))}
        </div>
      )}
    </section>
  );
}
