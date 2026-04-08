"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function Hero() {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-4 md:px-12 lg:px-20 py-8 md:py-16 gap-6 md:gap-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: -30 }}
        animate={{ opacity: 1, scale: 1, rotate: -30 }}
        transition={{ duration: 0.8, ease: [0.16, 0.1, 0.3, 1] }}
      >
        <Image
          src="/images/logo.svg"
          alt="Infracodebase"
          width={280}
          height={213}
          className="w-[140px] h-[107px] md:w-[200px] md:h-[152px] lg:w-[280px] lg:h-[213px]"
          priority
        />
      </motion.div>

      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <h1 className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold text-foreground leading-tight">
          Infracodebase
        </h1>
        <p className="mt-3 md:mt-4 text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto">
          The enterprise agent harness for creating production-ready cloud infrastructure at scale.
        </p>
      </motion.div>
    </div>
  );
}
