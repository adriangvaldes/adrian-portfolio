import { useInView } from "@/hooks/useView";
import { portfolioData } from "@/utils/portfolioData";
import { ArrowRight } from "lucide-react";

export const ProjectsSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1, triggerOnce: true });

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
