"use client";

import { motion } from "framer-motion";
import type { Vertical } from "@/data/verticals";
import { Mail, Phone, Shield } from "lucide-react";

interface Props {
  vertical: Vertical;
}

const roleColors: Record<string, string> = {
  "President": "bg-amber-100 text-amber-700 border-amber-200",
  "Vice President": "bg-gray-100 text-gray-700 border-gray-200",
  "Technical Head": "bg-blue-100 text-blue-700 border-blue-200",
  "Electronics Head": "bg-cyan-100 text-cyan-700 border-cyan-200",
  "IoT, Robotics & Rover Head": "bg-emerald-100 text-emerald-700 border-emerald-200",
  "Automation Head": "bg-violet-100 text-violet-700 border-violet-200",
  "Core Member": "bg-gray-100 text-gray-600 border-gray-200",
};

export default function ClubTeam({ vertical }: Props) {
  const teamList = vertical.coreTeam || vertical.team;

  return (
    <section id="club-team" className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Core Leadership
          </h2>
          <p className="text-gray-500 text-sm">Faculty Coordinator & Core Team</p>
          <div className="w-16 h-0.5 bg-gray-300 rounded-full mx-auto mt-4" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="max-w-lg mx-auto mb-10"
        >
          <div className="bg-white rounded-xl border border-gray-200 p-5 text-center shadow-sm">
            <div className="w-12 h-12 rounded-full bg-cyan-50 flex items-center justify-center text-cyan-600 mx-auto mb-3">
              <Shield size={20} />
            </div>
            <h4 className="font-semibold text-gray-900 text-sm">
              {vertical.coordinator.name}
            </h4>
            <p className="text-xs text-gray-500 mb-2">Faculty Coordinator</p>
            <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
              <a
                href={`mailto:${vertical.coordinator.email}`}
                className="flex items-center gap-1 hover:text-gray-700 transition-colors"
              >
                <Mail size={12} />
                {vertical.coordinator.email}
              </a>
              {vertical.coordinator.phone && (
                <a
                  href={`tel:${vertical.coordinator.phone}`}
                  className="flex items-center gap-1 hover:text-gray-700 transition-colors"
                >
                  <Phone size={12} />
                  {vertical.coordinator.phone}
                </a>
              )}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {teamList.map((member, i) => {
            const roleKey = "role" in member ? (member as Record<string, string>).role : "";
            const colorClass = roleColors[roleKey] || "bg-gray-100 text-gray-600 border-gray-200";

            return (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
                className="bg-white rounded-xl border border-gray-200 p-5 text-center shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 mx-auto mb-3 text-lg font-semibold">
                  {member.name.charAt(0)}
                </div>
                <h4 className="font-semibold text-gray-900 text-sm">
                  {member.name}
                </h4>
                {roleKey && (
                  <span className={`inline-block text-[11px] font-medium px-2.5 py-0.5 rounded-full border mt-1.5 mb-2 ${colorClass}`}>
                    {roleKey}
                  </span>
                )}
                <p className="text-xs text-gray-500">
                  {member.branch} · {member.year}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
