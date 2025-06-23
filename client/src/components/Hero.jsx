import React from 'react';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;
const MotionA = motion.a;

const Hero = () => {
  return (
    <section id="hero" className="h-screen flex items-center justify-center text-white text-center relative overflow-hidden">
      {/* Placeholder for React Three Fiber background */}
      <div className="absolute top-0 left-0 w-full h-full bg-gray-900 z-0">
        <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-600">
          [Neural Network Background]
        </p>
      </div>
      
      <MotionDiv 
        className="z-10"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-4">Your Name</h1>
        <p className="text-xl md:text-2xl mb-8">Fullstack Developer | AI Enthusiast</p>
        <div className="space-x-4">
          <MotionA 
            href="#projects" 
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-full"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            View Projects
          </MotionA>
          <MotionA 
            href="#contact" 
            className="bg-transparent border-2 border-white text-white font-bold py-3 px-6 rounded-full hover:bg-white hover:text-gray-900"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            Get in Touch
          </MotionA>
        </div>
      </MotionDiv>
    </section>
  );
};

export default Hero; 