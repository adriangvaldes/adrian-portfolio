"use client";

import { ExperienceItemProps, UseViewOptions } from "@/types/main";
import { Mail, Linkedin, Github, ArrowRight, Briefcase, Code, Star, Menu, X } from "lucide-react";
// Added hooks for creating animations
import { useState, useEffect, useRef } from "react";

// --- ANIMATION HOOK ---
// This custom hook detects when an element is visible on the screen.
// It's a modern and efficient way to trigger animations on scroll.
const useInView = (options: UseViewOptions) => {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      // Set state to true when the element is intersecting (visible)
      if (entry.isIntersecting) {
        setIsInView(true);
        // We stop observing once it's visible to save resources
        observer.unobserve(entry.target);
      }
    }, options);

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [ref, options]);

  return [ref, isInView];
};

// --- DATA ---
// It's best practice to keep your data separate. This makes it easy to update.
const portfolioData = {
  name: "Adrian Garcia Valdes",
  title: "Senior Software Engineer",
  email: "adriangvaldes@gmail.com",
  linkedin: "https://linkedin.com/in/adriangvaldes",
  github: "https://github.com/your-github-username", // <-- UPDATE THIS
  summary:
    "Senior Software Engineer with six years of experience delivering high-impact web and mobile applications. Passionate about solving complex problems through clean, scalable code and robust tooling. Proven ability to architect and lead the development of entire mobile ecosystems, ensuring rapid and reliable builds. Thrives in environments that value collaboration, adaptability, and a strong ownership mindset.",
  experiences: [
    {
      role: "Senior Frontend Software Engineer",
      company: "IC3P",
      period: "Dec 2020 - Present",
      description:
        "Led the development of a real-time location tracking feature for logistics management. Integrated with Google Maps, Directions, and GCP to provide crucial data for an administrative system monitoring high-value goods.",
    },
    {
      role: "Senior Software Engineer (Contract)",
      company: "Gatewayfy Payment Solutions",
      period: "Aug 2024 - Aug 2025 (Assumed Dates)",
      description:
        "Architected a complete white-label React Native app, reducing request time by 60% and operating costs by 35%. Integrated with over twenty payment acquirers like Stripe and Cielo, implementing robust security features.",
    },
    {
      role: "Fullstack Software Engineer (Contract)",
      company: "Logae",
      period: "Apr 2024 - Apr 2025 (Assumed Dates)",
      description:
        "Developed high-volume Golang APIs processing over 10,000 daily requests. Migrated a key validation website to ViteJS, cutting build time by 70%.",
    },
    {
      role: "Front End Software Engineer",
      company: "Nuts Tecnologia",
      period: "Aug 2022 - Mar 2025 (Assumed Dates)",
      description:
        "Developed and created the new application header layout for both mobile and desktop. Updated legacy functions to reduce unnecessary API requests, saving resources.",
    },
  ],
  skills: {
    languages: ["React", "React Native", "TypeScript", "PostgreSQL", "Golang", "PHP"],
    cloud_devops: ["GCP", "AWS", "Firebase", "GitHub Actions", "CI/CD", "Expo EAS"],
    tools: ["Prisma", "Tailwind CSS", "Next.js", "Vue.js", "Laravel", "Restful APIs"],
  },
  projects: [
    {
      title: "Craft Commerce Platform",
      description:
        "Developed a full-stack web application for selling craft products using Next.js and Firebase, which boosted client sales significantly.",
      tags: ["Next.js", "Firebase", "E-commerce"],
      link: "#",
    },
    {
      title: "Social Media Thumbnail Generator",
      description:
        "Created a web tool for generating news thumbnails optimized for various social media platforms like Instagram, Facebook, and YouTube.",
      tags: ["React", "Canvas API", "Frontend"],
      link: "#",
    },
    {
      title: "Public Transit Tracker App",
      description: "Built a mobile app to track the real-time arrival and departure of public buses within the city.",
      tags: ["React Native", "Firebase", "Geolocation"],
      link: "#",
    },
  ],
};

