"use client";

import { motion } from "framer-motion";

export function ProductionAgent() {
  return (
    <div className="flex flex-col h-full w-full px-4 md:px-12 lg:px-20 py-8 md:py-16">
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
          Agent Harness
        </h2>
        <p className="mt-3 text-base md:text-lg text-muted-foreground max-w-3xl">
          The best production-grade cloud agent on the market, grounded in everything about your organization.
        </p>
      </motion.div>

      <div className="flex-1 flex flex-col md:flex-row items-center gap-8 md:gap-16">
        <motion.div
          className="flex-1 space-y-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div>
            <h3 className="text-lg md:text-xl font-semibold text-foreground mb-1.5">
              Your real constraints. Not demo conditions.
            </h3>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Operates under the actual security, compliance, and cloud provider constraints of your organization.
            </p>
          </div>

          <div className="border-t border-border/40 pt-6">
            <h3 className="text-lg md:text-xl font-semibold text-foreground mb-1.5">
              The last 20% is where we live.
            </h3>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Naming conventions, module compatibility, state management, policy alignment. Where every other tool stops, we finish the job.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="flex-1 space-y-4"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          <div className="p-5 md:p-6 rounded-lg bg-card">
            <h3 className="text-lg md:text-xl font-semibold text-foreground mb-1.5">
              Compliance you can measure
            </h3>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Define your rules once. Scored findings with evidence, severity, and clear pass/fail. Not just guardrails. Proof.
            </p>
          </div>

          <div className="p-5 md:p-6 rounded-lg bg-card">
            <h3 className="text-lg md:text-xl font-semibold text-foreground mb-1.5">
              Configurable autonomy
            </h3>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Human-in-the-loop workflows, scoped permissions, configurable rules. The agent cannot exceed the boundaries you set.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
