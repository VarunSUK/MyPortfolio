import React from 'react';
import { motion } from 'framer-motion';
import { sectionVariants } from '../utils/animations';

const MotionSection = motion.section;

const Section = ({ id, title, children }) => (
  <MotionSection
    id={id}
    aria-labelledby={`${id}-title`}
    className="py-16 md:py-20"
    variants={sectionVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.1 }}
  >
    <h2 id={`${id}-title`} className="mb-10 text-center font-display text-3xl font-bold text-neon-blue">
      {title}
    </h2>
    {children}
  </MotionSection>
);

export default Section;
