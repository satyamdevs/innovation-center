"use client";

import { motion } from "framer-motion";
import { galleryItems } from "@/data/gallery";
import { ImageIcon } from "lucide-react";

export default function GalleryGrid() {
  return (
    <section id="gallery" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Photo Gallery
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Glimpses of our events, workshops, and innovation journey.
          </p>
          <div className="w-20 h-0.5 bg-gray-300 rounded-full mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="relative group rounded-xl overflow-hidden bg-gray-200 aspect-[4/3] cursor-pointer"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <ImageIcon size={40} className="text-gray-400" />
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end">
                <div className="p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="text-white font-semibold text-sm">{item.title}</p>
                  <span className="text-white/70 text-xs">{item.category}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
