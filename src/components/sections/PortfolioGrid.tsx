"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Award, Briefcase, Heart } from "lucide-react";
import PortfolioCard from "@/components/ui/PortfolioCard";
import CategoryFilter from "@/components/ui/CategoryFilter";
import ProjectModal from "@/components/ui/ProjectModal";
import { allProjects, type Project, type Category } from "@/data/portfolio";

const categories = [
  { key: "all" as Category, label: "All Projects", count: allProjects.length },
  { key: "web" as Category, label: "Web Design", count: allProjects.filter(p => p.category === "web").length },
  { key: "ecom" as Category, label: "E-Commerce", count: allProjects.filter(p => p.category === "ecom").length },
  { key: "logo" as Category, label: "Logo Design", count: allProjects.filter(p => p.category === "logo").length },
  { key: "app" as Category, label: "Mobile Apps", count: allProjects.filter(p => p.category === "app").length },
  { key: "branding" as Category, label: "Branding", count: allProjects.filter(p => p.category === "branding").length },
  { key: "custom" as Category, label: "Custom Development", count: allProjects.filter(p => p.category === "custom").length },
];

const stats = [
  { label: "Projects Completed", value: "150+", icon: Briefcase },
  { label: "Happy Clients", value: "80+", icon: Heart },
  { label: "Countries Served", value: "25+", icon: Globe },
  { label: "Awards Won", value: "12", icon: Award },
];

interface PortfolioGridProps {
  showStats?: boolean;
  showTitle?: boolean;
  maxProjects?: number;
  columns?: 2 | 3;
}

export default function PortfolioGrid({
  showStats = true,
  showTitle = true,
  maxProjects,
  columns = 3,
}: PortfolioGridProps) {
  // Using type inference - no angle brackets needed!
  const [activeCategory, setActiveCategory] = useState("all" as Category);
  const [selectedProject, setSelectedProject] = useState(null as Project | null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const filteredProjects =
    activeCategory === "all"
      ? allProjects
      : allProjects.filter((p) => p.category === activeCategory);

  const displayProjects = maxProjects
    ? filteredProjects.slice(0, maxProjects)
    : filteredProjects;

  const handleSelectProject = (project: Project) => {
    const idx = filteredProjects.findIndex((p) => p.id === project.id);
    setSelectedIndex(idx);
    setSelectedProject(project);
  };

  const handleNext = () => {
    if (selectedIndex < filteredProjects.length - 1) {
      const next = selectedIndex + 1;
      setSelectedIndex(next);
      setSelectedProject(filteredProjects[next]);
    }
  };

  const handlePrev = () => {
    if (selectedIndex > 0) {
      const prev = selectedIndex - 1;
      setSelectedIndex(prev);
      setSelectedProject(filteredProjects[prev]);
    }
  };

  const gridCols = columns === 2
    ? "md:grid-cols-2"
    : "md:grid-cols-2 lg:grid-cols-3";

  return (
    <section id="portfolio-grid" className="relative py-20">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {showTitle && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Featured <span className="text-[#5d67f2]">Work</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Browse through our diverse portfolio of projects. Filter by category to find exactly what you&apos;re looking for.
            </p>
          </motion.div>
        )}

        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={(cat: Category) => {
            setActiveCategory(cat);
            setSelectedProject(null);
          }}
        />

        <motion.div
          layout
          className={`grid grid-cols-1 ${gridCols} gap-6`}
        >
          <AnimatePresence mode="popLayout">
            {displayProjects.map((project, index) => (
              <PortfolioCard
                key={project.id}
                project={project}
                index={index}
                onSelect={handleSelectProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {displayProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-gray-500 text-lg">No projects found in this category.</p>
          </motion.div>
        )}

        {showStats && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="text-center p-6 bg-white/[0.02] border border-white/[0.06] rounded-2xl hover:border-[#5d67f2]/20 transition-all duration-500 group"
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  <stat.icon
                    size={24}
                    className="text-[#5d67f2] mx-auto mb-3 group-hover:scale-110 transition-transform duration-300"
                  />
                </motion.div>
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        onNext={handleNext}
        onPrev={handlePrev}
        hasNext={selectedIndex < filteredProjects.length - 1}
        hasPrev={selectedIndex > 0}
      />
    </section>
  );
}