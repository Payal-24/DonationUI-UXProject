"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Share2, MapPin, Calendar, Heart } from "lucide-react";
import { notFound } from "next/navigation";

// Mock data to simulate database fetch
const allPrograms = [
  {
    id: "education-for-all",
    title: "Education for All",
    description: "Providing quality education and school supplies to children in underserved rural communities to help build a brighter future.",
    content: "Millions of children worldwide lack access to basic education. This program aims to build schools, train teachers, and provide essential learning materials to remote villages. By empowering the next generation with knowledge, we can break the cycle of poverty. Your donation goes directly towards constructing safe learning environments and purchasing textbooks.",
    image: "/images/program_education_1778419346464.png",
    raised: 45000,
    goal: 50000,
    category: "Education",
    location: "Sub-Saharan Africa",
    startDate: "Jan 2026",
    supporters: 1240
  },
  {
    id: "clean-water-initiative",
    title: "Clean Water Initiative",
    description: "Building sustainable wells and water purification systems to bring safe, clean drinking water to remote villages.",
    content: "Access to clean water is a fundamental human right. However, many communities still rely on contaminated water sources, leading to severe health issues. Our initiative focuses on installing solar-powered water purification systems and drilling deep wells. Clean water not only improves health but also frees up time for women and children who previously walked miles every day to fetch water.",
    image: "/images/program_water_1778419361931.png",
    raised: 82000,
    goal: 100000,
    category: "Environment",
    location: "Southeast Asia",
    startDate: "Mar 2026",
    supporters: 3102
  },
  {
    id: "global-health-fund",
    title: "Global Health Fund",
    description: "Deploying volunteer medical workers and essential medicine to communities lacking basic healthcare access.",
    content: "Our global health teams travel to the most isolated regions to provide life-saving medical care, vaccines, and maternal health support. We partner with local clinics to ensure sustainable healthcare infrastructure is left behind. Your contribution helps us purchase vital medical supplies and fund mobile clinics that can reach those who cannot travel to hospitals.",
    image: "/images/program_health_1778419376955.png",
    raised: 12500,
    goal: 25000,
    category: "Health",
    location: "South America",
    startDate: "Feb 2026",
    supporters: 856
  }
];

export default function ProgramDetailPage({ params }) {
  const { id } = use(params);
  const program = allPrograms.find(p => p.id === id);

  if (!program) {
    notFound();
  }

  const progress = Math.min((program.raised / program.goal) * 100, 100);

  return (
    <div className="flex flex-col w-full pb-20">
      {/* Hero Image */}
      <div className="relative w-full h-[50vh] md:h-[60vh] bg-muted">
        {program.image ? (
          <img 
            src={program.image} 
            alt={program.title} 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-slate-200">
            <span className="text-slate-400">No Image</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
      </div>

      <div className="container mx-auto px-4 md:px-6 -mt-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2 bg-background rounded-2xl p-6 md:p-10 shadow-xl border">
            <Link 
              href="/programs" 
              className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-6 transition-colors"
            >
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Programs
            </Link>

            <div className="flex items-center gap-3 mb-4">
              <span className="bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full">
                {program.category}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">{program.title}</h1>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              {program.description}
            </p>

            <div className="flex flex-wrap gap-6 mb-10 py-6 border-y border-border">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary" />
                <span>{program.location}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-5 w-5 text-primary" />
                <span>Started {program.startDate}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Heart className="h-5 w-5 text-primary" />
                <span>{program.supporters} Supporters</span>
              </div>
            </div>

            <div className="prose prose-lg max-w-none prose-p:text-muted-foreground prose-p:leading-relaxed">
              <p>{program.content}</p>
              {/* Add more paragraphs to simulate long-form content */}
              <p>Every dollar donated goes towards maximizing the impact of this initiative. We ensure transparency in our operations, and regular updates are provided to all our donors regarding the progress of the projects they support. Together, we can create a world where every individual has the opportunity to thrive, regardless of their geographical location or economic background.</p>
            </div>
          </div>

          {/* Sidebar / Donation Widget */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-background rounded-2xl p-6 md:p-8 shadow-xl border">
              <h3 className="text-2xl font-bold mb-6">Fund the Mission</h3>
              
              <div className="mb-8">
                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-3xl font-bold text-primary">${program.raised.toLocaleString()}</span>
                  <span className="text-muted-foreground font-medium">of ${program.goal.toLocaleString()}</span>
                </div>
                <div className="w-full bg-secondary h-3 rounded-full overflow-hidden mb-2">
                  <motion.div 
                    className="bg-primary h-full rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1, delay: 0.2 }}
                  />
                </div>
                <p className="text-sm text-muted-foreground text-right">{progress.toFixed(0)}% Funded</p>
              </div>

              <div className="space-y-4">
                <Link href={`/donate?program=${program.id}`} className="block">
                  <Button size="lg" className="w-full h-14 text-lg rounded-xl">Donate Now</Button>
                </Link>
                <Button variant="outline" size="lg" className="w-full h-14 text-lg rounded-xl">
                  <Share2 className="mr-2 h-5 w-5" /> Share Program
                </Button>
              </div>

              <p className="text-xs text-center text-muted-foreground mt-6">
                All donations are secure and tax-deductible. 100% of your donation goes directly to the field.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
