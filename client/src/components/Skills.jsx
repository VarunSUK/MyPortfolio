import React from 'react';

const skills = {
  Languages: ['JavaScript', 'Python', 'TypeScript', 'HTML', 'CSS'],
  Frameworks: ['React', 'Node.js', 'Express', 'Next.js', 'Vue'],
  Tools: ['MongoDB', 'Docker', 'Git', 'Figma', 'Vercel'],
};

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4 text-blue-400">{category}</h3>
              <ul className="space-y-2">
                {items.map((skill) => (
                  <li key={skill} className="text-gray-300">{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills; 