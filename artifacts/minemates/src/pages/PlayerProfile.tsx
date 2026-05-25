import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, UserPlus, UserCheck, Swords, Share2,
  MessageSquare, Flag, Clock, Trophy, Skull, Activity,
  Shield, Star, Zap, MapPin, Calendar, Users
} from "lucide-react";
import { getPlayer, PLAYERS } from "@/lib/playerData";
import Navbar from "@/components/Navbar";
import { SiDiscord } from "react-icons/si";

const RARITY_STYLES = {
  common:    { bg: "bg-gray-500/15",   border: "border-gray-500/30",   text: "text-gray-400",   glow: "" },
  rare:      { bg: "bg-blue-500/15",   border: "border-blue-500/30",   text: "text-blue-400",   glow: "0 0 10px rgba(59,130,246,0.3)" },
  epic:      { bg: "bg-purple-500/15", border: "border-purple-500/30", text: "text-purple-400", glow: "0 0 10px rgba(168,85,247,0.4)" },
  legendary: { bg: "bg-amber-500/15",  border: "border-amber-500/30",  text: "text-amber-400",  glow: "0 0 14px rgba(245,158,11,0.5)" },
};

const TABS = ["Overview", "Stats", "Badges", "Matches", "Friends"];

function MinecraftAvatar({ initials, color, size = 96, online }: { initials: string; color: string; size?: number; online: boolean }) {
  const s = size;
  const cell = s / 8;
  return (
    <div className="relative inline-block" style={{ width: s, height: s }}>
      <div
        className="absolute inset-0 rounded-lg flex items-center justify-center font-bold text-white select-none"
        style={{
          backgroundColor: color,
          imageRendering: "pixelated",
          fontSize: s * 0.28,
          fontFamily: "'Press Start 2P', monospace",
          boxShadow: online ? `0 0 24px ${color}80, 0 0 48px ${color}30` : `0 0 8px ${color}30`,
        }}
      >
        {initials}
      </div>
      {/* Pixel grid overlay */}
      <div
        className="absolute inset-0 rounded-lg pointer-events-none opacity-10"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent ${cell - 1}px, rgba(0,0,0,0.5) ${cell - 1}px, rgba(0,0,0,0.5) ${cell}px),
                            repeating-linear-gradient(90deg, transparent, transparent ${cell - 1}px, rgba(0,0,0,0.5) ${cell - 1}px, rgba(0,0,0,0.5) ${cell}px)`,
        }}
      />
      {/* Online indicator */}
      <span
        className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-background flex items-center justify-center ${online ? "bg-green-400" : "bg-gray-500"}`}
      >
        {online && <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-60" />}
      </span>
    </div>
  );
}