// --- COMPONENTS ---

// --- NAVBAR COMPONENT ---
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Define a 'scrolled' state when user scrolls more than 50px
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    // Cleanup function to remove the event listener
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-gray-900/80 backdrop-blur-sm shadow-lg" : "bg-transparent"
      }`}
    >
      <div className='container mx-auto px-6 flex justify-between items-center py-4'>
        <a href='#home' className='text-xl font-bold text-white'>
          Adrian G. Valdes
        </a>

        {/* Desktop Menu */}
        <nav className='hidden md:flex space-x-6'>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className='text-gray-300 hover:text-purple-400 transition-colors'>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <div className='md:hidden'>
          <button onClick={() => setIsOpen(!isOpen)} className='text-white focus:outline-none'>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className='md:hidden bg-gray-900/95'>
          <nav className='flex flex-col items-center space-y-4 py-4'>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className='text-gray-300 hover:text-purple-400 transition-colors py-2'
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

const HeroSection = () => (
  // Each section now uses min-h-screen to take up the full viewport height
  // and flexbox to center its content vertically.
  <section id='home' className='min-h-screen flex flex-col justify-center overflow-hidden'>
    <div className='container mx-auto px-6 text-center'>
      {/* These elements use CSS keyframe animations for a staggered entrance */}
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

const AboutSection = () => {
  // Use the hook to trigger animation when this section is on screen
  const [ref, isInView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id='about'
      ref={ref}
      className={`min-h-screen flex flex-col justify-center bg-gray-800/50 transition-all duration-700 ease-out transform ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className='container mx-auto px-6'>
        <h2 className='text-3xl font-bold text-center text-gray-100 mb-12'>About Me</h2>
        <p className='max-w-3xl mx-auto text-lg text-gray-400 leading-relaxed text-center'>{portfolioData.summary}</p>
      </div>
    </section>
  );
};

