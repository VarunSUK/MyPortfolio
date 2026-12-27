import React, { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const MotionDiv = motion.div;
const sections = ['About', 'Skills', 'Projects', 'Contact'];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const { scrollYProgress } = useScroll();

  // Highlight the section crossing the upper part of the screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-30% 0px -65% 0px' },
    );
    ['hero', ...sections.map((name) => name.toLowerCase())].forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  const links = (className) =>
    sections.map((name) => {
      const id = name.toLowerCase();
      return (
        <li key={id}>
          <a
            href={`#${id}`}
            onClick={() => setOpen(false)}
            aria-current={active === id ? 'true' : undefined}
            className={`${className} transition hover:text-white ${active === id ? 'text-white' : 'text-neon-blue'}`}
          >
            {name}
          </a>
        </li>
      );
    });

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-night/85 backdrop-blur-md">
      <MotionDiv
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="h-0.5 origin-left bg-linear-to-r from-neon-blue to-neon-magenta"
      />
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#hero" className="font-display text-lg font-bold text-white">
          VS
        </a>
        <ul className="hidden gap-8 md:flex">{links('font-medium')}</ul>
        <button
          type="button"
          className="cursor-pointer p-2 text-white md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>
      {open && <ul className="space-y-2 border-t border-white/10 px-6 py-4 md:hidden">{links('block py-2 text-lg')}</ul>}
    </header>
  );
};

export default Navbar;
