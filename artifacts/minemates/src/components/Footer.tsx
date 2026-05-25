import { motion } from "framer-motion";
import { SiDiscord, SiX, SiTwitch, SiYoutube } from "react-icons/si";

const LINKS = {
  Platform: ["Find Players", "Server Discovery", "Matchmaking", "Tournaments"],
  Community: ["Discord Server", "Forums", "Leaderboards", "Events"],
  Company: ["About", "Blog", "Careers", "Press Kit"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Contact"],
};

const SOCIALS = [
  { icon: SiDiscord, href: "#", label: "Discord", color: "#5865F2" },
  { icon: SiX, href: "#", label: "X / Twitter", color: "#ffffff" },
  { icon: SiTwitch, href: "#", label: "Twitch", color: "#9146FF" },
  { icon: SiYoutube, href: "#", label: "YouTube", color: "#FF0000" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/30 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto py-14">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 grid grid-cols-2 grid-rows-2 gap-0.5">
                <div className="bg-green-400 rounded-sm" style={{ boxShadow: "0 0 6px rgba(74,222,128,0.8)" }} />
                <div className="bg-purple-500 rounded-sm" />
                <div className="bg-purple-500 rounded-sm" />
                <div className="bg-green-400 rounded-sm" style={{ boxShadow: "0 0 6px rgba(74,222,128,0.8)" }} />
              </div>
              <span
                className="text-green-400"
                style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "10px", textShadow: "0 0 8px rgba(57,255,20,0.6)" }}
              >
                MineMates
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              The social platform for serious Minecraft players. Find your squad, conquer together.
            </p>
            <div className="flex items-center gap-3">
              {SOCIALS.map(({ icon: Icon, href, label, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.2, color }}
                  className="w-9 h-9 rounded-lg flex items-center justify-center bg-muted border border-border text-muted-foreground transition-colors"
                  data-testid={`social-${label.toLowerCase()}`}
                >
                  <Icon className="w-4 h-4" style={{ color }} />
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(LINKS).map(([section, items]) => (
            <div key={section}>
              <h4 className="font-bold text-foreground mb-4 text-sm uppercase tracking-widest">{section}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-muted-foreground hover:text-green-400 transition-colors text-sm"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © 2025 MineMates. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
            </span>
            <span className="text-green-400 text-xs font-semibold">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
