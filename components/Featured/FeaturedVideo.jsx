import React from "react";
import { motion } from "framer-motion";

const FeaturedVideo = ({ ...props }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.94, y: 24 }}
    whileInView={{ opacity: 1, scale: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    className="relative w-full aspect-[3/4] md:aspect-[856/1024] overflow-hidden rounded-3xl shadow-md z-30 bg-gradient-to-br from-neutral-900 via-neutral-800 to-black border border-white/10 flex items-end p-7 md:p-10"
    {...props}
  >
    <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 70% 25%, rgba(255,255,255,.35), transparent 30%), linear-gradient(135deg, transparent 45%, rgba(255,255,255,.08) 46%, transparent 47%)" }} />
    <div className="relative z-10">
      <div className="text-[clamp(5rem,13vw,11rem)] leading-none font-black tracking-[-0.12em] text-white">VV</div>
      <p className="mt-5 text-xs md:text-sm tracking-[0.28em] uppercase text-white/60">AI Automation · Agentic AI</p>
    </div>
    <div className="absolute top-7 right-7 text-white/50 text-xs tracking-[0.25em]">PORTFOLIO / 2026</div>
  </motion.div>
);
export default FeaturedVideo;
