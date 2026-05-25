import { motion } from "framer-motion";
import { Wifi, Users, ChevronRight } from "lucide-react";

interface ServerCardProps {
  name: string;
  current: number;
  max: number;
  modes: string[];
  ping: number;
  index: number;
}

export default function ServerCard({ name, current, max, modes, ping, index }: ServerCardProps) {
  const fill = current / max;
  const fillColor = fill > 0.9 ? "#ef4444" : fill > 0.6 ? "#eab308" : "#39FF14";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -4, boxShadow: "0 0 20px rgba(57,255,20,0.15)", borderColor: "rgba(57,255,20,0.3)" }}
      className="bg-card border border-card-border rounded-xl p-4 flex flex-col gap-3 transition-all duration-200"
      style={{
        backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 15px, rgba(255,255,255,0.01) 15px, rgba(255,255,255,0.01) 16px), repeating-linear-gradient(90deg, transparent, transparent 15px, rgba(255,255,255,0.01) 15px, rgba(255,255,255,0.01) 16px)",
      }}
      data-testid={`server-card-${index}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-bold text-foreground leading-tight">{name}</h3>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-400/10 border border-green-400/30 text-green-400 text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Online
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground flex-shrink-0">
          <Wifi className="w-3.5 h-3.5" style={{ color: ping < 50 ? "#39FF14" : ping < 100 ? "#eab308" : "#ef4444" }} />
          <span style={{ color: ping < 50 ? "#39FF14" : ping < 100 ? "#eab308" : "#ef4444" }}>{ping}ms</span>
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Users className="w-3.5 h-3.5" />
            <span>{current.toLocaleString()} / {max.toLocaleString()}</span>
          </div>
          <span className="text-muted-foreground">{Math.round(fill * 100)}% full</span>
        </div>
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${fill * 100}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="h-full rounded-full"
            style={{ backgroundColor: fillColor, boxShadow: `0 0 6px ${fillColor}60` }}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {modes.map((mode) => (
          <span key={mode} className="px-2 py-0.5 rounded-md text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20">
            {mode}
          </span>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.02, boxShadow: "0 0 16px rgba(57,255,20,0.4)" }}
        whileTap={{ scale: 0.97 }}
        className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-bold text-black bg-green-400 transition-all"
        data-testid={`join-server-${index}`}
      >
        Join Server
        <ChevronRight className="w-4 h-4" />
      </motion.button>
    </motion.div>
  );
}
