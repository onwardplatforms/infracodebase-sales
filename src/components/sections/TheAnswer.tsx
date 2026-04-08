"use client";

import { motion } from "framer-motion";

const shifts = [
  { from: "Ungoverned AI", to: "An agent governed by your rules" },
  { from: "Scattered context", to: "Your entire organization's knowledge in one place" },
  { from: "Fragmented tools on local machines", to: "Every tool, every team, one platform" },
  { from: "Terminal-only access", to: "Accessible to every engineer in your org" },
];

export function TheAnswer() {
  return (
    <div className="flex flex-col h-full w-full px-4 md:px-12 lg:px-20 py-8 md:py-16">
      <motion.div
        className="flex-shrink-0 mb-6 md:mb-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-muted-foreground uppercase text-xs tracking-wider mb-2">
          The Answer
        </p>
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-foreground leading-tight">
          The agent control plane for your cloud.
        </h2>
        <p className="mt-3 text-base md:text-lg text-muted-foreground">
          Designed for large, operationally complex, and heavily regulated organizations.
        </p>
      </motion.div>

      <div className="flex-1 flex flex-col justify-center">
        <div className="max-w-3xl mx-auto w-full space-y-5">
          {shifts.map((shift, index) => (
            <motion.div
              key={shift.from}
              className="flex flex-col md:flex-row md:items-center gap-1 md:gap-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.2 + index * 0.12 }}
            >
              <span className="text-muted-foreground text-base md:text-lg line-through decoration-muted-foreground/30">
                {shift.from}
              </span>
              <span className="hidden md:inline text-muted-foreground/30">&rarr;</span>
              <span className="text-foreground font-semibold text-base md:text-lg">
                {shift.to}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto w-full mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          Without it, AI is fast but unusable. With it, intent becomes shippable infrastructure.
        </motion.p>
      </div>
    </div>
  );
}
