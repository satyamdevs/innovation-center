"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import type { Vertical } from "@/data/verticals";
import { Search, Users, X } from "lucide-react";

interface Props {
  vertical: Vertical;
}

const domainColors: Record<string, { bg: string; text: string }> = {
  "Electronics & Avionics": { bg: "bg-cyan-100", text: "text-cyan-700" },
  "Automation": { bg: "bg-violet-100", text: "text-violet-700" },
  "IoT & Robotics": { bg: "bg-emerald-100", text: "text-emerald-700" },
};

function getDomain(branch: string): string {
  const b = branch.toUpperCase();
  if (b.includes("ECE") || b.includes("EEE") || b.includes("ELCE")) return "Electronics & Avionics";
  if (b.includes("VLSI")) return "IoT & Robotics";
  if (b.includes("ME") || b.includes("EN")) return "Automation";
  if (b.includes("CSE") || b.includes("CSIT") || b.includes("AIML") || b.includes("CSEAI") || b.includes("IT") || b.includes("CS") || b.includes("MBA")) return "Automation";
  return "Electronics & Avionics";
}

export default function ClubMembers({ vertical }: Props) {
  const [search, setSearch] = useState("");
  const [domainFilter, setDomainFilter] = useState<string | null>(null);
  const [yearFilter, setYearFilter] = useState<string | null>(null);

  const memberCount = vertical.members?.length || vertical.team?.length || 0;

  const membersWithDomain = useMemo(
    () => (vertical.members || vertical.team || []).map((m) => ({ ...m, domain: getDomain(m.branch) })),
    [vertical.members, vertical.team]
  );

  const domains = useMemo(() => [...new Set(membersWithDomain.map((m) => m.domain))], [membersWithDomain]);
  const years = useMemo(() => [...new Set(membersWithDomain.map((m) => m.year))].sort(), [membersWithDomain]);

  const filtered = useMemo(
    () => membersWithDomain.filter((m) => {
      if (search && !m.name.toLowerCase().includes(search.toLowerCase())) return false;
      if (domainFilter && m.domain !== domainFilter) return false;
      if (yearFilter && m.year !== yearFilter) return false;
      return true;
    }),
    [membersWithDomain, search, domainFilter, yearFilter]
  );

  const clearFilters = () => { setSearch(""); setDomainFilter(null); setYearFilter(null); };
  const hasFilters = search || domainFilter || yearFilter;

  return (
    <section id="club-members" className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">The Team</h2>
          <p className="text-gray-500 text-sm">{memberCount} members and growing</p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="relative mb-4">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search members..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-sm border border-gray-200 rounded-xl bg-white focus:border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500/10 transition-all shadow-sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 mb-5">
            {domains.map((d) => {
              const active = domainFilter === d;
              return (
                <button key={d} onClick={() => setDomainFilter(active ? null : d)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition-all ${active ? "bg-gray-900 text-white border-gray-900 shadow-sm" : "bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50"}`}>
                  {d}
                </button>
              );
            })}
            <span className="w-px h-4 bg-gray-200 mx-1" />
            {years.map((y) => {
              const active = yearFilter === y;
              return (
                <button key={y} onClick={() => setYearFilter(active ? null : y)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition-all ${active ? "bg-gray-900 text-white border-gray-900 shadow-sm" : "bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50"}`}>
                  {y}
                </button>
              );
            })}
            {hasFilters && (
              <button onClick={clearFilters} className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1 ml-2">
                <X size={12} /> Clear
              </button>
            )}
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm bg-white">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-900">
                  {["#", "Name", "Branch", "Year", "Domain"].map((h) => (
                    <th key={h} className={`text-left px-4 py-3.5 text-white text-xs font-semibold uppercase tracking-wider ${h === "Branch" ? "hidden sm:table-cell" : ""} ${h === "Year" ? "hidden md:table-cell" : ""} ${h === "#" ? "w-10" : ""}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-12 text-center text-gray-400 text-sm">
                      <Users size={24} className="mx-auto mb-2 opacity-50" />
                      No members match your filters
                    </td>
                  </tr>
                ) : (
                  filtered.map((member, i) => (
                    <tr key={`${member.name}-${i}`}
                      className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${i % 2 === 0 ? "bg-white" : "bg-gray-50/30"}`}>
                      <td className="px-4 py-3 text-xs text-gray-400 font-mono">{i + 1}</td>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900 whitespace-nowrap">{member.name}</td>
                      <td className="px-4 py-3 text-sm text-gray-600 hidden sm:table-cell whitespace-nowrap">{member.branch}</td>
                      <td className="px-4 py-3 text-sm text-gray-500 hidden md:table-cell whitespace-nowrap">{member.year}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className={`inline-block text-[11px] font-medium px-2.5 py-1 rounded-full ${domainColors[member.domain]?.bg || "bg-gray-100"} ${domainColors[member.domain]?.text || "text-gray-600"}`}>
                          {member.domain}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-gray-400 mt-3 text-center">Showing {filtered.length} of {memberCount} members</p>
        </div>
      </div>
    </section>
  );
}
