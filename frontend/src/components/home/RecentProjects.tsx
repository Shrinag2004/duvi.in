"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { recentProjects } from "@/data/projects";

const bgColors = [
  "bg-primary/20", "bg-accent/20", "bg-primary/10", "bg-accent/10",
  "bg-primary/25", "bg-accent/15", "bg-primary/15", "bg-accent/25",
];

export function RecentProjects() {
  return (
    <section id="recent-projects" className="py-16 md:py-24 bg-surface" aria-label="Recent projects">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Our Work"
          title="Projects We're Proud Of"
          subtitle="A glimpse into the gifting experiences we've crafted for India's leading companies."
        />

        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
          {recentProjects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className={`relative rounded-2xl overflow-hidden group ${project.span} ${bgColors[i]}`}
            >
              <Image
                src={project.imagePath}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-accent text-xs font-semibold uppercase tracking-widest">{project.category}</p>
                <p className="text-white text-sm font-semibold mt-1 leading-tight">{project.title}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-primary text-primary font-semibold rounded-xl hover:bg-primary hover:text-white transition-colors text-sm"
            aria-label="Start your project"
          >
            Start Your Project
          </Link>
        </div>
      </div>
    </section>
  );
}
