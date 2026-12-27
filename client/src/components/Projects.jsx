import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import Section from './Section';
import { projects } from '../data/projects';
import { cardVariants, staggerContainerVariants } from '../utils/animations';

const MotionUl = motion.ul;
const MotionLi = motion.li;

const Projects = () => (
  <Section id="projects" title="Projects">
    <MotionUl
      className="grid gap-8 md:grid-cols-2"
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
    >
      {projects.map((project) => (
        <MotionLi key={project.title} variants={cardVariants} className="panel flex flex-col overflow-hidden">
          <img
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            loading="lazy"
            className="h-52 w-full bg-white object-cover object-top"
          />
          <div className="flex flex-1 flex-col p-6">
            <h3 className="mb-2 font-display text-lg font-bold text-white">{project.title}</h3>
            <p className="mb-4 text-slate-300">{project.description}</p>
            <ul className="mb-6 flex flex-wrap gap-2" aria-label="Built with">
              {project.techStack.map((tech) => (
                <li key={tech} className="rounded-full bg-neon-blue/15 px-3 py-1 text-xs font-medium text-neon-blue">
                  {tech}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-6 font-medium">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} code on GitHub`}
                className="inline-flex items-center gap-2 text-neon-teal hover:underline"
              >
                <Github size={18} aria-hidden="true" /> Code
              </a>
              {project.live && (
                <a
                  href={project.live.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-neon-magenta hover:underline"
                >
                  <ExternalLink size={18} aria-hidden="true" /> {project.live.label}
                </a>
              )}
            </div>
          </div>
        </MotionLi>
      ))}
    </MotionUl>
  </Section>
);

export default Projects;
