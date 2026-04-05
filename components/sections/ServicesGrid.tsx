"use client";

import { motion } from "framer-motion";
import { clinicConfig } from "@/clinic.config";

export default function ServicesGrid() {
  const featured = clinicConfig.services.filter((s) => s.featured);

  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-light text-stone-900 mb-3">Our Services</h2>
          <p className="text-stone-500 max-w-md mx-auto">
            Expertly crafted treatments to help you look and feel your best.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((service, i) => (
            <motion.div
              key={service.id}
              className="p-8 rounded-2xl border border-stone-100 hover:border-amber-200 hover:shadow-md transition-all"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <span className="text-3xl mb-4 block">{service.icon}</span>
              <h3 className="text-lg font-medium text-stone-900 mb-2">{service.name}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
