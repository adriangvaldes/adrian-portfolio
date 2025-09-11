"use client";

import {
  Navbar,
  HeroSection,
  AboutSection,
  ExperienceSection,
  SkillsSection,
  ProjectsSection,
  Footer,
} from "@/components";

export default function Home() {
  return (
    <>
      {/* Global styles for animations. Using a style tag is a simple way to add keyframes in a Next.js component. */}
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
