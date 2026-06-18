"use client";

import { motion, Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const works = [
  {
    id: 1,
    title: "Lumina Architecture",
    category: "Branding & Web",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    span: "md:col-span-8",
  },
  {
    id: 2,
    title: "Nexus Dashboard",
    category: "Product Design",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    span: "md:col-span-4",
  },
  {
    id: 3,
    title: "Aura Lifestyle",
    category: "Creative Direction",
    image: "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?q=80&w=2071&auto=format&fit=crop",
    span: "md:col-span-5",
  },
  {
    id: 4,
    title: "Vanguard Tech",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
    span: "md:col-span-7",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    }
  },
};

export function WorksGallery() {
  return (
    <section id="works" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10 pb-32">
      <div className="mb-16 text-center sm:text-left">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">
          Selected Works
        </h2>
        <p className="text-lg text-white/70 max-w-2xl">
          A showcase of recent projects where creativity meets functionality.
        </p>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-12 gap-6"
      >
        {works.map((work) => (
          <motion.div
            variants={itemVariants}
            key={work.id}
            className={`group relative overflow-hidden rounded-3xl border border-white/10 min-h-[450px] ${work.span}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={work.image}
              alt={work.title}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
              loading="lazy"
            />
            {/* Liquid Glass Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 transition-all duration-500 group-hover:bg-black/40 group-hover:backdrop-blur-md group-hover:opacity-100" />
            
            {/* Content Animation */}
            <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col justify-end">
              <div className="translate-y-8 transition-transform duration-500 ease-in-out group-hover:translate-y-0">
                <p className="mb-2 text-sm font-medium text-white/80 uppercase tracking-wider opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  {work.category}
                </p>
                <h3 className="text-3xl font-bold text-white mb-2 drop-shadow-sm">
                  {work.title}
                </h3>
                <div className="flex items-center text-white/90 font-medium opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span>View Case Study</span>
                  <ArrowUpRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
