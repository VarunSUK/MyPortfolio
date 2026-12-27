import React from 'react';
import { GraduationCap } from 'lucide-react';
import Section from './Section';
import SpotifyPlaylist from './SpotifyPlaylist';
import { profile } from '../data/profile';

const About = () => (
  <Section id="about" title="About me">
    <div className="panel mx-auto grid max-w-4xl gap-10 p-6 md:grid-cols-[3fr_2fr] md:p-10">
      <p className="text-lg text-slate-300">{profile.bio}</p>
      <div>
        <h3 className="mb-4 font-display text-lg font-bold text-neon-teal">Education</h3>
        <ul className="space-y-3 text-slate-300">
          {profile.education.map((school) => (
            <li key={school} className="flex items-center gap-3">
              <GraduationCap size={20} className="shrink-0 text-neon-teal" aria-hidden="true" />
              {school}
            </li>
          ))}
        </ul>
      </div>
      <SpotifyPlaylist />
    </div>
  </Section>
);

export default About;
