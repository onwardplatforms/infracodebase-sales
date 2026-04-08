"use client";

import { motion } from "framer-motion";

const outcomes = [
  {
    title: "Ship faster with trust",
    description: "Production-ready infrastructure delivered at speed, grounded in your organization's actual standards and compliance requirements.",
  },
  {
    title: "Eliminate rework",
    description: "Code that follows your patterns, your naming conventions, and your policies from the start. Not a starting point that needs hours of fixing.",
  },
  {
    title: "Break down silos",
    description: "Shared context, shared tools, shared standards. No more knowledge locked in individual engineers' heads or scattered across local machines.",
  },
  {
    title: "Reduce risk at scale",
    description: "Every engineer operates with the same guardrails and organizational knowledge. Speed and quality scale together, not against each other.",
  },
];

export function HowItWorks() {
  return (
    <div className="flex flex-col h-full w-full px-4 md:px-12 lg:px-20 py-8 md:py-16">
      <motion.div
        className="flex-shrink-0 mb-6 md:mb-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-muted-foreground uppercase text-xs tracking-wider mb-2">
          What You Get
        </p>
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-foreground leading-tight">
          Immediate, tangible value.
        </h2>
      </motion.div>

      <div className="flex-1 flex items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 w-full">
          {outcomes.map((item, index) => (
            <motion.div
              key={item.title}
              className="p-5 md:p-6 rounded-lg bg-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 * index }}
            >
              <h3 className="text-lg md:text-xl font-semibold text-foreground mb-1.5">
                {item.title}
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
