import type { IconType } from 'react-icons';
import { RiFacebookFill, RiGithubFill, RiInstagramFill, RiLinkedinFill, RiYoutubeFill } from 'react-icons/ri';

export interface SocialLink {
  label: string;
  href: string;
  icon: IconType;
}

export const socialLinks: SocialLink[] = [
  { label: 'Facebook', href: 'https://www.facebook.com/hoigreen/', icon: RiFacebookFill },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hoigreen/', icon: RiLinkedinFill },
  { label: 'GitHub', href: 'https://github.com/hoigreen', icon: RiGithubFill },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCMMfe2g7nxbxou-Unb9n5qw', icon: RiYoutubeFill },
  { label: 'Instagram', href: 'https://www.instagram.com/hoigreen/', icon: RiInstagramFill },
];
