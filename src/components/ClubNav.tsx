"use client";

import { useEffect, useState, useMemo } from "react";
import type { Vertical } from "@/data/verticals";

interface Props {
  vertical: Vertical;
}

export default function ClubNav({ vertical }: Props) {
  const [activeId, setActiveId] = useState("club-about");

  const items = useMemo(
    () =>
      (
        [
          { id: "club-about", label: "About" },
          vertical.focusDomains && { id: "club-domains", label: "Domains" },
          { id: "club-team", label: "Team" },
          vertical.activities && { id: "club-timeline", label: "Timeline" },
          vertical.achievements && { id: "club-achievements", label: "Achievements" },
          vertical.members && { id: "club-members", label: "Members" },
          { id: "club-events", label: "Events" },
          { id: "club-gallery", label: "Gallery" },
          { id: "club-join", label: "Join" },
        ] as { id: string; label: string }[]
      ).filter((x): x is { id: string; label: string } => !!x),
    [vertical.focusDomains, vertical.activities, vertical.achievements, vertical.members]
  );

  useEffect(() => {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 }
    );

    for (const { id } of items) {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    }

    return () => sectionObserver.disconnect();
  }, [items]);

  return (
    <nav className="sticky top-[56px] z-40 bg-white/80 backdrop-blur-lg border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1 overflow-x-auto py-2.5 scrollbar-none">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`shrink-0 text-xs font-medium px-3 py-1.5 rounded-full transition-all duration-200 ${
                activeId === item.id
                  ? "bg-gray-900 text-white shadow-sm"
                  : "text-gray-500 hover:text-gray-800 hover:bg-gray-100"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
