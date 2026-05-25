import { motion } from "framer-motion";
import ServerCard from "@/components/ServerCard";

const SERVERS = [
  { name: "HyperPvP Network", current: 2847, max: 3000, modes: ["PvP", "Bedwars", "SkyWars"], ping: 22 },
  { name: "SkyBlock Paradise", current: 1205, max: 2000, modes: ["SkyBlock", "Survival", "Economy"], ping: 48 },
  { name: "Creative Worlds", current: 543, max: 1000, modes: ["Creative", "Building", "Plots"], ping: 35 },
  { name: "MiniGames Hub", current: 4891, max: 5000, modes: ["MiniGames", "Party", "Events"], ping: 61 },
];

export default function ServerDiscovery() {
  return (
    <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto" id="servers">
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
          Discover{" "}
          <span
            className="text-purple-400"
            style={{ textShadow: "0 0 20px rgba(155,89,182,0.5)" }}
          >
            Servers
          </span>
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Browse 10,000+ Minecraft servers. Filter by game mode, capacity, and ping.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {SERVERS.map((s, i) => (
          <ServerCard key={s.name} {...s} index={i} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="text-center mt-10"
      >
        <motion.button
          whileHover={{ scale: 1.04, boxShadow: "0 0 20px rgba(155,89,182,0.4)" }}
          whileTap={{ scale: 0.97 }}
          className="px-8 py-3 rounded-xl font-bold text-purple-400 border border-purple-500/40 bg-purple-500/5 transition-all"
          style={{ fontFamily: "'Rajdhani', sans-serif", letterSpacing: "0.05em" }}
          data-testid="browse-all-servers"
        >
          Browse All 10,000+ Servers →
        </motion.button>
      </motion.div>
    </section>
  );
}
