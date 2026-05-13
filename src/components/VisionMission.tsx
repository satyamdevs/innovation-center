"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { visionData } from "@/data/vision";
import { Eye, Target, ListChecks, ArrowLeft, ArrowRight } from "lucide-react";

const tabs = [
  { key: "vision", label: "Vision", icon: Eye },
  { key: "mission", label: "Mission", icon: Target },
  { key: "objectives", label: "Objectives", icon: ListChecks },
];

const variants = {
  enter: (dir: number) => ({ x: dir > 0 ? 200 : -200, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -200 : 200, opacity: 0 }),
};

export default function VisionMission() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(0);

  const goTo = (i: number) => {
    setDir(i > active ? 1 : -1);
    setActive(i);
  };

  const current = tabs[active];
  const data =
    active === 0
      ? { type: "text", content: visionData.vision.description }
      : active === 1
        ? { type: "list", content: visionData.mission.points }
        : { type: "list", content: visionData.objectives.points };

  return (
    <section id="vision" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Direction
          </h2>
          <p className="text-gray-500 text-sm">
            What drives everything we do
          </p>
          <div className="w-20 h-0.5 bg-gray-300 rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="flex border-b border-gray-200">
            {tabs.map((tab, i) => {
              const Icon = tab.icon;
              const isActive = i === active;
              return (
                <button
                  key={tab.key}
                  onClick={() => goTo(i)}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 px-4 text-sm font-medium transition-all relative ${
                    isActive ? "text-gray-900" : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  <Icon size={16} />
                  <span className="hidden sm:inline">{tab.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={active}
                custom={dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="p-8 sm:p-10"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-gray-700 shrink-0">
                    {current.icon && <current.icon size={22} />}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {active === 0
                        ? visionData.vision.title
                        : active === 1
                          ? visionData.mission.title
                          : visionData.objectives.title}
                    </h3>
                  </div>
                </div>

                {data.type === "text" ? (
                  <p className="text-gray-600 leading-relaxed text-base sm:text-lg">
                    {data.content as string}
                  </p>
                ) : (
                  <ul className="space-y-4">
                    {(data.content as string[]).map((point, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.05 }}
                        className="flex gap-3 text-gray-600 leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2.5 shrink-0" />
                        {point}
                      </motion.li>
                    ))}
                  </ul>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between px-8 pb-6">
            <button
              onClick={() => goTo(Math.max(0, active - 1))}
              disabled={active === 0}
              className="flex items-center gap-1 text-sm text-gray-400 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft size={14} />
              Previous
            </button>

            <div className="flex gap-2">
              {tabs.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === active ? "bg-gray-900 w-6" : "bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => goTo(Math.min(tabs.length - 1, active + 1))}
              disabled={active === tabs.length - 1}
              className="flex items-center gap-1 text-sm text-gray-400 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Next
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
