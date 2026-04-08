"use client";

import { motion } from "framer-motion";

export function UniversalContext() {
  return (
    <div className="relative flex flex-col h-full w-full px-4 md:px-12 lg:px-20 py-8 md:py-16 overflow-hidden">
      {/* Background arc visualization */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg
          viewBox="0 0 800 800"
          className="w-[600px] h-[600px] md:w-[800px] md:h-[800px] lg:w-[1000px] lg:h-[1000px] opacity-[0.06]"
          fill="none"
        >
          <motion.circle cx="400" cy="400" r="380" stroke="currentColor" strokeWidth="1" className="text-foreground"
            initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 2, ease: "easeOut" }} />
          <motion.circle cx="400" cy="400" r="280" stroke="currentColor" strokeWidth="1" className="text-foreground"
            initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 1.8, delay: 0.3, ease: "easeOut" }} />
          <motion.circle cx="400" cy="400" r="180" stroke="currentColor" strokeWidth="1.5" className="text-foreground"
            initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }} />
          <motion.circle cx="400" cy="400" r="60" stroke="currentColor" strokeWidth="2" className="text-foreground"
            initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, delay: 1, ease: "easeOut" }} />
          {[0, 60, 120, 180, 240, 300].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            return (
              <motion.line key={angle}
                x1={400 + 80 * Math.cos(rad)} y1={400 + 80 * Math.sin(rad)}
                x2={400 + 360 * Math.cos(rad)} y2={400 + 360 * Math.sin(rad)}
                stroke="currentColor" strokeWidth="0.5" className="text-foreground"
                initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.8 + i * 0.1, ease: "easeOut" }} />
            );
          })}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            return (
              <motion.circle key={`dot-${angle}`}
                cx={400 + 280 * Math.cos(rad)} cy={400 + 280 * Math.sin(rad)} r="4"
                fill="currentColor" className="text-foreground"
                initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 0.4 }}
                transition={{ duration: 0.4, delay: 1.2 + i * 0.08 }} />
            );
          })}
        </svg>
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <motion.div
          className="flex-shrink-0 mb-6 md:mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-muted-foreground uppercase text-xs tracking-wider mb-2">
            The Platform
          </p>
          <h2 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold text-foreground leading-tight">
            Universal Context
          </h2>
        </motion.div>

        <div className="flex-1 flex flex-col justify-center gap-8 md:gap-10">
          <motion.p
            className="text-xl md:text-2xl lg:text-3xl text-foreground leading-relaxed font-medium max-w-4xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Every resource, every module, every policy, every pattern across your entire estate. Unified into a foundational layer that makes every engineer as informed as your best.
          </motion.p>

          <motion.p
            className="text-base md:text-lg text-muted-foreground max-w-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            When people leave, when new engineers join, when new projects start, the context stays. Your institutional knowledge is embedded in the platform, not trapped in people&apos;s heads.
          </motion.p>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            {[
              { label: "Cloud Resources", detail: "Every account, region, and resource" },
              { label: "IaC Patterns", detail: "Modules, conventions, and decisions" },
              { label: "Compliance Policies", detail: "Frameworks and guardrails" },
              { label: "Team Knowledge", detail: "The how, not just the what" },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-foreground font-semibold text-sm md:text-base">{item.label}</p>
                <p className="text-muted-foreground text-xs md:text-sm mt-0.5">{item.detail}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