export default function PlayerProfile() {
  const { username } = useParams<{ username: string }>();
  const [, setLocation] = useLocation();
  const [tab, setTab] = useState("Overview");
  const [friendAdded, setFriendAdded] = useState(false);

  const player = getPlayer(username ?? "");

  if (!player) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <Navbar />
        <div className="text-6xl">⛏️</div>
        <h1 className="text-2xl font-bold text-foreground" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
          Player not found
        </h1>
        <p className="text-muted-foreground">"{username}" doesn't exist on MineMates.</p>
        <button
          onClick={() => setLocation("/")}
          className="mt-2 px-6 py-2.5 rounded-xl bg-green-400 text-black font-bold"
          style={{ boxShadow: "0 0 16px rgba(57,255,20,0.4)" }}
        >
          Back to Home
        </button>
      </div>
    );
  }

  const kd = (player.kills / Math.max(player.deaths, 1)).toFixed(2);
  const wr = ((player.wins / Math.max(player.wins + player.losses, 1)) * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
      <Navbar />

      {/* Header Banner */}
      <div className="relative pt-16 overflow-hidden">
        <div
          className="h-48 sm:h-56 w-full relative"
          style={{
            background: `linear-gradient(135deg, ${player.color}20 0%, rgba(155,89,182,0.12) 50%, ${player.color}10 100%)`,
            borderBottom: `1px solid ${player.color}30`,
          }}
        >
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 15px, rgba(255,255,255,0.3) 15px, rgba(255,255,255,0.3) 16px), repeating-linear-gradient(90deg, transparent, transparent 15px, rgba(255,255,255,0.3) 15px, rgba(255,255,255,0.3) 16px)",
            }}
          />
          {/* Floating blocks */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-sm opacity-20"
              style={{
                width: 12 + i * 4,
                height: 12 + i * 4,
                backgroundColor: i % 2 === 0 ? "#39FF14" : player.color,
                left: `${10 + i * 15}%`,
                top: `${20 + (i % 3) * 20}%`,
              }}
              animate={{ y: [0, -12, 0], rotate: [0, 180, 360] }}
              transition={{ duration: 5 + i, repeat: Infinity, delay: i * 0.6, ease: "easeInOut" }}
            />
          ))}
        </div>
      </div>

      {/* Profile Header */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="relative -mt-16 mb-6 flex flex-col sm:flex-row items-start sm:items-end gap-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="flex-shrink-0"
          >
            <MinecraftAvatar
              initials={player.initials}
              color={player.color}
              size={96}
              online={player.online}
            />
          </motion.div>

          <div className="flex-1 min-w-0 pb-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 }}
                className="text-2xl sm:text-3xl font-bold text-foreground"
              >
                {player.displayName}
              </motion.h1>
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-bold border"
                style={{
                  color: player.rankColor,
                  borderColor: player.rankColor + "40",
                  backgroundColor: player.rankColor + "15",
                  boxShadow: `0 0 10px ${player.rankColor}30`,
                }}
              >
                {player.rank}
              </span>
              {player.online && (
                <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-400/10 border border-green-400/30 text-green-400 text-xs font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  Online
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="font-mono text-green-400/80 text-xs">@{player.username}</span>
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{player.country}</span>
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />Since {player.joinDate}</span>
              <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{player.friends} friends</span>
            </div>

            {player.online && player.currentServer && (
              <div className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                <Activity className="w-3.5 h-3.5 text-green-400" />
                Playing on <span className="text-green-400 font-semibold">{player.currentServer}</span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setFriendAdded(!friendAdded)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                friendAdded
                  ? "bg-green-400/15 border border-green-400/40 text-green-400"
                  : "bg-green-400 text-black"
              }`}
              style={{ boxShadow: friendAdded ? "none" : "0 0 16px rgba(57,255,20,0.4)" }}
              data-testid="add-friend-btn"
            >
              {friendAdded ? <UserCheck className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
              {friendAdded ? "Friends" : "Add Friend"}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold text-purple-400 border border-purple-500/40 bg-purple-500/5 transition-all"
              data-testid="invite-btn"
            >
              <Swords className="w-4 h-4" />
              Invite
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold text-muted-foreground border border-border bg-card transition-all"
              data-testid="message-btn"
            >
              <MessageSquare className="w-4 h-4" />
              Message
            </motion.button>
            <div className="relative group">
              <button className="p-2 rounded-xl border border-border bg-card text-muted-foreground hover:text-foreground transition-colors" data-testid="more-options-btn">
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <button
          onClick={() => setLocation("/")}
          className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          data-testid="back-btn"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to players
        </button>

        {/* XP Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6 p-4 rounded-xl bg-card border border-card-border"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-green-400" />
              <span className="text-sm font-bold text-foreground">Level {player.level}</span>
            </div>
            <span className="text-xs text-muted-foreground font-mono">
              {player.xp.toLocaleString()} / {player.xpToNext.toLocaleString()} XP
            </span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(player.xp / player.xpToNext) * 100}%` }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
              className="h-full rounded-full bg-green-400"
              style={{ boxShadow: "0 0 8px rgba(57,255,20,0.6)" }}
            />
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 p-1 bg-card rounded-xl border border-card-border overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 min-w-fit px-4 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${
                tab === t
                  ? "bg-green-400 text-black shadow"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              style={tab === t ? { boxShadow: "0 0 12px rgba(57,255,20,0.4)" } : {}}
              data-testid={`tab-${t.toLowerCase()}`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Tab Panels */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="pb-16"
          >
            {/* OVERVIEW */}
            {tab === "Overview" && (
              <div className="space-y-6">
                {/* Bio */}
                <div className="p-5 rounded-xl bg-card border border-card-border">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-3">About</h3>
                  <p className="text-foreground leading-relaxed">{player.bio}</p>
                </div>

                {/* Quick Stats */}
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-3">Quick Stats</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { icon: Trophy, label: "Wins", value: player.wins.toLocaleString(), color: "#39FF14", glow: "rgba(57,255,20,0.3)" },
                      { icon: Skull, label: "K/D Ratio", value: kd, color: "#F59E0B", glow: "rgba(245,158,11,0.3)" },
                      { icon: Activity, label: "Win Rate", value: `${wr}%`, color: "#9B59B6", glow: "rgba(155,89,182,0.3)" },
                      { icon: Clock, label: "Hours", value: `${player.hours.toLocaleString()}h`, color: "#3B82F6", glow: "rgba(59,130,246,0.3)" },
                    ].map(({ icon: Icon, label, value, color, glow }, i) => (
                      <motion.div
                        key={label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.07 }}
                        className="p-4 rounded-xl bg-card border border-card-border text-center"
                        style={{ boxShadow: `0 0 20px ${glow}` }}
                      >
                        <Icon className="w-5 h-5 mx-auto mb-1.5" style={{ color }} />
                        <div className="text-xl font-bold" style={{ color, textShadow: `0 0 10px ${glow}` }}>{value}</div>
                        <div className="text-xs text-muted-foreground uppercase tracking-wider mt-0.5">{label}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Game modes */}
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-3">Game Modes</h3>
                  <div className="flex flex-wrap gap-2">
                    {player.gameModes.map((m) => (
                      <span key={m} className="px-3 py-1.5 rounded-lg text-sm font-bold bg-muted border border-border text-foreground">{m}</span>
                    ))}
                  </div>
                </div>

                {/* Top Badges preview */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Top Badges</h3>
                    <button onClick={() => setTab("Badges")} className="text-xs text-green-400 hover:underline">View all</button>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {player.badges.slice(0, 4).map((b, i) => {
                      const s = RARITY_STYLES[b.rarity];
                      return (
                        <motion.div
                          key={b.id}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.06 }}
                          className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border ${s.bg} ${s.border}`}
                          style={{ boxShadow: s.glow }}
                          title={b.description}
                        >
                          <span className="text-xl">{b.icon}</span>
                          <div>
                            <div className={`text-xs font-bold ${s.text}`}>{b.name}</div>
                            <div className="text-xs text-muted-foreground capitalize">{b.rarity}</div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Recent Matches preview */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Recent Matches</h3>
                    <button onClick={() => setTab("Matches")} className="text-xs text-green-400 hover:underline">View all</button>
                  </div>
                  <div className="space-y-2">
                    {player.recentMatches.slice(0, 3).map((m, i) => (
                      <MatchRow key={m.id} match={m} index={i} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STATS */}
            {tab === "Stats" && (
              <div className="space-y-6">
                {/* Global stats */}
                <div className="p-5 rounded-xl bg-card border border-card-border">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">Global Stats</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {[
                      { label: "Total Wins", value: player.wins.toLocaleString(), color: "#39FF14" },
                      { label: "Total Losses", value: player.losses.toLocaleString(), color: "#EF4444" },
                      { label: "Win Rate", value: `${wr}%`, color: "#9B59B6" },
                      { label: "Total Kills", value: player.kills.toLocaleString(), color: "#F59E0B" },
                      { label: "Total Deaths", value: player.deaths.toLocaleString(), color: "#6B7280" },
                      { label: "K/D Ratio", value: kd, color: "#3B82F6" },
                      { label: "Hours Played", value: `${player.hours.toLocaleString()}h`, color: "#10B981" },
                      { label: "Friends", value: player.friends.toString(), color: "#F472B6" },
                      { label: "Level", value: player.level.toString(), color: "#39FF14" },
                    ].map(({ label, value, color }) => (
                      <div key={label} className="flex flex-col gap-0.5">
                        <span className="text-xs text-muted-foreground uppercase tracking-wide">{label}</span>
                        <span className="text-lg font-bold" style={{ color, textShadow: `0 0 8px ${color}40` }}>{value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Per-mode stats */}
                {player.gameModeStats.map((s, i) => {
                  const modeKd = (s.kills / Math.max(s.deaths, 1)).toFixed(2);
                  const modeWr = ((s.wins / Math.max(s.wins + s.losses, 1)) * 100).toFixed(1);
                  return (
                    <motion.div
                      key={s.mode}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="p-5 rounded-xl bg-card border border-card-border"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-lg text-foreground">{s.mode}</h3>
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-400/10 border border-green-400/20 text-green-400">
                          {modeWr}% Win Rate
                        </span>
                      </div>
                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 text-center">
                        {[
                          { l: "Wins", v: s.wins.toLocaleString(), c: "#39FF14" },
                          { l: "Losses", v: s.losses.toLocaleString(), c: "#EF4444" },
                          { l: "K/D", v: modeKd, c: "#F59E0B" },
                          { l: "Kills", v: s.kills.toLocaleString(), c: "#F97316" },
                          { l: "Playtime", v: `${s.playtime}h`, c: "#3B82F6" },
                        ].map(({ l, v, c }) => (
                          <div key={l}>
                            <div className="text-lg font-bold" style={{ color: c }}>{v}</div>
                            <div className="text-xs text-muted-foreground mt-0.5">{l}</div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {/* BADGES */}
            {tab === "Badges" && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Shield className="w-5 h-5 text-green-400" />
                  <h3 className="font-bold text-lg text-foreground">{player.badges.length} Badges Earned</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {player.badges.map((b, i) => {
                    const s = RARITY_STYLES[b.rarity];
                    return (
                      <motion.div
                        key={b.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.06 }}
                        className={`flex items-center gap-4 p-4 rounded-xl border ${s.bg} ${s.border}`}
                        style={{ boxShadow: s.glow }}
                      >
                        <div className="text-4xl flex-shrink-0">{b.icon}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`font-bold text-base ${s.text}`}>{b.name}</span>
                            <span className={`text-xs px-2 py-0.5 rounded-full border capitalize font-semibold ${s.bg} ${s.border} ${s.text}`}>
                              {b.rarity}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-0.5">{b.description}</p>
                          <p className="text-xs text-muted-foreground/60 mt-1">Earned {b.earned}</p>
                        </div>
                        {b.rarity === "legendary" && (
                          <Star className="w-4 h-4 flex-shrink-0 text-amber-400" fill="currentColor" />
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* MATCHES */}
            {tab === "Matches" && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Activity className="w-5 h-5 text-green-400" />
                  <h3 className="font-bold text-lg text-foreground">Recent Matches</h3>
                </div>
                <div className="space-y-2.5">
                  {player.recentMatches.map((m, i) => (
                    <MatchRow key={m.id} match={m} index={i} />
                  ))}
                </div>
              </div>
            )}

            {/* FRIENDS */}
            {tab === "Friends" && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Users className="w-5 h-5 text-green-400" />
                  <h3 className="font-bold text-lg text-foreground">{player.friends_list.length} Friends</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {player.friends_list.map((name, i) => {
                    const friend = PLAYERS.find((p) => p.username === name);
                    if (!friend) return null;
                    return (
                      <motion.div
                        key={name}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="flex items-center gap-3 p-4 rounded-xl bg-card border border-card-border cursor-pointer group"
                        onClick={() => setLocation(`/player/${friend.username}`)}
                        whileHover={{ borderColor: "rgba(57,255,20,0.4)", boxShadow: "0 0 16px rgba(57,255,20,0.1)" }}
                        data-testid={`friend-${i}`}
                      >
                        <div className="relative flex-shrink-0">
                          <div
                            className="w-12 h-12 rounded-lg flex items-center justify-center font-bold text-white text-lg"
                            style={{ backgroundColor: friend.color, fontFamily: "'Press Start 2P'", fontSize: 12 }}
                          >
                            {friend.initials}
                          </div>
                          <span className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-card ${friend.online ? "bg-green-400" : "bg-gray-500"}`}>
                            {friend.online && <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-60" />}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-foreground group-hover:text-green-400 transition-colors truncate">{friend.username}</div>
                          <div className="text-xs text-muted-foreground">
                            Lvl {friend.level} · {friend.online ? <span className="text-green-400">Online</span> : "Offline"}
                          </div>
                        </div>
                        <ArrowLeft className="w-4 h-4 text-muted-foreground rotate-180 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function MatchRow({ match, index }: { match: ReturnType<typeof import("@/lib/playerData").getPlayer> extends infer P ? P extends object ? P["recentMatches"][number] : never : never; index: number }) {
  const isWin = match.result === "win";
  const kd = (match.kills / Math.max(match.deaths, 1)).toFixed(1);
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="flex items-center gap-4 p-4 rounded-xl bg-card border border-card-border"
      data-testid={`match-row-${index}`}
    >
      <div
        className={`w-14 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${
          isWin ? "bg-green-400/15 border border-green-400/30 text-green-400" : "bg-red-500/15 border border-red-500/30 text-red-400"
        }`}
      >
        {isWin ? "WIN" : "LOSS"}
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-bold text-foreground text-sm">{match.mode}</div>
        <div className="text-xs text-muted-foreground truncate">{match.server}</div>
      </div>
      <div className="hidden sm:flex items-center gap-4 text-center text-sm">
        <div>
          <div className="font-bold text-foreground">{match.kills}/{match.deaths}</div>
          <div className="text-xs text-muted-foreground">K/D</div>
        </div>
        <div>
          <div className="font-bold text-foreground">{match.assists}</div>
          <div className="text-xs text-muted-foreground">Assists</div>
        </div>
        <div>
          <div className="font-bold text-foreground">{match.duration}m</div>
          <div className="text-xs text-muted-foreground">Duration</div>
        </div>
      </div>
      <div className="text-xs text-muted-foreground whitespace-nowrap flex-shrink-0">{match.date}</div>
    </motion.div>
  );
}
