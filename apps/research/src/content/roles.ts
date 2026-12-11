import { Cog, MonitorCheck } from 'lucide-react';
import type { ComponentType, SVGProps } from 'react';
import { IoIosInfinite } from 'react-icons/io';

export interface Role {
  icon: ComponentType<SVGProps<SVGSVGElement> & { size?: number | string }>;
  title: string;
  description: string;
}

export const roles: Role[] = [
  {
    icon: MonitorCheck,
    title: 'Frontend Web Developer',
    description:
      "Experienced Frontend Developer with expertise in ReactJS and Next.js. I specialize in creating seamless, user-friendly web applications. Let's build something amazing together! 🚀 #ReactJS #NextJS #WebDevelopment",
  },
  {
    icon: Cog,
    title: 'Backend Developer',
    description:
      "Backend Developer specializing in Node.js and .NET Framework. Proficient in building scalable and efficient server-side solutions. Let's power your applications with robust backend architecture! 💻 #NodeJS #DotNET #BackendDevelopment",
  },
  {
    icon: IoIosInfinite,
    title: 'DevOps Developer (Entry Level)',
    description:
      'Provide support for the development team in the implementation of DevOps practices, ensuring efficient and reliable software development processes. ⚙️ #Automation #CI/CD #Kubernetes #Docker #Git #Cloud Computing',
  },
];
