import { portfolioData } from "@/utils/portfolioData";
import { ExperienceItem } from "./experienceItem";

export const ExperienceSection = () => (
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
