import { motion } from "motion/react";

import { siteData } from "../../data/siteData";

export function LogoGrid() {
  return (
    <div className="grid grid-cols-2 border-l border-t border-border sm:grid-cols-3 lg:grid-cols-4">
      {siteData.references.map((ref, i) => (
        <motion.div
          key={ref.name}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, delay: Math.min(i, 8) * 0.04 }}
          className={`group flex h-24 items-center justify-center border-b border-r border-border p-4 sm:h-36 sm:p-6 md:h-44 md:p-10 ${ref.onDark ? "bg-background" : "bg-logo-tile"}`}
        >
          <div className="flex h-12 w-24 items-center justify-center sm:h-20 sm:w-36 md:h-24 md:w-44">
            <img
              src={ref.logo}
              alt={ref.name}
              loading="lazy"
              decoding="async"
              className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
