"use client";

import { motion } from "framer-motion";
import type { Vertical } from "@/data/verticals";
import { iconMap } from "@/data/verticals";

interface Props {
  vertical: Vertical;
}

const domainAccents: Record<string, { from: string; to: string; bg: string; text: string; iconBg: string }> = {
  "Electronics & Avionics": { from: "from-cyan-500", to: "to-blue-600", bg: "bg-cyan-50", text: "text-cyan-700", iconBg: "bg-cyan-100 text-cyan-600" },
  "CAD & Design": { from: "from-violet-500", to: "to-purple-600", bg: "bg-violet-50", text: "text-violet-700", iconBg: "bg-violet-100 text-violet-600" },
  "Automation": { from: "from-emerald-500", to: "to-green-600", bg: "bg-emerald-50", text: "text-emerald-700", iconBg: "bg-emerald-100 text-emerald-600" },
  "IoT & Robotics": { from: "from-orange-500", to: "to-amber-600", bg: "bg-orange-50", text: "text-orange-700", iconBg: "bg-orange-100 text-orange-600" },
  "Rover Development": { from: "from-rose-500", to: "to-pink-600", bg: "bg-rose-50", text: "text-rose-700", iconBg: "bg-rose-100 text-rose-600" },
};

export default function ClubDomains({ vertical }: Props) {
  if (!vertical.focusDomains || vertical.focusDomains.length === 0) return null;

  return (
    <section id="club-domains" className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Focus Domains</h2>
          <p className="text-gray-500 text-sm">Areas of expertise and exploration</p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 max-w-6xl mx-auto">
          {vertical.focusDomains.map((domain, i) => {
            const Icon = iconMap[domain.icon] || null;
            const accent = domainAccents[domain.name] || { from: "from-cyan-500", to: "to-blue-600", bg: "bg-cyan-50", text: "text-cyan-700", iconBg: "bg-cyan-100 text-cyan-600" };

            return (
              <motion.div
                key={domain.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group relative bg-white rounded-xl border border-gray-200 p-5 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${accent.from} ${accent.to} opacity-0 group-hover:opacity-100 transition-opacity`} />
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3", accent.iconBg)}>
                  {Icon && <Icon size={22} />}
                </div>
                <h3 className="font-semibold text-gray-900 text-sm mb-1.5">{domain.name}</h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-3">{domain.description}</p>
                <div className={cn("inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full", accent.bg, accent.text)}>
                  <span className="text-base leading-none">{domain.memberCount}</span> members
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function cn(...classes: (string | false | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}
