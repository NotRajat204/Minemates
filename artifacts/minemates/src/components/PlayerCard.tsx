import { motion } from "framer-motion";
import { UserPlus, Swords } from "lucide-react";
import { useLocation } from "wouter";

interface PlayerCardProps {
  username: string;
  level: number;
  gameModes: string[];
  online: boolean;
  wins: number;
  hours: number;
  color: string;
  initials: string;
  index: number;
}

export default function PlayerCard({
  username,
  level,
  gameModes,
  online,
  wins,
  hours,
  color,
  initials,
  index,
}: PlayerCardProps) {
  const [, setLocation] = useLocation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      whileHover={{
        y: -4,
        boxShadow: "0 0 24px rgba(57,255,20,0.2)",
        borderColor: "rgba(57,255,20,0.4)",
      }}
      className="relative bg-card border border-card-border rounded-xl p-4 flex flex-col gap-3 transition-all duration-200"
      data-testid={`player-card-${index}`}
    >
      {/* Clickable header — goes to profile */}
      <button
        className="flex items-center gap-3 text-left w-full"
        onClick={() => setLocation(`/player/${username}`)}
        data-testid={`view-profile-${index}`}
      >
        <div className="relative flex-shrink-0">
          <div
            className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-lg"
            style={{
              backgroundColor: color,
              imageRendering: "pixelated",
              fontFamily: "'Press Start 2P', monospace",
              fontSize: 12,
              boxShadow: online ? `0 0 12px ${color}60` : "none",
            }}
          >
            {initials}
          </div>
          <span
            className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-card ${
              online ? "bg-green-400" : "bg-gray-500"
            }`}
          >
            {online && (
              <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-60" />
            )}
          </span>
        </div>
        <div className="min-w-0">
          <div className="font-bold text-foreground truncate hover:text-green-400 transition-colors">
            {username}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-muted-foreground">Lvl</span>
            <span
              className="text-xs font-bold text-green-400"
              style={{ textShadow: "0 0 6px rgba(57,255,20,0.5)" }}
            >
              {level}
            </span>
            <span className={`text-xs ml-1 ${online ? "text-green-400" : "text-muted-foreground"}`}>
              • {online ? "Online" : "Offline"}
            </span>
          </div>
        </div>
      </button>

      <div className="flex flex-wrap gap-1.5">
        {gameModes.map((mode) => (
          <span
            key={mode}
            className="px-2 py-0.5 rounded-md text-xs font-semibold bg-muted text-muted-foreground border border-border"
          >
            {mode}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 text-center">
        <div className="bg-muted/50 rounded-lg py-1.5">
          <div className="text-sm font-bold text-foreground">{wins.toLocaleString()}</div>
          <div className="text-xs text-muted-foreground">Wins</div>
        </div>
        <div className="bg-muted/50 rounded-lg py-1.5">
          <div className="text-sm font-bold text-foreground">{hours.toLocaleString()}h</div>
          <div className="text-xs text-muted-foreground">Played</div>
        </div>
      </div>

      <div className="flex gap-2">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-bold text-black bg-green-400 transition-all"
          style={{ boxShadow: "0 0 10px rgba(57,255,20,0.3)" }}
          data-testid={`add-friend-${index}`}
        >
          <UserPlus className="w-3.5 h-3.5" />
          Add Friend
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-bold text-purple-400 border border-purple-500/40 bg-purple-500/5 transition-all"
          data-testid={`invite-${index}`}
        >
          <Swords className="w-3.5 h-3.5" />
          Invite
        </motion.button>
      </div>
    </motion.div>
  );
}
