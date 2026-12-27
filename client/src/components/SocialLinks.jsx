import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

const links = [
  { label: 'GitHub', href: profile.github, Icon: Github },
  { label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin },
  { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail },
];

const SocialLinks = () =>
  links.map((link) => (
    <a
      key={link.label}
      href={link.href}
      aria-label={link.label}
      target={link.href.startsWith('http') ? '_blank' : undefined}
      rel="noopener noreferrer"
      className="p-1 text-neon-blue transition hover:scale-110 hover:text-white"
    >
      <link.Icon size={24} />
    </a>
  ));

export default SocialLinks;
