import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">About Me</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold mb-4">Bio</h3>
            <p className="text-gray-300">
              Short paragraph about who I am. Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
              Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <h3 className="text-2xl font-semibold mt-8 mb-4">Education</h3>
            <ul className="list-disc list-inside text-gray-300">
              <li>University of Michigan (UMich)</li>
              <li>Michigan State University (MSU)</li>
              {/* Add more education history here */}
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-semibold mb-4">Coding Playlist</h3>
            <div className="bg-gray-900 rounded-lg p-4">
              <p className="text-gray-500">[Spotify Player Embed]</p>
              {/* Placeholder for Spotify tracklist or embedded player */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About; 