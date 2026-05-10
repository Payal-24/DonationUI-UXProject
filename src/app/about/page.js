"use client";

import { motion } from "framer-motion";
import { CheckCircle2, TrendingUp, Users, Target } from "lucide-react";

export default function AboutPage() {
  const milestones = [
    { year: "2015", title: "Foundation", description: "Impact was founded with a mission to bring clean water to 10 remote villages." },
    { year: "2018", title: "Global Reach", description: "Expanded our operations to 15 countries, focusing on education and healthcare." },
    { year: "2022", title: "1 Million Lives", description: "Reached a major milestone of impacting 1 million lives globally." },
    { year: "2026", title: "Sustainable Future", description: "Launched our new environmental initiative aiming for zero carbon footprint in our projects." },
  ];

  const values = [
    { title: "Transparency", description: "We believe in radical transparency. Our financials and project updates are always public.", icon: Target },
    { title: "Sustainability", description: "We build solutions designed to last, empowering local communities to take ownership.", icon: TrendingUp },
    { title: "Empathy", description: "Our work is driven by a deep understanding and respect for the people we serve.", icon: Users },
  ];

  return (
    <div className="flex flex-col w-full min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Mission Section */}
        <div className="max-w-4xl mx-auto text-center mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold tracking-tight mb-8"
          >
            Our Mission is <span className="text-primary">Impact.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-muted-foreground leading-relaxed"
          >
            We envision a world where every community, regardless of location, has access to the basic human rights of education, clean water, and healthcare. We don't just provide aid; we provide the foundation for sustainable growth.
          </motion.p>
        </div>

        {/* Values Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center text-center p-8 bg-secondary/50 rounded-3xl"
              >
                <div className="h-16 w-16 bg-primary/10 text-primary flex items-center justify-center rounded-full mb-6">
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Transparency Section */}
        <div className="bg-primary text-primary-foreground rounded-3xl p-8 md:p-16 mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Where Your Money Goes</h2>
              <p className="text-lg opacity-90 mb-8">
                We are proud of our efficiency. We rely on a separate group of private donors to cover our operating costs, so 100% of public donations go directly to the field.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="text-accent" />
                  <span className="font-medium text-lg">100% of public donations fund projects</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="text-accent" />
                  <span className="font-medium text-lg">Private donors cover all overhead</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="text-accent" />
                  <span className="font-medium text-lg">Open-book financial reports available</span>
                </li>
              </ul>
            </div>
            
            {/* Visual Chart Placeholder */}
            <div className="relative aspect-square max-w-sm mx-auto w-full">
              {/* CSS Pie Chart simulation */}
              <div className="absolute inset-0 rounded-full border-[20px] border-accent" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-5xl font-bold mb-2">100%</span>
                <span className="text-sm uppercase tracking-widest font-medium opacity-90">To The Field</span>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Section */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Our Journey</h2>
          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
            {milestones.map((milestone, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active`}
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10" />
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-background p-6 rounded-2xl border shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-xl text-primary">{milestone.title}</h3>
                    <span className="font-semibold text-muted-foreground text-sm">{milestone.year}</span>
                  </div>
                  <p className="text-muted-foreground">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
