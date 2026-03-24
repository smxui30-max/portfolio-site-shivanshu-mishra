"use client";

import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    { title: "Project Alpha", desc: "Interactive WebGL experience", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" },
    { title: "Project Beta", desc: "E-Commerce Reimagined", img: "https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=2832&auto=format&fit=crop" },
    { title: "Project Gamma", desc: "Immersive Scrollytelling", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop" },
    { title: "Project Delta", desc: "Creative Agency Portfolio", img: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2000&auto=format&fit=crop" },
  ];

  return (
    <section className="relative z-20 bg-[#121212] py-32 px-8 md:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold text-white mb-20 tracking-tighter"
        >
          Selected Works
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className="group relative overflow-hidden rounded-3xl bg-white/[0.03] border border-white/10 p-6 backdrop-blur-xl transition-all duration-700 hover:bg-white/[0.08] hover:border-white/20 hover:shadow-[0_0_40px_rgba(255,255,255,0.05)] cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl mb-8 relative">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>
              <h3 className="text-3xl font-semibold text-white mb-3 tracking-tight">{project.title}</h3>
              <p className="text-xl text-gray-400 font-light">{project.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
