import { motion } from "framer-motion";
import { Sword, Users, Server, Activity, Trophy, Wifi } from "lucide-react";
import { SiDiscord } from "react-icons/si";

const FEATURES = [
  {
    icon: Sword,
    title: "Player Matchmaking",
    desc: "Find teammates for PvP, Survival, Bedwars & more with our smart matchmaking system.",
    color: "#39FF14",
    glow: "rgba(57,255,20,0.3)",
  },
  {
    icon: Users,
    title: "Friend System",
    desc: "Build your squad, track friends' activity, and coordinate sessions effortlessly.",
    color: "#9B59B6",
    glow: "rgba(155,89,182,0.3)",
  },
  {
    icon: Server,
    title: "Server Discovery",
    desc: "Browse and join from 10,000+ Minecraft servers filtered by mode, size, and ping.",
    color: "#3B82F6",
    glow: "rgba(59,130,246,0.3)",
  },
  {
    icon: SiDiscord as React.ElementType,
    title: "Discord Integration",
    desc: "Link your Discord account and sync your gaming status, friends, and party invites.",
    color: "#5865F2",
    glow: "rgba(88,101,242,0.3)",
  },
  {
    icon: Activity,
    title: "Real-time Status",
    desc: "See who's online, what server they're on, and what game mode they're playing live.",
    color: "#39FF14",
    glow: "rgba(57,255,20,0.3)",
  },
  {
    icon: Trophy,
    title: "Tournaments",
    desc: "Join weekly competitions, climb leaderboards, and earn exclusive rewards and badges.",
    color: "#F59E0B",
    glow: "rgba(245,158,11,0.3)",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-20 px-4 sm:px-6 bg-muted/20" id="features">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2
            className="text-3xl sm:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Rajdhani', sans-serif" }}
          >
            Why{" "}
            <span
              className="text-green-400"
              style={{ textShadow: "0 0 20px rgba(57,255,20,0.5)" }}
            >
              MineMates?
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Everything you need to find your squad and dominate the game.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{
                y: -6,
                boxShadow: `0 0 28px ${f.glow}`,
                borderColor: f.color + "60",
              }}
              className="group bg-card border border-card-border rounded-xl p-6 flex flex-col gap-4 transition-all duration-200 cursor-pointer"
              data-testid={`feature-card-${i}`}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200 group-hover:scale-110"
                style={{
                  backgroundColor: f.color + "15",
                  border: `1px solid ${f.color}30`,
                  boxShadow: `0 0 16px ${f.glow}`,
                }}
              >
                <f.icon
                  className="w-6 h-6"
                  style={{ color: f.color, filter: `drop-shadow(0 0 6px ${f.glow})` }}
                />
              </div>
              <div>
                <h3
                  className="text-lg font-bold text-foreground mb-2"
                  style={{ fontFamily: "'Rajdhani', sans-serif" }}
                >
                  {f.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
