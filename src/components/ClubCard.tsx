"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Vertical } from "@/data/verticals";

interface Props {
  vertical: Vertical;
}

function ClubLogo({ slug, name, shortName }: { slug: string; name: string; shortName: string }) {
  return (
    <div className="relative w-14 h-14 shrink-0">
      <Image
        src={`/images/clubs/${slug}-logo.png`}
        alt={`${name} logo`}
        fill
        className="object-contain"
        onError={(e) => {
          const img = e.target as HTMLImageElement;
          const parent = img.parentElement!;
          img.style.display = "none";
          parent.classList.add("flex", "items-center", "justify-center", "bg-gray-100", "rounded-xl");
          const span = document.createElement("span");
          span.className = "text-xl text-gray-400 font-bold";
          span.textContent = shortName.charAt(0);
          parent.appendChild(span);
        }}
      />
    </div>
  );
}

export default function ClubCard({ vertical }: Props) {
  return (
    <Link
      href={`/centers/${vertical.id}`}
      className="group bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
    >
      <div className="p-6">
        <div className="flex items-center gap-4 mb-4">
          <ClubLogo slug={vertical.id} name={vertical.name} shortName={vertical.shortName} />
          <div>
            <h3 className="text-lg font-bold text-gray-900">{vertical.shortName}</h3>
            <p className="text-xs text-gray-400">{vertical.tagline}</p>
          </div>
        </div>
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
          {vertical.description}
        </p>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <span className="text-xs text-gray-400">
            {vertical.team.length} members
          </span>
          <span className="flex items-center gap-1 text-xs font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
            Explore <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </Link>
  );
}
