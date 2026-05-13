"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { siteConfig } from "@/data/site";
import Image from "next/image";
import HeroAnimation from "./HeroAnimation";

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-center lg:justify-start gap-4 mb-8"
            >
              <div className="relative w-16 h-16 sm:w-20 sm:h-20">
                <Image
                  src={siteConfig.logos.college}
                  alt={siteConfig.collegeName}
                  fill
                  className="object-contain"
                  onError={(e) => {
                    const img = e.target as HTMLImageElement;
                    img.style.display = "none";
                    img.parentElement!.classList.add("flex", "items-center", "justify-center", "bg-gray-100", "rounded-xl");
                    img.parentElement!.innerHTML = '<span class="text-xs text-gray-400 font-bold">KIET</span>';
                  }}
                />
              </div>
              <div className="w-px h-12 bg-gray-300 hidden sm:block" />
              <div className="relative w-16 h-16 sm:w-20 sm:h-20">
                <Image
                  src={siteConfig.logos.center}
                  alt={siteConfig.centerName}
                  fill
                  className="object-contain"
                  onError={(e) => {
                    const img = e.target as HTMLImageElement;
                    img.style.display = "none";
                    img.parentElement!.classList.add("flex", "items-center", "justify-center", "bg-gray-100", "rounded-xl");
                    img.parentElement!.innerHTML = '<span class="text-xs text-gray-400 font-bold">IC</span>';
                  }}
                />
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-4"
            >
              {siteConfig.centerName}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="text-lg sm:text-xl text-gray-700 font-medium mb-4"
            >
              {siteConfig.centerTagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="text-base text-gray-500 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed"
            >
              {siteConfig.centerShortDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button
                onClick={() => scrollTo("#verticals")}
                className="px-8 py-3.5 rounded-xl bg-gray-900 text-white font-semibold text-base hover:bg-gray-800 transition-all"
              >
                Explore Verticals
              </button>
              <button
                onClick={() => scrollTo("#about")}
                className="px-8 py-3.5 rounded-xl border-2 border-gray-300 text-gray-700 font-semibold text-base hover:border-gray-900 hover:text-gray-900 transition-all"
              >
                Learn More
              </button>
            </motion.div>
          </div>

            <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex-1 max-w-sm w-full h-72 sm:h-80"
          >
            <HeroAnimation />
          </motion.div>
        </div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={() => scrollTo("#about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 hover:text-gray-600 transition-colors animate-bounce"
      >
        <ArrowDown size={24} />
      </motion.button>
    </section>
  );
}
