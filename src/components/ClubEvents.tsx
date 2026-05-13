"use client";

import { motion } from "framer-motion";
import type { Vertical } from "@/data/verticals";
import { Calendar } from "lucide-react";

interface Props {
  vertical: Vertical;
}

export default function ClubEvents({ vertical }: Props) {
  return (
    <section id="club-events" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Events & Activities</h2>
          <p className="text-gray-500 text-sm">Highlighted events and achievements</p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {vertical.events.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group relative bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-cyan-200 transition-all"
            >
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full" />
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-white shrink-0 shadow-sm">
                  <Calendar size={16} />
                </div>
                <h3 className="font-semibold text-gray-900 text-sm">{event.title}</h3>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed pl-12">{event.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
