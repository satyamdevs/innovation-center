"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Vertical } from "@/data/verticals";
import { MapPin, Calendar, ChevronDown, ChevronUp, Users, Star } from "lucide-react";

interface Props {
  vertical: Vertical;
}

const positionBadge: Record<string, { label: string; ring: string; bg: string }> = {
  "1st": { label: "1st Place", ring: "ring-amber-400", bg: "bg-amber-50" },
  "2nd": { label: "2nd Place", ring: "ring-gray-300", bg: "bg-gray-50" },
  "3rd": { label: "3rd Place", ring: "ring-orange-300", bg: "bg-orange-50" },
};

export default function ClubAchievements({ vertical }: Props) {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  if (!vertical.achievements || vertical.achievements.length === 0) return null;

  const top = vertical.achievements.filter((a) => a.position === "1st").slice(0, 3);
  const rest = vertical.achievements.filter((a) => !top.includes(a));

  return (
    <section id="club-achievements" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Achievements</h2>
          <p className="text-gray-500 text-sm">Competition highlights and awards</p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {top.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {top.map((a, i) => (
                <motion.div
                  key={`top-${i}`}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="relative bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-200 p-5 shadow-sm overflow-hidden"
                >
                  <Star size={24} className="absolute top-3 right-3 text-amber-300" />
                  <div className="text-2xl mb-2">🥇</div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">{a.title}</h3>
                  <p className="text-xs text-gray-600 mb-1 line-clamp-2">{a.description}</p>
                  {a.prize && <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full inline-block mb-2">{a.prize}</span>}
                  <p className="text-[11px] text-gray-500">{a.venue} · {a.date}</p>
                </motion.div>
              ))}
            </div>
          )}

          <div className="space-y-3">
            {rest.map((achievement, i) => {
              const isExpanded = expandedId === i + top.length;
              const pos = positionBadge[achievement.position];

              return (
                <motion.div
                  key={i + top.length}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.25, delay: i * 0.03 }}
                >
                  <div className="rounded-xl border border-gray-200 bg-white hover:shadow-sm transition-shadow overflow-hidden">
                    <div className="p-4">
                      <div className="flex items-start gap-3">
                        <div className={`shrink-0 w-9 h-9 rounded-lg ${pos?.bg || "bg-gray-50"} flex items-center justify-center text-base`}>
                          {achievement.position === "1st" ? "🥇" : achievement.position === "2nd" ? "🥈" : achievement.position === "3rd" ? "🥉" : "🏅"}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 mb-1">
                            <h3 className="font-semibold text-gray-900 text-sm">{achievement.title}</h3>
                            {achievement.prize && (
                              <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full shrink-0 self-start">{achievement.prize}</span>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 leading-relaxed">{achievement.description}</p>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-gray-500 mt-1">
                            <span className="flex items-center gap-1"><Calendar size={10} />{achievement.date}</span>
                            <span className="flex items-center gap-1"><MapPin size={10} />{achievement.venue}</span>
                          </div>
                        </div>
                        {achievement.members.length > 0 && (
                          <button onClick={() => setExpandedId(isExpanded ? null : i + top.length)} className="shrink-0 mt-0.5 text-gray-400 hover:text-gray-600 transition-colors">
                            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                          </button>
                        )}
                      </div>
                    </div>
                    <AnimatePresence>
                      {isExpanded && achievement.members.length > 0 && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="border-t border-gray-100 bg-gray-50 overflow-hidden">
                          <div className="p-4">
                            <div className="flex items-center gap-1.5 mb-2.5">
                              <Users size={13} className="text-gray-500" />
                              <span className="text-xs font-medium text-gray-600">Team Members ({achievement.members.length})</span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {achievement.members.map((m, mi) => (
                                <span key={mi} className="inline-flex items-center gap-1 text-xs bg-white border border-gray-200 rounded-full px-2.5 py-1 text-gray-700">
                                  {m.name}<span className="text-gray-400">·</span><span className="text-gray-400">{m.branch} {m.year}</span>
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
