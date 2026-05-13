"use client";

import { motion } from "framer-motion";
import { useRef, ReactNode } from "react";

interface Props {
  id?: string;
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function SectionWrapper({ id, children, className = "", delay = 0 }: Props) {
  const ref = useRef(null);

  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.section>
  );
}
