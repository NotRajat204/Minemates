import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Search, ChevronRight, Users } from "lucide-react";

const BLOCKS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.floor(Math.random() * 20) + 10,
  color: i % 3 === 0 ? "#39FF14" : i % 3 === 1 ? "#9B59B6" : "#1a5c1a",
  duration: Math.random() * 8 + 6,
  delay: Math.random() * 4,
}));

const PARTICLES = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.floor(Math.random() * 4) + 2,
  duration: Math.random() * 10 + 8,
  delay: Math.random() * 5,
}));

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const dots = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 2 + 1,
      color: Math.random() > 0.5 ? "rgba(57,255,20," : "rgba(155,89,182,",
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
        if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
        ctx.beginPath();
        ctx.rect(d.x, d.y, d.size * 2, d.size * 2);
        ctx.fillStyle = d.color + "0.6)";
        ctx.fill();
      });
      dots.forEach((d1, i) => {
        dots.slice(i + 1).forEach((d2) => {
          const dist = Math.hypot(d1.x - d2.x, d1.y - d2.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(d1.x, d1.y);
            ctx.lineTo(d2.x, d2.y);
            ctx.strokeStyle = `rgba(57,255,20,${0.04 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      animFrame = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(57,255,20,0.08) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 80%, rgba(155,89,182,0.1) 0%, transparent 50%)",
        }}
      />

      {BLOCKS.map((b) => (
        <motion.div
          key={b.id}
          className="absolute opacity-20 rounded-sm"
          style={{
            left: `${b.x}%`,
            top: `${b.y}%`,
            width: b.size,
            height: b.size,
            backgroundColor: b.color,
            imageRendering: "pixelated",
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 90, 180, 270, 360],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border border-green-400/30 bg-green-400/5"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
          </span>
          <span className="text-green-400 text-sm font-bold flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5" />
            47,293 Online Now
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight"
          style={{ fontFamily: "'Rajdhani', sans-serif" }}
        >
          Find Your Perfect{" "}
          <span
            className="text-green-400"
            style={{ textShadow: "0 0 30px rgba(57,255,20,0.6), 0 0 60px rgba(57,255,20,0.3)" }}
          >
            Minecraft
          </span>{" "}
          <br className="hidden sm:block" />
          <span
            className="text-purple-400"
            style={{ textShadow: "0 0 30px rgba(155,89,182,0.6)" }}
          >
            Squad
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-muted-foreground text-lg sm:text-xl mb-8 max-w-2xl mx-auto leading-relaxed"
        >
          Connect with 50,000+ active Minecraft players. Find teammates for PvP, Bedwars,
          Survival, and more. Build your squad and dominate together.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(57,255,20,0.7)" }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById("find-players")?.scrollIntoView({ behavior: "smooth" })}
            className="flex items-center gap-2 px-8 py-3.5 rounded-xl text-base font-bold text-black bg-green-400 transition-all"
            style={{ boxShadow: "0 0 20px rgba(57,255,20,0.5)", fontFamily: "'Rajdhani', sans-serif", letterSpacing: "0.05em" }}
            data-testid="hero-find-players"
          >
            <Search className="w-5 h-5" />
            Find Players
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, borderColor: "#9B59B6", boxShadow: "0 0 20px rgba(155,89,182,0.4)" }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-8 py-3.5 rounded-xl text-base font-bold text-purple-400 border border-purple-500/60 bg-purple-500/5 transition-all"
            style={{ fontFamily: "'Rajdhani', sans-serif", letterSpacing: "0.05em" }}
            data-testid="hero-explore-servers"
          >
            Explore Servers
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex items-center justify-center gap-8 flex-wrap"
        >
          {[
            { val: "50K+", label: "Players" },
            { val: "10K+", label: "Servers" },
            { val: "2M+", label: "Friendships" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div
                className="text-2xl font-bold text-green-400"
                style={{ textShadow: "0 0 10px rgba(57,255,20,0.5)" }}
              >
                {s.val}
              </div>
              <div className="text-xs text-muted-foreground uppercase tracking-widest">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer" onClick={() => document.getElementById("find-players")?.scrollIntoView({ behavior: "smooth" })}>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-muted-foreground/40 rounded-full flex justify-center pt-2"
        >
          <div className="w-1.5 h-1.5 bg-muted-foreground/60 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
