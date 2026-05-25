import { useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";
import PlayerCard from "@/components/PlayerCard";

const PLAYERS = [
  { username: "ShadowSlayer99", level: 87, gameModes: ["PvP", "Bedwars"], online: true, wins: 4821, hours: 1240, color: "#7B2FBE", initials: "SS" },
  { username: "CreeperHunter", level: 54, gameModes: ["Survival", "SkyBlock"], online: true, wins: 1203, hours: 680, color: "#2e7d32", initials: "CH" },
  { username: "DiamondPickaxe", level: 112, gameModes: ["PvP", "SkyWars", "Bedwars"], online: false, wins: 8943, hours: 3200, color: "#1565c0", initials: "DP" },
  { username: "EnderQueen", level: 73, gameModes: ["Creative", "Survival"], online: true, wins: 2100, hours: 890, color: "#ad1457", initials: "EQ" },
  { username: "NetherKing", level: 99, gameModes: ["Bedwars", "SkyWars"], online: true, wins: 6500, hours: 2100, color: "#bf360c", initials: "NK" },
  { username: "SteveCraft", level: 31, gameModes: ["Survival", "Creative"], online: false, wins: 420, hours: 210, color: "#37474f", initials: "SC" },
];

const MODES = ["All", "PvP", "Survival", "Bedwars", "SkyWars", "Creative"];

export default function PlayerSearch() {
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("All");

  const filtered = PLAYERS.filter((p) => {
    const matchName = p.username.toLowerCase().includes(query.toLowerCase());
    const matchMode = mode === "All" || p.gameModes.includes(mode);
    return matchName && matchMode;
  });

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
          style={{ fontFamily: "'Rajdhani', sans-serif", textShadow: "0 0 20px rgba(57,255,20,0.2)" }}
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
      </motion.div>

      {filtered.length === 0 ? (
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
          {filtered.map((p, i) => (
            <PlayerCard key={p.username} {...p} index={i} />
          ))}
        </div>
      )}
    </section>
  );
}
