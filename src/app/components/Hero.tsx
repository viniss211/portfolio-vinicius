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
            <span className="block text-6xl font-semibold sm:text-7xl">
              <span className="bg-gradient-to-r from-emerald-400 via-white/95 to-sky-400 bg-clip-text text-transparent">
                {profile.name.split(" ")[0].toUpperCase()}
              </span>
            </span>
            <span className="text-outline block text-4xl sm:text-5xl">SOFTWARE DEVELOPER</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300">
            {profile.headline}
          </p>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-neutral-200">
            <a
              href="#projects"
              className="relative hover:text-white
      after:content-[''] after:absolute after:left-0 after:-bottom-1.5 after:h-[2px] after:w-full after:rounded-full
      after:bg-gradient-to-r after:from-emerald-400 after:to-sky-400
      after:opacity-70 after:scale-x-50 after:origin-left after:transition after:duration-200
      hover:after:opacity-100 hover:after:scale-x-100"
            >
              → see my projects
            </a>

            <a
              href="#about"
              className="relative hover:text-white
      after:content-[''] after:absolute after:left-0 after:-bottom-1.5 after:h-[2px] after:w-full after:rounded-full
      after:bg-gradient-to-r after:from-emerald-400 after:to-sky-400
      after:opacity-70 after:scale-x-50 after:origin-left after:transition after:duration-200
      hover:after:opacity-100 hover:after:scale-x-100"
            >
              → more about me
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
