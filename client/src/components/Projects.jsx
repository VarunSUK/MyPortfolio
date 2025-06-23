import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/projects')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch projects');
        return res.json();
      })
      .then(data => {
        setProjects(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <section id="projects" className="py-20 bg-gray-800 text-white"><div className="text-center">Loading projects...</div></section>;
  }
  if (error) {
    return <section id="projects" className="py-20 bg-gray-800 text-white"><div className="text-center text-red-400">{error}</div></section>;
  }

  return (
    <section id="projects" className="py-20 bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <MotionDiv 
              key={project.id || index} 
              className="bg-gray-900 rounded-lg overflow-hidden"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <img 
                src={project.image && project.image.startsWith('/images/') ? project.image : (project.image || 'https://via.placeholder.com/300')} 
                alt={project.title} 
                className="w-full h-48 object-cover" 
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack && project.techStack.map(t => <span key={t} className="bg-blue-500 text-white px-2 py-1 text-xs rounded">{t}</span>)}
                </div>
                <div className="flex justify-between">
                  <a href={project.githubUrl} className="text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">GitHub</a>
                  <a href={project.liveUrl} className="text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">Demo</a>
                </div>
              </div>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects; 