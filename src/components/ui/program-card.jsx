import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function ProgramCard({ id, title, description, image, raised, goal, category }) {
  const progress = Math.min((raised / goal) * 100, 100);

  return (
    <motion.div
      whileHover={{ y: -8, rotate: -1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group flex flex-col bg-secondary rounded-[2rem] border-2 border-white/10 hover:border-primary shadow-2xl overflow-hidden relative transition-all duration-300"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-black m-3 rounded-t-[1.5rem] rounded-b-xl border border-white/10">
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-primary text-primary-foreground text-xs font-black tracking-widest uppercase px-4 py-2 rounded-full border border-black shadow-lg">
            {category}
          </span>
        </div>
        {/* Image */}
        {image ? (
          <img 
            src={image} 
            alt={title} 
            className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full bg-neutral-900 flex items-center justify-center">
            <span className="text-neutral-600 font-bold uppercase tracking-widest">No Image</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-50 group-hover:opacity-0 transition-opacity duration-300" />
      </div>

      <div className="p-6 md:p-8 flex flex-col flex-1 relative z-10">
        <h3 className="text-3xl font-black mb-3 line-clamp-2 uppercase tracking-tighter group-hover:text-primary transition-colors duration-300">{title}</h3>
        <p className="text-muted-foreground font-medium text-base mb-8 flex-1 line-clamp-3">
          {description}
        </p>

        <div className="mt-auto space-y-6">
          <div>
            <div className="flex justify-between text-sm mb-3 font-bold uppercase tracking-widest">
              <span className="text-primary">${raised.toLocaleString()} <span className="text-muted-foreground text-xs">RAISED</span></span>
              <span className="text-muted-foreground">${goal.toLocaleString()}</span>
            </div>
            <div className="w-full bg-black border border-white/10 h-3 rounded-full overflow-hidden">
              <motion.div 
                className="bg-primary h-full rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: `${progress}%` }}
                transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
                viewport={{ once: true }}
              />
            </div>
          </div>

          <Link 
            href={`/programs/${id}`}
            className="inline-flex items-center justify-center w-full py-4 rounded-xl font-bold uppercase tracking-widest text-primary bg-primary/10 border border-primary/20 hover:bg-primary hover:text-primary-foreground transition-colors group-hover:shadow-[0_0_20px_rgba(204,255,0,0.3)]"
          >
            Read Story <ArrowUpRight className="ml-2 h-6 w-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
