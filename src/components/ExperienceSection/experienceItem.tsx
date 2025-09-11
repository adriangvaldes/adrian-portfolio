import { useInView } from "@/hooks/useView";
import { ExperienceItemProps } from "@/types/main";
import { Briefcase } from "lucide-react";

export const ExperienceItem = ({ exp, index }: ExperienceItemProps) => {
  const { ref, isInView } = useInView({ threshold: 0.1, triggerOnce: true });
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
