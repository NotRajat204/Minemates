import { motion } from "framer-motion";
import { Zap, ArrowRight } from "lucide-react";

const BLOCK_COLORS = ["#39FF14", "#9B59B6", "#1a5c1a", "#4a1a6e", "#2d5a2d", "#6b21a8"];

export default function CTASection() {
  return (
    <section className="py-24 px-4 sm:px-6 relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 80% 70% at 50% 50%, rgba(57,255,20,0.06) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 20% 80%, rgba(155,89,182,0.08) 0%, transparent 50%)",
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 15px, rgba(57,255,20,0.5) 15px, rgba(57,255,20,0.5) 16px), repeating-linear-gradient(90deg, transparent, transparent 15px, rgba(57,255,20,0.5) 15px, rgba(57,255,20,0.5) 16px)",
        }}
      />

      {BLOCK_COLORS.map((color, i) => (
        <motion.div
          key={i}
          className="absolute rounded-sm opacity-15"
          style={{
            width: 16,
            height: 16,
            backgroundColor: color,
            left: `${10 + i * 15}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{ y: [0, -15, 0], rotate: [0, 180, 360] }}
          transition={{ duration: 6 + i, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}
        />
      ))}

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border border-green-400/30 bg-green-400/5 text-green-400 text-sm font-bold"
          >
            <Zap className="w-4 h-4" />
            Free Forever. No Pay-to-Win.
          </div>

          <h2
            className="text-4xl sm:text-6xl font-bold mb-6 leading-tight"
            style={{ fontFamily: "'Rajdhani', sans-serif" }}
          >
            Ready to Find{" "}
            <span
              className="text-green-400"
              style={{ textShadow: "0 0 30px rgba(57,255,20,0.6)" }}
            >
              Your Squad?
            </span>
          </h2>

          <p className="text-muted-foreground text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Join 50,000+ Minecraft players on MineMates. Create your profile, find teammates,
            and start winning together — for free.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.06, boxShadow: "0 0 40px rgba(57,255,20,0.7)" }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-10 py-4 rounded-xl text-lg font-bold text-black bg-green-400"
              style={{
                boxShadow: "0 0 25px rgba(57,255,20,0.5)",
                fontFamily: "'Rajdhani', sans-serif",
                letterSpacing: "0.05em",
              }}
              data-testid="cta-create-profile"
            >
              <Zap className="w-5 h-5" />
              Create Free Profile
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.04, borderColor: "#9B59B6", boxShadow: "0 0 20px rgba(155,89,182,0.3)" }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-10 py-4 rounded-xl text-lg font-bold text-purple-400 border border-purple-500/50 bg-purple-500/5 transition-all"
              style={{ fontFamily: "'Rajdhani', sans-serif", letterSpacing: "0.05em" }}
              data-testid="cta-browse-players"
            >
              Browse Players
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            No credit card required · 2-minute setup · Join instantly
          </p>
        </motion.div>
      </div>
    </section>
  );
}
