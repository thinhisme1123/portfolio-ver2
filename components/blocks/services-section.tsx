"use client";

import { TrendingUp, Palette, MonitorSmartphone, type LucideIcon } from "lucide-react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { MouseEvent } from "react";

const services = [
  {
    title: "Strategic Consulting",
    description: "Aligning your business goals with actionable strategies to drive sustainable growth and market leadership.",
    icon: TrendingUp,
  },
  {
    title: "Creative Direction",
    description: "Crafting compelling visual narratives and brand identities that resonate with your target audience.",
    icon: Palette,
  },
  {
    title: "Digital Solutions",
    description: "Developing robust, scalable digital products and platforms that solve complex business problems.",
    icon: MonitorSmartphone,
  },
];

function ServiceCard({ service }: { service: { title: string; description: string; icon: LucideIcon } }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const Icon = service.icon;

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      className="group relative p-8 rounded-[2rem] border border-white/20 bg-white/10 backdrop-blur-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)] shadow-2xl overflow-hidden"
    >
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              rgba(255,255,255,0.15),
              transparent 80%
            )
          `,
        }}
      />
      {/* Content */}
      <div className="relative z-10">
        <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white shadow-sm ring-1 ring-white/20 group-hover:bg-white/20 transition-colors">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-3">
          {service.title}
        </h3>
        <p className="text-white/80 leading-relaxed font-light">
          {service.description}
        </p>
      </div>
    </motion.div>
  );
}

export function ServicesSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10">
      <div className="mb-16 text-center sm:text-left">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">
          Core Offerings
        </h2>
        <p className="text-lg text-white/70 max-w-2xl">
          Comprehensive services designed to elevate your brand and drive meaningful results.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <ServiceCard key={index} service={service} />
        ))}
      </div>
    </section>
  );
}
