"use client";

import { motion } from "framer-motion";
import { verticals } from "@/data/verticals";
import Image from "next/image";
import Link from "next/link";

function ClubIcon({ id, name, shortName }: { id: string; name: string; shortName: string }) {
  return (
    <div className="relative w-12 h-12 shrink-0">
      <Image
        src={`/images/clubs/${id}-logo.png`}
        alt={`${name} logo`}
        fill
        className="object-contain"
        onError={(e) => {
          const img = e.target as HTMLImageElement;
          const parent = img.parentElement!;
          img.style.display = "none";
          parent.classList.add("flex", "items-center", "justify-center", "bg-gray-100", "rounded-xl");
          const span = document.createElement("span");
          span.className = "text-base text-gray-400 font-bold";
          span.textContent = shortName.charAt(0);
          parent.appendChild(span);
        }}
      />
    </div>
  );
}

export default function VerticalsGrid() {
  return (
    <section id="verticals" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Innovation Verticals
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            The KIET Innovation Centre comprises multiple innovation verticals that provide students with focused opportunities for learning, experimentation, and practical development.
          </p>
          <div className="w-20 h-0.5 bg-gray-300 rounded-full mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {verticals.map((vertical, i) => (
            <Link key={vertical.id} href={`/centers/${vertical.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <ClubIcon id={vertical.id} name={vertical.name} shortName={vertical.shortName} />
                <h3 className="text-lg font-bold text-gray-900 mt-4 mb-2">{vertical.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {vertical.description}
                </p>
                {vertical.president && (
                  <p className="text-xs text-gray-400">
                    President: <span className="text-gray-600 font-medium">{vertical.president}</span>
                  </p>
                )}
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
