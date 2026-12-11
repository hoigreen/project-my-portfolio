import type { StaticImageData } from 'next/image';
import tscoutImage from '../../public/project/tscout.png';
import heydevsImage from '../../public/project/heydevs.png';
import souldevImage from '../../public/project/souldev.png';
import shoptechImage from '../../public/project/1.png';
import tinhBanCoffeeImage from '../../public/project/2.png';
import biddingImage from '../../public/project/3.png';

export interface Project {
  slug: string;
  /** Statically imported so Next.js knows its intrinsic size. */
  image: StaticImageData;
  /** Tech-stack label used by the category filter on the projects page. */
  category: string;
  name: string;
  description: string;
  highlights: string[];
  link?: string;
  github?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: 'tscout',
    image: tscoutImage,
    category: 'NextJS + ReactJS',
    name: 'Tscout',
    featured: true,
    description:
      'A comprehensive recruitment platform powered by AI technology, designed to streamline the process of attracting, assessing, and retaining top talent.',
    highlights: [
      'Developed and enhanced key platform features.',
      'Implemented new technologies to optimize performance.',
      'Built and maintained CMS, web applications, and landing pages.',
      'Refined and expanded platform functionality, ensuring the latest technologies and best practices were implemented.',
    ],
  },
  {
    slug: 'heydevs',
    image: heydevsImage,
    category: 'NextJS',
    name: 'HeyDevs',
    featured: true,
    description:
      'The leading "Active Sourcing" platform in APAC, specializing in IT recruitment. It serves as a valuable tool for recruiters, saving time and costs, while also connecting developers with dream opportunities as a "Passive Job Seeking" platform.',
    highlights: [
      'Developed and enhanced platform features to improve user experience.',
      'Maintained and refactored existing codebases to ensure scalability and efficiency.',
      'Built and optimized CMS, web applications, and landing pages.',
      'Collaborated closely with UI/UX designers, translating Figma designs into responsive and functional interfaces.',
      'Researched and integrated new technologies to keep the platform innovative and competitive.',
    ],
  },
  {
    slug: 'souldev',
    image: souldevImage,
    category: 'NextJS + NodeJS',
    name: 'SoulDev',
    featured: true,
    link: 'https://souldev.online/',
    github: 'https://github.com/hoigreen/project-souldev',
    description:
      'The platform facilitates knowledge sharing, project collaboration, and professional networking while providing real-time updates on technological advancements. Implemented features including personalized technology feeds, skill-based matching algorithms, and interactive learning communities to foster meaningful connections within the developer ecosystem.',
    highlights: [
      'Frontend: Next.js, React Query, TailwindCSS for a modern and efficient UI.',
      'Backend: Node.js with MongoDB for scalable server and database management.',
      'Caching: Redis for optimized data storage and fast retrieval.',
      'Notifications: Novu for a robust notification infrastructure.',
      'Cloud Computing: EC2 for scalable and flexible server deployment.',
    ],
  },
  {
    slug: 'shoptech',
    image: shoptechImage,
    category: 'ReactJS + NodeJS',
    name: 'ShopTECH',
    link: 'https://shoptech.website/',
    github: 'https://github.com/hoigreen/project-ecommerce-shop',
    description:
      'This is an e-commerce website that allows users to order cakes available on the website. Admin can manage orders, product quantity, buyer information, promotion information and customer information, as well as revenue statistics. On the customer side, customers can view product information, promotions, make purchases and make product reviews.',
    highlights: [
      'Using ReactJS, CSS, SCSS module to build front-end for website.',
      'Using MongoDB to storage database.',
      'Using NodeJS and framework ExpressJS to configure for server on website.',
    ],
  },
  {
    slug: 'tinh-ban-coffee',
    image: tinhBanCoffeeImage,
    category: '.NET Framework',
    name: 'Tinh Ban Coffee',
    github: 'https://github.com/hoigreen/project-coffee-shop-management-ado-dotnet',
    description:
      'The Coffee Shop Management project is a comprehensive software solution designed to streamline and enhance the management of a coffee shop. Built using .NET WinForms, C#, Guna Framework, and integrated with SQL Server',
    highlights: [
      'Programming Language: C#.',
      'User Interface Framework: .NET WinForms, Guna Framework, LiveCharts.',
      'Database: Microsoft SQL Server.',
    ],
  },
  {
    slug: 'realtime-bidding',
    image: biddingImage,
    category: 'ReactJS',
    name: 'Real-time Bidding Product Website',
    link: 'https://bidding-page.vercel.app/',
    github: 'https://github.com/hoigreen/project-bidding',
    description:
      'The website allows users to participate in real time bidding for a specific product between users.',
    highlights: [
      'Using ReactJS, SCSS to build front-end.',
      'Using JSON Server to store user and product data.',
      'Using JavaScript, NodeJS to handle real-time events.',
    ],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const projectCategories = [...new Set(projects.map((project) => project.category))];
