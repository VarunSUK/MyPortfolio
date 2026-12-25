import React from 'react';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;
const MotionA = motion.a;

const Hero = () => {
  return (
    <section id="hero" className="h-screen flex items-center justify-center text-white text-center relative overflow-hidden">
      <MotionDiv 
        className="z-10"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4">Varun Sukhavasi</h1>
        <p className="text-xl md:text-2xl mb-8">Aspiring Data Scientist</p>
        <div className="flex flex-wrap justify-center gap-4">
          <MotionA 
            href="#projects" 
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full"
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