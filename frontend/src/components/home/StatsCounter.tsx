"use client";

import { useRef, useEffect } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

const stats: Stat[] = [
  { value: 100, suffix: "+", label: "Brands Served" },
  { value: 1, suffix: "M+", label: "Products Delivered" },
  { value: 17, suffix: "+", label: "Years of Excellence" },
  { value: 20, suffix: "+", label: "Cities Covered" },
];

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (v) => Math.floor(v));
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      animate(motionValue, value, { duration: 1.8, ease: "easeOut" });
    }
  }, [inView, motionValue, value]);

  return (
    <span ref={ref} className="font-heading font-bold text-3xl md:text-4xl text-primary">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export function StatsCounter() {
  return (
    <section id="stats" className="bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center text-center gap-1"
            >
              <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              <span className="text-text-muted text-sm">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
