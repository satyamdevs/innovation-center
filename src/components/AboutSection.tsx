"use client";

import { motion } from "framer-motion";
import { aboutData } from "@/data/about";
import { Mail, Phone, User, Building2, Target, ArrowRight } from "lucide-react";
import Link from "next/link";

const highlightIcons = [Target, User, Building2, ArrowRight];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            About Innovation Centre
          </h2>
          <div className="w-20 h-0.5 bg-gray-300 rounded-full mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          <div className="lg:col-span-3">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6"
            >
              {aboutData.description}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-gray-600 text-sm sm:text-base leading-relaxed whitespace-pre-line mb-8"
            >
              {aboutData.descriptionFull}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="flex flex-wrap gap-2 mb-10"
            >
              {aboutData.focusAreas.map((area) => (
                <span
                  key={area}
                  className="px-3 py-1.5 rounded-full bg-gray-100 text-gray-600 text-xs font-medium"
                >
                  {area}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <div className="flex-1 p-5 rounded-xl bg-gray-50 border border-gray-200">
                <div className="w-10 h-10 rounded-xl bg-gray-200 flex items-center justify-center text-gray-600 mb-3">
                  <Building2 size={18} />
                </div>
                <h4 className="font-semibold text-gray-900 text-sm">{aboutData.generalManager.name}</h4>
                <p className="text-xs text-gray-500">{aboutData.generalManager.role}</p>
              </div>
              <div className="flex-1 p-5 rounded-xl bg-gray-50 border border-gray-200">
                <div className="w-10 h-10 rounded-xl bg-gray-200 flex items-center justify-center text-gray-600 mb-3">
                  <User size={18} />
                </div>
                <h4 className="font-semibold text-gray-900 text-sm">{aboutData.head.name}</h4>
                <p className="text-xs text-gray-500 mb-2">{aboutData.head.role}</p>
                <div className="space-y-1">
                  <a href={`mailto:${aboutData.head.email}`} className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-700 transition-colors">
                    <Mail size={12} />
                    {aboutData.head.email}
                  </a>
                  <a href={`tel:${aboutData.head.phone}`} className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-700 transition-colors">
                    <Phone size={12} />
                    {aboutData.head.phone}
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-2">
            <div className="grid grid-cols-2 gap-4">
              {aboutData.highlights.map((h, i) => {
                const Icon = highlightIcons[i % highlightIcons.length];
                return (
                  <motion.div
                    key={h.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                    className="bg-gray-50 rounded-xl border border-gray-200 p-5 text-center hover:shadow-sm transition-shadow"
                  >
                    <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-600 mx-auto mb-3">
                      <Icon size={18} />
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-0.5">
                      {h.value}
                    </div>
                    <p className="text-xs text-gray-500">{h.label}</p>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="mt-6 p-5 rounded-xl bg-gray-900 text-white text-center"
            >
              <p className="text-sm font-semibold mb-1">Ready to Innovate?</p>
              <p className="text-xs text-gray-400 mb-4">
                Join one of our verticals and start building.
              </p>
              <Link
                href="/centers"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-gray-900 text-xs font-semibold hover:bg-gray-100 transition-colors"
              >
                Explore Verticals <ArrowRight size={14} />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
