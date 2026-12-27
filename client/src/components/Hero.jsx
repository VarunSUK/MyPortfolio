import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { profile } from '../data/profile';

const MotionDiv = motion.div;

// Types each word, pauses, deletes it, then moves to the next one
const useTypewriter = (words) => {
  const still = useReducedMotion();
  const [state, setState] = useState({ word: 0, length: 0, deleting: false });
  const text = words[state.word];

  useEffect(() => {
    if (still) return undefined;
    const finished = !state.deleting && state.length === text.length;
    const timer = setTimeout(
      () => {
        if (finished) setState({ ...state, deleting: true });
        else if (state.deleting && state.length === 0) {
          setState({ word: (state.word + 1) % words.length, length: 0, deleting: false });
        } else setState({ ...state, length: state.length + (state.deleting ? -1 : 1) });
      },
      finished ? 1800 : state.deleting ? 40 : 70,
    );
    return () => clearTimeout(timer);
  }, [state, still, text, words]);

  return still ? words[0] : text.slice(0, state.length);
};

const Hero = () => {
  const typed = useTypewriter(profile.roles);

  return (
    <section id="hero" className="relative flex min-h-screen items-center justify-center text-center">
      <div
        aria-hidden="true"
        className="absolute h-48 w-96 max-w-full rounded-full bg-linear-to-r from-blue-500 via-purple-600 to-pink-500 opacity-30 blur-3xl"
      />
      <MotionDiv className="relative" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <h1 className="font-display text-4xl font-bold text-white sm:text-5xl md:text-6xl">{profile.name}</h1>
        <p className="mt-5 mb-10 min-h-8 text-xl text-neon-magenta md:text-2xl">
          <span className="sr-only">{profile.roles.join(', ')}</span>
          <span aria-hidden="true">{typed}<span className="animate-pulse">_</span></span>
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="#projects" className="rounded-full bg-neon-blue px-7 py-3 font-semibold text-night transition hover:scale-105">
            View projects
          </a>
          <a
            href="#contact"
            className="rounded-full border border-neon-blue px-7 py-3 font-semibold text-neon-blue transition hover:scale-105 hover:bg-neon-blue hover:text-night"
          >
            Get in touch
          </a>
        </div>
      </MotionDiv>
    </section>
  );
};

export default Hero;