// Component for individual animated experience items in the timeline
const ExperienceItem = ({ exp, index }: ExperienceItemProps) => {
  const [ref, isInView] = useInView({ threshold: 0.5, triggerOnce: true });
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      // Animate items from left or right depending on their position
      className={`mb-8 flex justify-between items-center w-full transition-all duration-700 ease-out transform ${
        isInView ? "opacity-100 translate-x-0" : `opacity-0 ${isEven ? "translate-x-10" : "-translate-x-10"}`
      }`}
    >
      <div className={`w-full flex ${isEven ? "flex-row-reverse text-right" : "text-left"}`}>
        <div className='w-5/12'></div>
        <div className='w-2/12 flex justify-center'>
          <div className='z-10 bg-purple-600 rounded-full w-8 h-8 flex items-center justify-center ring-8 ring-gray-900'>
            <Briefcase size={16} className='text-white' />
          </div>
        </div>
        <div className='w-5/12'>
          <div className='p-4 bg-gray-800 rounded-lg shadow-md'>
            <h3 className='font-bold text-lg text-gray-100'>{exp.role}</h3>
            <p className='text-purple-400 font-semibold'>{exp.company}</p>
            <p className='text-sm text-gray-500 mb-2'>{exp.period}</p>
            <p className='text-gray-400 text-sm'>{exp.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ExperienceSection = () => (
  <section id='experience' className='min-h-screen flex flex-col justify-center'>
    <div className='container mx-auto px-6'>
      <h2 className='text-3xl font-bold text-center text-gray-100 mb-12'>Professional Experience</h2>
      <div className='relative max-w-3xl mx-auto'>
        <div className='absolute left-1/2 w-0.5 h-full bg-gray-700 transform -translate-x-1/2' aria-hidden='true'></div>
        {portfolioData.experiences.map((exp, index) => (
          <ExperienceItem key={index} exp={exp} index={index} />
        ))}
      </div>
    </div>
  </section>
);

const SkillsSection = () => {
  const [ref, isInView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id='skills' className='min-h-screen flex flex-col justify-center bg-gray-800/50'>
      <div className='container mx-auto px-6'>
        <h2 className='text-3xl font-bold text-center text-gray-100 mb-12'>Skills & Technologies</h2>
        <div ref={ref} className='max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8'>
          {/* Card 1: Staggered animation with delay */}
          <div
            className={`bg-gray-800 p-6 rounded-lg transition-all duration-500 ease-out transform ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: "100ms" }}
          >
            <h3 className='text-xl font-semibold text-gray-100 mb-4'>Languages & Frameworks</h3>
            <div className='flex flex-wrap gap-2'>
              {portfolioData.skills.languages.map((skill) => (
                <span
                  key={skill}
                  className='bg-purple-900/50 text-purple-300 px-3 py-1 text-sm font-medium rounded-full'
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          {/* Card 2: Staggered animation with delay */}
          <div
            className={`bg-gray-800 p-6 rounded-lg transition-all duration-500 ease-out transform ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <h3 className='text-xl font-semibold text-gray-100 mb-4'>Cloud & DevOps</h3>
            <div className='flex flex-wrap gap-2'>
              {portfolioData.skills.cloud_devops.map((skill) => (
                <span key={skill} className='bg-green-900/50 text-green-300 px-3 py-1 text-sm font-medium rounded-full'>
                  {skill}
                </span>
              ))}
            </div>
          </div>
          {/* Card 3: Staggered animation with delay */}
          <div
            className={`bg-gray-800 p-6 rounded-lg transition-all duration-500 ease-out transform ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: "300ms" }}
          >
            <h3 className='text-xl font-semibold text-gray-100 mb-4'>Tools & Platforms</h3>
            <div className='flex flex-wrap gap-2'>
              {portfolioData.skills.tools.map((skill) => (
                <span key={skill} className='bg-gray-700 text-gray-300 px-3 py-1 text-sm font-medium rounded-full'>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProjectsSection = () => {
  const [ref, isInView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id='projects' className='min-h-screen flex flex-col justify-center'>
      <div className='container mx-auto px-6'>
        <h2 className='text-3xl font-bold text-center text-gray-100 mb-12'>Featured Projects</h2>
        <div ref={ref} className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {portfolioData.projects.map((project, index) => (
            // Staggered animation for each project card
            <div
              key={project.title}
              className={`bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col group transition-all duration-500 ease-out transform ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className='p-6 flex-grow'>
                <h3 className='font-bold text-xl text-gray-100 mb-2'>{project.title}</h3>
                <p className='text-gray-400 mb-4 text-sm'>{project.description}</p>
                <div className='flex flex-wrap gap-2'>
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className='bg-green-900/50 text-green-300 px-2 py-1 text-xs font-medium rounded-full'
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className='p-6 pt-0'>
                <a
                  href={project.link}
                  className='inline-flex items-center text-purple-400 font-semibold group-hover:text-purple-300 transition-colors duration-300'
                >
                  View Project{" "}
                  <ArrowRight size={16} className='ml-1 group-hover:translate-x-1 transition-transform duration-300' />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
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

// --- MAIN APP COMPONENT ---
export default function PortfolioPage() {
  return (
    <>
      {/* Global styles for animations. Using a style tag is a simple way to add keyframes in a Next.js component. */}
      {/* Replaced <style jsx global> with a standard <style> tag to fix the boolean attribute warning. */}
      <style>
        {`
          /* Added smooth scrolling for anchor links */
          html {
            scroll-behavior: smooth;
          }
          @keyframes fade-in-down {
            0% {
              opacity: 0;
              transform: translateY(-20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @keyframes fade-in-up {
            0% {
              opacity: 0;
              transform: translateY(20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fade-in-down {
            animation: fade-in-down 0.6s ease-out forwards;
          }
          .animate-fade-in-up {
            animation: fade-in-up 0.6s ease-out forwards;
          }
        `}
      </style>
      <div className='bg-gray-900 min-h-screen font-sans'>
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <SkillsSection />
          <ProjectsSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
