"use client";

import { motion } from "framer-motion";

export function CodeGenProblem() {
  return (
    <div className="relative flex flex-col h-full w-full px-4 md:px-12 lg:px-20 py-8 md:py-16 overflow-hidden">
      {/* Subtle background line pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          viewBox="0 0 1200 800"
          className="w-full h-full opacity-[0.04]"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          {[...Array(12)].map((_, i) => (
            <motion.line
              key={i}
              x1={100 * i}
              y1="0"
              x2={100 * i + 200}
              y2="800"
              stroke="currentColor"
              strokeWidth="1"
              className="text-foreground"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: i * 0.08, ease: "easeOut" }}
            />
          ))}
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
            The Challenge
          </p>
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-foreground leading-tight">
            AI without guardrails is a liability.
          </h2>
        </motion.div>

        <div className="flex-1 flex flex-col md:flex-row items-center gap-6 md:gap-12">
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="text-lg md:text-xl lg:text-2xl text-foreground leading-relaxed">
              Every engineer in your organization can generate infrastructure code with AI today. That means you scale your best practices and your worst at the same speed.
            </p>
            <p className="mt-4 md:mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
              The engineers with the least context about your cloud, your compliance requirements, and your customers now ship as fast as your most senior people. Without shared context and governance, more speed creates more risk.
            </p>
          </motion.div>

          <motion.div
            className="flex-1 w-full"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="p-5 md:p-7 rounded-lg bg-foreground text-background">
              <p className="text-xl md:text-2xl lg:text-3xl font-semibold leading-tight">
                Speed is solved.
              </p>
              <p className="text-xl md:text-2xl lg:text-3xl font-semibold leading-tight mt-1 opacity-50">
                Quality is not.
              </p>
              <p className="mt-4 text-base md:text-lg opacity-80">
                The enterprises that win will be the ones that give every engineer the same context, guardrails, and institutional knowledge, so speed and quality scale together.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
