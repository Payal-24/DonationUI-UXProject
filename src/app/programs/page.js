"use client";

import { motion } from "framer-motion";
import { ProgramCard } from "@/components/ui/program-card";
import { useState } from "react";

export default function ProgramsPage() {
  const [filter, setFilter] = useState("All");
  
  const categories = ["All", "Education", "Environment", "Health", "Community"];

  const allPrograms = [
    {
      id: "education-for-all",
      title: "Education for All",
      description: "Providing quality education and school supplies to children in underserved rural communities to help build a brighter future.",
      image: "/images/program_education_1778419346464.png",
      raised: 45000,
      goal: 50000,
      category: "Education"
    },
    {
      id: "clean-water-initiative",
      title: "Clean Water Initiative",
      description: "Building sustainable wells and water purification systems to bring safe, clean drinking water to remote villages.",
      image: "/images/program_water_1778419361931.png",
      raised: 82000,
      goal: 100000,
      category: "Environment"
    },
    {
      id: "global-health-fund",
      title: "Global Health Fund",
      description: "Deploying volunteer medical workers and essential medicine to communities lacking basic healthcare access.",
      image: "/images/program_health_1778419376955.png",
      raised: 12500,
      goal: 25000,
      category: "Health"
    },
    {
      id: "women-empowerment",
      title: "Women's Tech Empowerment",
      description: "Training programs to equip women in developing nations with modern tech skills and career coaching.",
      image: null,
      raised: 15000,
      goal: 40000,
      category: "Community"
    },
    {
      id: "reforestation-project",
      title: "Amazon Reforestation",
      description: "Planting 100,000 trees to restore areas affected by illegal logging and support local biodiversity.",
      image: null,
      raised: 60000,
      goal: 120000,
      category: "Environment"
    },
    {
      id: "mobile-libraries",
      title: "Mobile Libraries",
      description: "Bringing books and learning resources to children in isolated mountain villages via mobile library vans.",
      image: null,
      raised: 8000,
      goal: 15000,
      category: "Education"
    }
  ];

  const filteredPrograms = filter === "All" 
    ? allPrograms 
    : allPrograms.filter(p => p.category === filter);

  return (
    <div className="flex flex-col w-full min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
          >
            Our Programs
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground"
          >
            Explore our active initiatives around the globe. Filter by category to find the cause you are most passionate about supporting.
          </motion.p>
        </div>

        {/* Filters */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat 
                  ? "bg-primary text-primary-foreground shadow-md" 
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredPrograms.map((program) => (
            <ProgramCard key={program.id} {...program} />
          ))}
        </motion.div>
        
        {filteredPrograms.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            No programs found in this category.
          </div>
        )}

      </div>
    </div>
  );
}
