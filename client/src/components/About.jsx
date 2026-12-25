import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">About Me</h2>
        <div className="max-w-3xl mx-auto">
          <div>
            <h3 className="text-2xl font-semibold mb-4">Bio</h3>
            <p className="text-gray-300">
              I&apos;m an aspiring data scientist who builds machine learning projects end to end, from
              fraud detection and churn prediction to medical imaging and AI safety evaluation.
            </p>
            <h3 className="text-2xl font-semibold mt-8 mb-4">Education</h3>
            <ul className="list-disc list-inside text-gray-300">
              <li>University of Michigan (UMich)</li>
              <li>Michigan State University (MSU)</li>
              {/* Add more education history here */}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About; 