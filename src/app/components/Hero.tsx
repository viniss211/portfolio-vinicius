"use client";

import { motion } from "framer-motion";
import { profile } from "../data/profile";

export function Hero() {
  return (
    <section id="home" className="relative">
      <div className="mx-auto w-full max-w-5xl px-6 py-20 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="glow uppercase leading-[0.92] tracking-tight">
            <span className="text-outline block text-5xl sm:text-6xl">HEY, I&apos;M</span>
            <span className="block text-6xl font-semibold text-white sm:text-7xl">
              {profile.name.split(" ")[0]}
            </span>
            <span className="text-outline block text-4xl sm:text-5xl">SOFTWARE DEVELOPER</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300">
            {profile.headline}
          </p>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-neutral-200">
            <a className="hover:text-white" href="#projects">
              → see my projects
            </a>
            <a className="hover:text-white" href="#about">
              → more about me
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
