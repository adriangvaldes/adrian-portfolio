import { portfolioData } from "@/utils/portfolioData";
import { Linkedin, Github, Mail } from "lucide-react";

export const Footer = () => (
  <footer className='bg-gray-900 text-gray-400 py-10'>
    <div className='container mx-auto px-6 text-center'>
      <div className='flex justify-center gap-6 mb-4'>
        <a
          href={portfolioData.linkedin}
          target='_blank'
          rel='noopener noreferrer'
          className='hover:text-purple-400 transition-colors'
        >
          <Linkedin />
        </a>
        <a
          href={portfolioData.github}
          target='_blank'
          rel='noopener noreferrer'
          className='hover:text-purple-400 transition-colors'
        >
          <Github />
        </a>
        <a href={`mailto:${portfolioData.email}`} className='hover:text-purple-400 transition-colors'>
          <Mail />
        </a>
      </div>
      <p>
        &copy; {new Date().getFullYear()} {portfolioData.name}. All Rights Reserved.
      </p>
    </div>
  </footer>
);
