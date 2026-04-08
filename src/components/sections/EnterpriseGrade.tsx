"use client";

import { motion } from "framer-motion";

export function EnterpriseGrade() {
  return (
    <div className="relative flex flex-col h-full w-full px-4 md:px-12 lg:px-20 py-8 md:py-16 overflow-hidden">
      {/* Subtle grid */}
      <div className="absolute inset-0 pointer-events-none">
        <svg viewBox="0 0 1200 800" className="w-full h-full opacity-[0.03]" fill="none" preserveAspectRatio="xMidYMid slice">
          {[...Array(13)].map((_, i) => (
            <line key={`v-${i}`} x1={i * 100} y1="0" x2={i * 100} y2="800" stroke="currentColor" strokeWidth="1" className="text-foreground" />
          ))}
          {[...Array(9)].map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 100} x2="1200" y2={i * 100} stroke="currentColor" strokeWidth="1" className="text-foreground" />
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
            Enterprise Grade
          </p>
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-foreground leading-tight">
            Security by design. Not bolted on.
          </h2>
        </motion.div>

        <div className="flex-1 flex flex-col justify-center gap-10 md:gap-14">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div>
              <h3 className="text-foreground font-semibold text-lg md:text-xl">You control the agent</h3>
              <p className="text-sm text-muted-foreground mt-2">Granular RBAC. Custom roles. Scoped permissions. Human-in-the-loop approvals.</p>
            </div>
            <div>
              <h3 className="text-foreground font-semibold text-lg md:text-xl">You own the data</h3>
              <p className="text-sm text-muted-foreground mt-2">Encrypted everywhere. No static credentials. Secret redaction. Never used for training.</p>
            </div>
            <div>
              <h3 className="text-foreground font-semibold text-lg md:text-xl">You can prove it</h3>
              <p className="text-sm text-muted-foreground mt-2">Tamper-evident audit logs. Full session history. IaC-only changes with approval gates.</p>
            </div>
          </motion.div>

          <motion.div
            className="flex flex-wrap gap-3 pt-5 border-t border-border/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            {["Multi-tenant SaaS", "Dedicated single-tenant", "Self-hosted in your cloud", "Bring your own models"].map((option) => (
              <span key={option} className="px-3 py-1.5 rounded-md bg-secondary text-secondary-foreground text-xs md:text-sm font-medium">
                {option}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
