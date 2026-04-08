"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function CallToAction() {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-4 md:px-12 lg:px-20 py-8 md:py-16 gap-6 md:gap-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Image
          src="/images/logo.svg"
          alt="Infracodebase"
          width={140}
          height={107}
          className="w-[80px] h-[61px] md:w-[120px] md:h-[91px] lg:w-[140px] lg:h-[107px] rotate-[-30deg]"
        />
      </motion.div>

      <motion.div
        className="text-center max-w-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-foreground leading-tight">
          Let&apos;s talk about your cloud.
        </h2>
        <p className="mt-4 text-base md:text-lg text-muted-foreground">
          The more complex your environment, the more valuable this conversation becomes.
        </p>
      </motion.div>

      <motion.div
        className="flex flex-col sm:flex-row gap-3 mt-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <a
          href="mailto:sales@infracodebase.com"
          className="px-6 py-3 rounded-lg bg-foreground text-background font-medium text-base md:text-lg hover:bg-foreground/90 transition-colors text-center"
        >
          Schedule a Demo
        </a>
        <a
          href="https://infracodebase.com"
          className="px-6 py-3 rounded-lg bg-card text-foreground font-medium text-base md:text-lg hover:bg-card/80 transition-colors text-center"
        >
          Learn More
        </a>
      </motion.div>
    </div>
  );
}
