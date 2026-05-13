"use client";

import { motion } from "framer-motion";
import type { Vertical } from "@/data/verticals";
import { Target } from "lucide-react";

interface Props {
  vertical: Vertical;
}

export default function ClubAbout({ vertical }: Props) {
  if (!vertical.objectives && !vertical.brand) return null;

  return (
    <section id="club-about" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            About {vertical.brand || vertical.shortName}
          </h2>
          <p className="text-gray-500 text-sm">Mission & Vision</p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="relative pl-6 border-l-4 border-cyan-500 bg-gradient-to-r from-cyan-50/50 to-transparent rounded-r-2xl p-6 md:p-8 mb-10"
          >
            <p className="text-gray-700 text-base md:text-lg leading-relaxed italic">
              &ldquo;{vertical.about}&rdquo;
            </p>
          </motion.div>

          {vertical.objectives && vertical.objectives.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg bg-cyan-100 flex items-center justify-center">
                  <Target size={18} className="text-cyan-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Objectives</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {vertical.objectives.map((obj, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="flex items-start gap-3 bg-white rounded-xl border border-gray-200 p-4 hover:border-cyan-200 hover:shadow-sm transition-all"
                  >
                    <div className="shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 text-white flex items-center justify-center text-xs font-bold mt-0.5 shadow-sm">
                      {i + 1}
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed">{obj}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
