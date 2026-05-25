import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, RefreshCw } from "lucide-react";
import PlayerCard from "@/components/PlayerCard";
import { PLAYERS as MOCK_PLAYERS } from "@/lib/playerData";
import { supabase } from "@/lib/supabase";
import type { Profile } from "@/lib/database.types";

const MODES = ["All", "PvP", "Survival", "Bedwars", "SkyWars", "Creative"];

function profileToCard(p: Profile) {
  return {
    username: p.username,
    level: p.level,
    gameModes: p.game_modes ?? [],
    online: p.is_online,
    wins: p.wins,
    hours: p.hours_played,
    color: p.color,
    initials: p.initials,
  };
}

export default function PlayerSearch() {
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("All");
  const [dbPlayers, setDbPlayers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [usingDb, setUsingDb] = useState(false);

  const fetchPlayers = useCallback(async () => {
    setLoading(true);
    try {
      let q = supabase
        .from("profiles")
        .select("*")
        .order("wins", { ascending: false })
        .limit(12);

      if (query.trim()) {
        q = q.ilike("username", `%${query.trim()}%`);
      }
      if (mode !== "All") {
        q = q.contains("game_modes", [mode]);
      }

      const { data, error } = await q;
      if (error) throw error;
      if (data && data.length > 0) {
        setDbPlayers(data);
        setUsingDb(true);
      } else if (!query && mode === "All") {
        setUsingDb(false);
      } else {
        setDbPlayers([]);
        setUsingDb(true);
      }
    } catch {
      setUsingDb(false);
    } finally {
      setLoading(false);
    }
  }, [query, mode]);

  useEffect(() => {
    const timer = setTimeout(fetchPlayers, 300);
    return () => clearTimeout(timer);
  }, [fetchPlayers]);

  // Realtime subscription for online status updates
  useEffect(() => {
    if (!usingDb) return;
    const channel = supabase
      .channel("profiles-online")
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "profiles" }, () => {
        fetchPlayers();
      })
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [usingDb, fetchPlayers]);

  const mockFiltered = MOCK_PLAYERS.filter((p) => {
    const matchName = p.username.toLowerCase().includes(query.toLowerCase());
    const matchMode = mode === "All" || p.gameModes.includes(mode);
    return matchName && matchMode;
  });

  const players = usingDb
    ? dbPlayers.map(profileToCard)
    : mockFiltered.map((p) => ({
        username: p.username,
        level: p.level,
        gameModes: p.gameModes,
        online: p.online,
        wins: p.wins,
        hours: p.hours,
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
        {usingDb && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-1.5 mt-3 px-3 py-1 rounded-full bg-green-400/10 border border-green-400/20 text-green-400 text-xs font-semibold"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Live data from Supabase
          </motion.div>
        )}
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

      {loading && players.length === 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-52 bg-card border border-card-border rounded-xl animate-pulse" />
          ))}
        </div>
      ) : players.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16 text-muted-foreground"
        >
          <div className="text-4xl mb-3">⛏️</div>
          <p className="text-lg">No players found. Try a different search.</p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {players.map((p, i) => (
            <PlayerCard key={p.username} {...p} index={i} />
          ))}
        </div>
      )}
    </section>
  );
}
