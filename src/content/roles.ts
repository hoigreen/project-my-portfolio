import { Cog, MonitorCheck } from 'lucide-react';
import type { ComponentType, SVGProps } from 'react';
import { IoIosInfinite } from 'react-icons/io';
import type { Localized } from './types';

export interface Role {
  icon: ComponentType<SVGProps<SVGSVGElement> & { size?: number | string }>;
  title: string;
  description: Localized;
}

export const roles: Role[] = [
  {
    icon: MonitorCheck,
    title: 'Frontend Web Developer',
    description: {
      en: "Experienced Frontend Developer with expertise in ReactJS and Next.js. I specialize in creating seamless, user-friendly web applications. Let's build something amazing together! 🚀 #ReactJS #NextJS #WebDevelopment",
      vi: 'Là một lập trình viên Frontend có kinh nghiệm ở cấp bậc Fresher với chuyên môn về ReactJS và Next.js. Tớ chuyên tạo các ứng dụng web liền mạch, thân thiện với người dùng. Hãy cùng nhau xây dựng điều gì đó tuyệt vời! 🚀 #ReactJS #NextJS #WebDevelopment',
    },
  },
  {
    icon: Cog,
    title: 'Backend Developer',
    description: {
      en: "Backend Developer specializing in Node.js and .NET Framework. Proficient in building scalable and efficient server-side solutions. Let's power your applications with robust backend architecture! 💻 #NodeJS #DotNET #BackendDevelopment",
      vi: 'Là một lập trình viên Backend chuyên về Node.js và .NET Framework. Thành thạo trong việc xây dựng các giải pháp phía máy chủ hiệu quả và có thể mở rộng. Hãy cùng nhau cung cấp sức mạnh cho ứng dụng của bạn bằng kiến trúc backend mạnh mẽ! 💻 #NodeJS #DotNET #BackendDevelopment',
    },
  },
  {
    icon: IoIosInfinite,
    title: 'DevOps Developer (Entry Level)',
    description: {
      en: 'Provide support for the development team in the implementation of DevOps practices, ensuring efficient and reliable software development processes. ⚙️ #Automation #CI/CD #Kubernetes #Docker #Git #Cloud Computing',
      vi: 'Hỗ trợ cho đội phát triển trong việc áp dụng các thực thể DevOps, đảm bảo quá trình phát triển phần mềm hiệu quả và đáng tin cậy. ⚙️ #Automation #CI/CD #Kubernetes #Docker #Git #Cloud Computing',
    },
  },
];
