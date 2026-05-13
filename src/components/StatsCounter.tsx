"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { siteConfig } from "@/data/site";
import { Layers, Users, Lightbulb, Calendar } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Layers,
  Users,
  Lightbulb,
  Calendar,
};

interface StatCardProps {
  label: string;
  value: number;
  suffix: string;
  icon: string;
  index: number;
}

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

function StatCard({ label, value, suffix, icon, index }: StatCardProps) {
  const Icon = iconMap[icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center"
    >
      <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-700 mx-auto mb-4">
        {Icon && <Icon size={24} />}
      </div>
      <div className="text-3xl sm:text-4xl font-bold text-gray-900 mb-1">
        <AnimatedCounter target={value} suffix={suffix} />
      </div>
      <p className="text-gray-500 text-sm">{label}</p>
    </motion.div>
  );
}

export default function StatsCounter() {
  const statIcons = ["Layers", "Users", "Lightbulb", "Calendar"];

  return (
    <section className="py-16 sm:py-20 bg-white border-t border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {siteConfig.stats.map((stat, i) => (
            <StatCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              icon={statIcons[i]}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
