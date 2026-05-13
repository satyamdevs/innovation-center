"use client";

import { motion } from "framer-motion";
import type { Vertical } from "@/data/verticals";
import { Mail, Globe, ArrowRight, User, Shield } from "lucide-react";

interface Props {
  vertical: Vertical;
}

export default function ClubCTA({ vertical }: Props) {
  return (
    <section id="club-join" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-8 sm:p-10 text-white shadow-xl overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-500/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl" />
            <div className="absolute bottom-0 left-0 w-56 h-56 bg-blue-500/10 rounded-full translate-y-1/2 -translate-x-1/3 blur-2xl" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              <div className="flex-1 text-center lg:text-left">
                <h3 className="text-2xl sm:text-3xl font-bold mb-2">
                  Join {vertical.brand || vertical.shortName}
                </h3>
                <p className="text-gray-400 text-sm mb-6 max-w-md">
                  Be part of a team that builds, competes, and innovates. Whether you&apos;re into electronics, design, or code — there&apos;s a place for you.
                </p>
                <a
                  href={vertical.socialLinks?.instagram || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-gray-900 px-6 py-3 rounded-xl font-medium text-sm hover:bg-gray-100 transition-colors shadow-lg"
                >
                  <Globe size={18} />
                  Follow on Instagram
                  <ArrowRight size={16} />
                </a>
              </div>

              <div className="shrink-0 w-full lg:w-auto space-y-3 text-sm">
                <div className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3">
                  <User size={16} className="text-cyan-400 shrink-0" />
                  <div>
                    <p className="text-gray-500 text-xs">President</p>
                    <p className="font-medium">{vertical.president}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3">
                  <Shield size={16} className="text-cyan-400 shrink-0" />
                  <div>
                    <p className="text-gray-500 text-xs">Coordinator</p>
                    <p className="font-medium">{vertical.coordinator.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3">
                  <Mail size={16} className="text-cyan-400 shrink-0" />
                  <div>
                    <p className="text-gray-500 text-xs">Email</p>
                    <a href="mailto:dronetechnology@kiet.edu" className="font-medium hover:underline">dronetechnology@kiet.edu</a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
