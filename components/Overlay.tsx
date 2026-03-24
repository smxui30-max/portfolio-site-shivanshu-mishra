"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Here we use the actual viewport scroll since this overlay is part of the flow over 500vh.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.25], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.25], [0, -100]);

  const opacity2 = useTransform(scrollYProgress, [0.25, 0.35, 0.5], [0, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.25, 0.5], [100, -100]);

  const opacity3 = useTransform(scrollYProgress, [0.55, 0.65, 0.8], [0, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.55, 0.8], [100, -100]);

  return (
    <div ref={containerRef} className="absolute top-0 left-0 w-full h-[500vh] pointer-events-none z-10 text-white overflow-hidden">
      
      {/* Section 1 (0% scroll) - Center */}
      <motion.div 
        style={{ opacity: opacity1, y: y1 }}
        className="fixed top-0 left-0 w-full h-screen flex flex-col items-center justify-center p-8 text-center"
      >
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 drop-shadow-lg">
          My Name.
        </h1>
        <p className="text-2xl md:text-3xl text-gray-300 font-light tracking-wide drop-shadow-md">
          Creative Developer.
        </p>
      </motion.div>

      {/* Section 2 (30% scroll) - Left */}
      <motion.div 
        style={{ opacity: opacity2, y: y2 }}
        className="fixed top-0 left-0 h-screen w-full flex flex-col items-start justify-center p-8 md:p-32"
      >
        <h2 className="text-5xl md:text-7xl font-bold max-w-3xl leading-tight drop-shadow-lg">
          I build digital experiences.
        </h2>
        <p className="mt-8 text-xl text-gray-300 max-w-lg font-light leading-relaxed drop-shadow">
          Specializing in high-performance web applications with seamless animations and immersive scrollytelling.
        </p>
      </motion.div>

      {/* Section 3 (60% scroll) - Right */}
      <motion.div 
        style={{ opacity: opacity3, y: y3 }}
        className="fixed top-0 left-0 h-screen w-full flex flex-col items-end justify-center p-8 md:p-32 text-right"
      >
        <h2 className="text-5xl md:text-7xl font-bold max-w-3xl leading-tight text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500 drop-shadow-lg">
          Bridging design and engineering.
        </h2>
        <p className="mt-8 text-xl text-gray-400 max-w-xl font-light leading-relaxed text-right drop-shadow">
          Transforming static interfaces into living, breathing ecosystems through precise code and creative vision.
        </p>
      </motion.div>

    </div>
  );
}
