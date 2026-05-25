import { motion } from "framer-motion";
import { SiDiscord } from "react-icons/si";
import { Users, Bell, Gamepad2 } from "lucide-react";

export default function DiscordSection() {
  return (
    <section className="py-20 px-4 sm:px-6" id="discord">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl border border-indigo-500/30 p-8 sm:p-12"
          style={{
            background: "linear-gradient(135deg, rgba(88,101,242,0.12) 0%, rgba(155,89,182,0.08) 50%, rgba(88,101,242,0.06) 100%)",
            boxShadow: "0 0 60px rgba(88,101,242,0.15)",
          }}
        >
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: "repeating-linear-gradient(45deg, rgba(88,101,242,0.5) 0px, rgba(88,101,242,0.5) 1px, transparent 1px, transparent 20px)",
            }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10">
            <div className="flex-shrink-0">
              <motion.div
                animate={{ rotate: [0, -5, 5, 0], scale: [1, 1.05, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-28 h-28 rounded-3xl flex items-center justify-center"
                style={{
                  backgroundColor: "rgba(88,101,242,0.2)",
                  border: "2px solid rgba(88,101,242,0.4)",
                  boxShadow: "0 0 40px rgba(88,101,242,0.4)",
                }}
              >
                <SiDiscord className="w-16 h-16" style={{ color: "#5865F2", filter: "drop-shadow(0 0 12px rgba(88,101,242,0.8))" }} />
              </motion.div>
            </div>

            <div className="flex-1 text-center lg:text-left">
              <h2
                className="text-3xl sm:text-4xl font-bold mb-3"
                style={{ fontFamily: "'Rajdhani', sans-serif" }}
              >
                Connect Your{" "}
                <span style={{ color: "#5865F2", textShadow: "0 0 20px rgba(88,101,242,0.6)" }}>
                  Discord
                </span>
              </h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Sync your Discord account to find teammates faster. Share your status, manage party invites,
                and get notified when your MineMates squad is online — all without leaving Discord.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                {[
                  { icon: Users, text: "Sync Friends List" },
                  { icon: Bell, text: "Party Notifications" },
                  { icon: Gamepad2, text: "Rich Presence" },
                ].map(({ icon: Icon, text }) => (
                  <div
                    key={text}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 justify-center lg:justify-start"
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" style={{ color: "#5865F2" }} />
                    <span className="text-sm font-semibold text-foreground">{text}</span>
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(88,101,242,0.6)" }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 px-8 py-3.5 rounded-xl text-base font-bold text-white mx-auto lg:mx-0"
                style={{
                  backgroundColor: "#5865F2",
                  boxShadow: "0 0 20px rgba(88,101,242,0.4)",
                  fontFamily: "'Rajdhani', sans-serif",
                  letterSpacing: "0.05em",
                }}
                data-testid="connect-discord"
              >
                <SiDiscord className="w-5 h-5" />
                Connect Discord
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
