"use client";

import { motion } from "framer-motion";
import { teamMembers } from "@/data/team";

export default function TeamTable() {
  return (
    <section id="team" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Team
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Meet the student leaders driving innovation across all verticals.
          </p>
          <div className="w-20 h-0.5 bg-gray-300 rounded-full mx-auto mt-6" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="overflow-x-auto"
        >
          <table className="w-full bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200">
            <thead>
              <tr className="bg-gray-900">
                <th className="text-left px-6 py-4 text-white text-sm font-semibold">Club</th>
                <th className="text-left px-6 py-4 text-white text-sm font-semibold">President</th>
                <th className="text-left px-6 py-4 text-white text-sm font-semibold">Contact</th>
                <th className="text-left px-6 py-4 text-white text-sm font-semibold hidden md:table-cell">Email</th>
              </tr>
            </thead>
            <tbody>
              {teamMembers.map((member, i) => (
                <motion.tr
                  key={member.club}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                    i % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                  }`}
                >
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{member.club}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{member.president}</td>
                  <td className="px-6 py-4">
                    <a
                      href={`tel:${member.contact}`}
                      className="text-sm text-gray-700 hover:text-gray-900 font-medium transition-colors"
                    >
                      {member.contact.replace(/(\d{5})(\d{5})/, "$1 $2")}
                    </a>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <a
                      href={`mailto:${member.email}`}
                      className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
                    >
                      {member.email}
                    </a>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
