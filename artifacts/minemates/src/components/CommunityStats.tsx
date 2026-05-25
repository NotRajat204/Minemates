import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const STATS = [
  { value: 50000, suffix: "+", label: "Active Players", prefix: "" },
  { value: 10000, suffix: "+", label: "Servers Listed", prefix: "" },
  { value: 2, suffix: "M+", label: "Friendships Made", prefix: "" },
  { value: 500, suffix: "K+", label: "Matches Played", prefix: "" },
];

function AnimatedCounter({ value, suffix, prefix }: { value: number; suffix: string; prefix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    const interval = duration / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, interval);
    return () => clearInterval(timer);
  }, [inView, value]);

  const display = value >= 1000000
    ? (count / 1000000).toFixed(count >= 1000000 ? 0 : 1)
    : value >= 1000
    ? (count / 1000).toFixed(0)
    : count;

  return (
    <span ref={ref}>
      {prefix}{display}{suffix}
    </span>
  );
}

export default function CommunityStats() {
  return (
    <section
      className="py-24 px-4 sm:px-6 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, rgba(57,255,20,0.04) 0%, rgba(155,89,182,0.06) 50%, rgba(57,255,20,0.03) 100%)",
        borderTop: "1px solid rgba(57,255,20,0.1)",
        borderBottom: "1px solid rgba(155,89,182,0.1)",
      }}
    >
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 32px, rgba(57,255,20,0.3) 32px, rgba(57,255,20,0.3) 33px), repeating-linear-gradient(90deg, transparent, transparent 32px, rgba(57,255,20,0.3) 32px, rgba(57,255,20,0.3) 33px)",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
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
            The{" "}
            <span
              className="text-green-400"
              style={{ textShadow: "0 0 20px rgba(57,255,20,0.5)" }}
            >
              MineMates
            </span>{" "}
            Community
          </h2>
          <p className="text-muted-foreground text-lg">
            Numbers that prove the squad is real.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative text-center p-6 rounded-xl border border-green-400/10 bg-card/50 backdrop-blur-sm"
              style={{ boxShadow: "0 0 30px rgba(57,255,20,0.04)" }}
              data-testid={`stat-${i}`}
            >
              <div
                className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 font-mono"
                style={{
                  color: "#39FF14",
                  textShadow: "0 0 20px rgba(57,255,20,0.6), 0 0 40px rgba(57,255,20,0.3)",
                  fontFamily: "'Rajdhani', sans-serif",
                }}
              >
                <AnimatedCounter value={s.value} suffix={s.suffix} prefix={s.prefix} />
              </div>
              <div className="text-sm text-muted-foreground font-semibold uppercase tracking-wider">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
