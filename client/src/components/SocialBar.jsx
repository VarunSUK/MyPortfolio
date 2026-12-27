import React from 'react';
import SocialLinks from './SocialLinks';

const SocialBar = () => (
  <aside aria-label="Social links" className="fixed top-1/2 left-5 z-40 hidden -translate-y-1/2 flex-col gap-4 md:flex">
    <SocialLinks />
  </aside>
);

export default SocialBar;
