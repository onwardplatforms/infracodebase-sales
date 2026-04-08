"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "90%", label: "of IT leaders concerned about ungoverned AI across their org", source: "2025 IT Survey" },
  { value: "$670K", label: "added cost per breach caused by shadow AI", source: "IBM, 2025" },
  { value: "54%", label: "cite AI governance as a top enterprise risk priority", source: "Up from 29% two years ago" },
];

export function EnterpriseReality() {
  return (
    <div className="flex flex-col h-full w-full px-4 md:px-12 lg:px-20 py-8 md:py-16">
      <motion.div
        className="flex-shrink-0 mb-8 md:mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-muted-foreground uppercase text-xs tracking-wider mb-2">
          The Reality
        </p>
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-foreground leading-tight">
          Your engineers are already using AI
        </h2>
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-foreground leading-tight">
          for cloud infrastructure.
        </h2>
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-muted-foreground leading-tight">
          You just don&apos;t have any control over it.
        </h2>
      </motion.div>

      <div className="flex-1 flex flex-col justify-center gap-8 md:gap-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.value}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
            >
              <p className="text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground">
                {stat.value}
              </p>
              <p className="text-sm md:text-base text-muted-foreground mt-2">
                {stat.label}
              </p>
              <p className="text-xs text-muted-foreground/40 mt-1">
                {stat.source}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-base md:text-lg text-muted-foreground max-w-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          Generic AI tools are generating infrastructure code right now, without your context, your policies, or your guardrails.
        </motion.p>
      </div>
    </div>
  );
}
