import React from 'react';
import Section from './Section';
import { skills } from '../data/profile';

const Skills = () => (
  <Section id="skills" title="Skills">
    <div className="grid gap-6 md:grid-cols-3">
      {Object.entries(skills).map(([category, items]) => (
        <div key={category} className="panel p-6">
          <h3 className="mb-4 font-display text-lg font-bold text-neon-magenta">{category}</h3>
          <ul className="flex flex-wrap gap-2">
            {items.map((skill) => (
              <li key={skill} className="rounded-full bg-white/10 px-3 py-1 text-sm text-slate-200">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
);

export default Skills;
