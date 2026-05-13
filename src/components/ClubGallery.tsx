"use client";

import { motion } from "framer-motion";
import type { Vertical } from "@/data/verticals";
import { ImageIcon } from "lucide-react";

interface Props {
  vertical: Vertical;
}

export default function ClubGallery({ vertical }: Props) {
  const items = Array.from({ length: vertical.galleryCount }, (_, i) => ({
    id: i + 1,
    title: `${vertical.shortName} Event ${i + 1}`,
  }));

  return (
    <section id="club-gallery" className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Gallery
          </h2>
          <p className="text-gray-500 text-sm">Moments from our journey</p>
          <div className="w-16 h-0.5 bg-gray-300 rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="relative group rounded-lg overflow-hidden bg-gray-200 aspect-square cursor-pointer"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <ImageIcon size={28} className="text-gray-400" />
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-end">
                <div className="p-3 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-200">
                  <p className="text-white text-xs font-medium">{item.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
