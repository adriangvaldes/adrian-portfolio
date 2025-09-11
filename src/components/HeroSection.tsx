import { portfolioData } from "@/utils/portfolioData";
import { Mail, Linkedin, Github } from "lucide-react";

const HeroBackground = () => (
  <div className='absolute top-0 left-0 w-full h-full z-0 overflow-hidden'>
    <svg
      width='100%'
      height='100%'
      xmlns='http://www.w3.org/2000/svg'
      preserveAspectRatio='xMidYMid slice'
      className='opacity-50'
    >
      <defs>
        <filter id='blur'>
          <feGaussianBlur stdDeviation='50' />
        </filter>
        <linearGradient id='grad1' x1='0%' y1='0%' x2='100%' y2='100%'>
          <stop offset='0%' stopColor='#A78BFA' /> {/* Lighter Purple */}
          <stop offset='100%' stopColor='#34D399' /> {/* Lighter Green */}
        </linearGradient>
        <linearGradient id='grad2' x1='100%' y1='100%' x2='0%' y2='0%'>
          <stop offset='0%' stopColor='#6D28D9' /> {/* Darker Purple */}
          <stop offset='100%' stopColor='#059669' /> {/* Darker Green */}
        </linearGradient>
        <linearGradient id='grad3' x1='50%' y1='0%' x2='50%' y2='100%'>
          <stop offset='0%' stopColor='#8B5CF6' /> {/* Main Purple */}
          <stop offset='100%' stopColor='#047857' /> {/* Darker Green */}
        </linearGradient>
      </defs>
      <g filter='url(#blur)'>
        {/* More complex curves with varied animations */}
        <path d='M -300 500 Q 600 200 1300 400 T 2300 300' fill='url(#grad1)' className='aurora-shape aurora-1' />
        <path d='M -300 900 Q 800 1300 1400 1000 T 2300 1100' fill='url(#grad2)' className='aurora-shape aurora-2' />
        <path d='M 600 -100 Q 700 400 500 800 T 900 1300' fill='url(#grad3)' className='aurora-shape aurora-3' />
        <path d='M 1500 -100 Q 1200 500 1600 800 T 1200 1300' fill='url(#grad1)' className='aurora-shape aurora-4' />
      </g>
    </svg>
  </div>
);
export const HeroSection = () => (
  <section id='home' className='min-h-screen flex flex-col justify-center overflow-hidden'>
    <HeroBackground />
    <div className='container mx-auto px-6 text-center'>
      <h1
        className='text-4xl md:text-6xl font-bold text-gray-100 leading-tight animate-fade-in-down'
        style={{ animationDelay: "100ms" }}
      >
        Adrian Garcia Valdes
      </h1>
      <h2
        className='mt-4 text-xl md:text-2xl font-light text-purple-400 animate-fade-in-down'
        style={{ animationDelay: "300ms" }}
      >
        {portfolioData.title}
      </h2>
      <p
        className='mt-6 max-w-2xl mx-auto text-lg text-gray-400 animate-fade-in-up'
        style={{ animationDelay: "500ms" }}
      >
        I build high-impact web and mobile applications with a focus on clean code, performance, and user experience.
      </p>
      <div className='mt-8 flex justify-center gap-4 animate-fade-in-up' style={{ animationDelay: "700ms" }}>
        <a
          href={`mailto:${portfolioData.email}`}
          className='inline-flex items-center gap-2 px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg shadow-lg hover:bg-purple-700 transition-colors duration-300'
        >
          <Mail size={20} />
          Contact Me
        </a>
        <a
          href={portfolioData.linkedin}
          target='_blank'
          rel='noopener noreferrer'
          className='inline-flex items-center gap-2 px-6 py-3 bg-gray-700 text-white font-semibold rounded-lg hover:bg-gray-600 transition-colors duration-300'
        >
          <Linkedin size={20} />
          LinkedIn
        </a>
        <a
          href={portfolioData.github}
          target='_blank'
          rel='noopener noreferrer'
          className='inline-flex items-center gap-2 px-6 py-3 bg-gray-700 text-white font-semibold rounded-lg hover:bg-gray-600 transition-colors duration-300'
        >
          <Github size={20} />
          GitHub
        </a>
      </div>
    </div>
  </section>
);
