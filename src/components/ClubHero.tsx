"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowDown, Trophy, Users, Calendar } from "lucide-react";
import type { Vertical } from "@/data/verticals";

interface Props {
  vertical: Vertical;
}

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    let start = 0;
    const duration = 1200;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [hasStarted, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function ClubHero({ vertical }: Props) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const stats = [
    { icon: Users, value: vertical.members?.length || vertical.team.length, suffix: "+", label: "Members" },
    { icon: Trophy, value: vertical.achievements?.length || 0, suffix: "", label: "Achievements" },
    { icon: Calendar, value: vertical.activities?.length || vertical.events.length, suffix: "+", label: "Events" },
  ];

  return (
    <section className="relative min-h-[70vh] flex items-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-400 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-24 relative z-10">
        <Link
          href="/centers"
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          All Centers
        </Link>

        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="shrink-0"
          >
            <div className="relative w-32 h-32 sm:w-40 sm:h-40">
              <Image
                src={`/images/clubs/${vertical.id}-logo.png`}
                alt={`${vertical.name} logo`}
                fill
                className="object-contain drop-shadow-lg brightness-0 invert"
                onError={(e) => {
                  const img = e.target as HTMLImageElement;
                  img.style.display = "none";
                  img.parentElement!.classList.add(
                    "flex", "items-center", "justify-center",
                    "bg-white/10", "rounded-2xl"
                  );
                  img.parentElement!.innerHTML = `<span class="text-4xl text-white font-bold">${vertical.shortName.charAt(0)}</span>`;
                }}
              />
            </div>
          </motion.div>

          <div className="flex-1 text-center md:text-left">
            {vertical.brand && (
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 }}
                className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-cyan-400 bg-cyan-400/10 px-3 py-1 rounded-full mb-3"
              >
                {vertical.brand}
              </motion.span>
            )}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2"
            >
              {vertical.name}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-gray-400 font-medium mb-4"
            >
              {vertical.tagline}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-gray-300 leading-relaxed max-w-2xl"
            >
              {vertical.about}
            </motion.p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto md:mx-0"
        >
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="text-center md:text-left">
                <Icon size={20} className="text-cyan-400 mx-auto md:mx-0 mb-1" />
                <p className="text-2xl sm:text-3xl font-bold text-white">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
              </div>
            );
          })}
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        onClick={() => scrollTo("club-about")}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-500 hover:text-gray-300 transition-colors animate-bounce"
      >
        <ArrowDown size={20} />
      </motion.button>
    </section>
  );
}
