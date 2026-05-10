"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ProgramCard } from "@/components/ui/program-card";
import { ArrowRight, HeartPulse, Globe2, Users, ArrowUpRight, Zap } from "lucide-react";

const Marquee = ({ text }) => (
  <div className="relative flex overflow-x-hidden bg-primary text-primary-foreground py-3 border-y-4 border-black/20">
    <div className="animate-marquee whitespace-nowrap flex items-center">
      {[...Array(6)].map((_, i) => (
        <span key={i} className="text-4xl font-black uppercase tracking-widest mx-4 flex items-center gap-4">
          {text} <Zap className="h-8 w-8" />
        </span>
      ))}
    </div>
    <div className="absolute top-0 animate-marquee whitespace-nowrap flex items-center" style={{ animationDelay: '-10s' }}>
      {[...Array(6)].map((_, i) => (
        <span key={i} className="text-4xl font-black uppercase tracking-widest mx-4 flex items-center gap-4">
          {text} <Zap className="h-8 w-8" />
        </span>
      ))}
    </div>
  </div>
);

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const stats = [
    { label: "LIVES IMPACTED", value: "2.5M+", icon: Users },
    { label: "FUNDS RAISED", value: "$15M", icon: HeartPulse },
    { label: "COUNTRIES REACHED", value: "42", icon: Globe2 },
  ];

  const featuredPrograms = [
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
    }
  ];

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const staggerItem = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 120, damping: 14 } }
  };

  return (
    <div className="flex flex-col w-full overflow-hidden bg-background text-foreground selection:bg-primary selection:text-primary-foreground" ref={containerRef}>
      {/* Hero Section */}
      <section className="relative min-h-[100svh] flex flex-col justify-end pb-20 pt-32 overflow-hidden">
        {/* Animated Background Gradients & Noise */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.div 
            style={{ y, opacity }}
            className="absolute inset-0 bg-[url('/images/hero_background_1778419331398.png')] bg-cover bg-center grayscale opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          
          {/* Neon Gradients */}
          <motion.div 
            animate={{ 
              rotate: [0, 90, 180, 270, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-accent/20 rounded-full blur-[100px] pointer-events-none"
          />
          <motion.div 
            animate={{ 
              rotate: [360, 270, 180, 90, 0],
              scale: [1, 1.5, 1],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-0 left-0 w-[60vw] h-[60vw] bg-primary/10 rounded-full blur-[120px] pointer-events-none"
          />
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="container relative z-10 mx-auto px-4 md:px-6 flex flex-col items-start"
        >
          <motion.div variants={staggerItem} className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-secondary/80 border border-white/10 backdrop-blur-md mb-8">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-white/80">Disrupting Charity</span>
          </motion.div>
          
          <motion.h1 
            variants={staggerItem}
            className="text-[12vw] leading-[0.85] font-black uppercase tracking-tighter text-white drop-shadow-2xl mb-8"
          >
            Don't Just <br/>
            <span className="text-primary italic pr-4">Observe.</span>
          </motion.h1>
          
          <motion.div 
            variants={staggerItem}
            className="flex flex-col sm:flex-row gap-4 w-full md:w-auto"
          >
            <Link href="/donate" className="w-full sm:w-auto group">
              <Button size="lg" className="w-full rounded-2xl text-xl font-bold uppercase tracking-wider px-12 h-20 bg-primary text-primary-foreground hover:bg-primary/90 border-b-4 border-r-4 border-black transition-all hover:translate-y-1 hover:border-b-0 hover:border-r-0">
                Donate Now <ArrowUpRight className="ml-2 h-8 w-8 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Button>
            </Link>
            <Link href="/programs" className="w-full sm:w-auto group">
              <Button variant="outline" size="lg" className="w-full rounded-2xl text-xl font-bold uppercase tracking-wider px-12 h-20 bg-secondary/50 border-2 border-white/10 text-white hover:bg-secondary backdrop-blur-md transition-all">
                Our Impact
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Marquee */}
      <Marquee text="ACT NOW • CHANGE LIVES • 100% TRANSPARENCY •" />

      {/* Bento Box Stats Section */}
      <section className="py-24 relative overflow-hidden bg-background">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div 
                  key={index}
                  variants={staggerItem}
                  whileHover={{ scale: 0.98 }}
                  className={`flex flex-col justify-between p-8 md:p-12 rounded-[2rem] border border-white/5 backdrop-blur-xl transition-all duration-300 relative group overflow-hidden ${index === 0 ? 'bg-primary text-primary-foreground md:col-span-2 lg:col-span-1' : 'bg-secondary'}`}
                >
                  <div className="flex items-start justify-between mb-16">
                    <Icon className={`h-12 w-12 ${index === 0 ? 'text-primary-foreground' : 'text-primary'}`} />
                    <ArrowUpRight className={`h-8 w-8 opacity-50 ${index === 0 ? 'text-primary-foreground' : 'text-white'}`} />
                  </div>
                  <div>
                    <h3 className="text-6xl md:text-7xl font-black mb-2 tracking-tighter">{stat.value}</h3>
                    <p className={`text-lg font-bold tracking-widest ${index === 0 ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>{stat.label}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Featured Programs Section */}
      <section className="py-32 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-3xl">
              <motion.h2 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-6"
              >
                URGENT <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">MISSIONS.</span>
              </motion.h2>
            </div>
            <Link href="/programs">
              <Button variant="ghost" className="group text-xl font-bold uppercase tracking-wider hover:bg-primary hover:text-primary-foreground rounded-full px-8 py-8 transition-colors">
                View all <ArrowRight className="ml-2 h-6 w-6 transition-transform group-hover:translate-x-2" />
              </Button>
            </Link>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {featuredPrograms.map((program, index) => (
              <ProgramCard key={index} {...program} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Massive Brutalist Testimonial Section */}
      <section className="py-40 relative overflow-hidden bg-accent text-accent-foreground">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-overlay" />
        
        <div className="container mx-auto px-4 md:px-6 text-center max-w-6xl relative z-10">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", bounce: 0.6 }}
            className="inline-block mb-12"
          >
            <div className="w-32 h-32 bg-primary rounded-full flex items-center justify-center text-primary-foreground transform -rotate-12">
              <span className="text-6xl font-black">"</span>
            </div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-8xl font-black uppercase tracking-tighter mb-16 leading-[0.9]"
          >
            BECAUSE OF THE NEW WELL, MY CHILDREN NO LONGER WALK MILES FOR WATER. <br className="hidden lg:block"/>
            <span className="text-primary italic">THEY CAN GO TO SCHOOL.</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-2xl font-bold tracking-widest uppercase border-t-4 border-primary pt-8 inline-block">
              AMINA — KENYA
            </p>
          </motion.div>
        </div>
      </section>
      
      {/* Footer Marquee */}
      <Marquee text="MAKE AN IMPACT • DONATE NOW • MAKE AN IMPACT •" />
    </div>
  );
}
