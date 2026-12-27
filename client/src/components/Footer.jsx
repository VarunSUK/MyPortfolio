import React from 'react';
import { profile } from '../data/profile';
import SocialLinks from './SocialLinks';

const Footer = () => (
  <footer className="relative z-10 border-t border-white/10 bg-night/80 py-6">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
      <p className="text-sm text-slate-400">&copy; {new Date().getFullYear()} {profile.name}</p>
      <div className="flex gap-4 md:hidden">
        <SocialLinks />
      </div>
    </div>
  </footer>
);

export default Footer;
