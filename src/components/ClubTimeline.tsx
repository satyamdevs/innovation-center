"use client";

import { motion } from "framer-motion";
import type { Vertical } from "@/data/verticals";
import { MapPin, Users } from "lucide-react";

interface Props {
  vertical: Vertical;
}

export default function ClubTimeline({ vertical }: Props) {
  if (!vertical.activities || vertical.activities.length === 0) return null;

  return (
    <section id="club-timeline" className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Activities Timeline</h2>
          <p className="text-gray-500 text-sm">Our journey through the year</p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {vertical.activities.map((activity, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative pl-8 pb-8 last:pb-0"
            >
              <div className="absolute left-[11px] top-2 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 to-blue-400 last:hidden" />
              <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-white border-2 border-cyan-500 flex items-center justify-center z-10">
                <div className="w-2 h-2 rounded-full bg-cyan-500" />
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-xs font-semibold text-cyan-600 bg-cyan-50 px-2.5 py-1 rounded-full">{activity.date}</span>
                  <h3 className="font-semibold text-gray-900 text-sm">{activity.title}</h3>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">{activity.description}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={12} className="text-gray-400" />
                    {activity.venue}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users size={12} className="text-gray-400" />
                    {activity.participants}+ participants
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
