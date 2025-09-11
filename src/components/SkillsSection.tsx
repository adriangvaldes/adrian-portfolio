import { useInView } from "@/hooks/useView";
import { portfolioData } from "@/utils/portfolioData";

export const SkillsSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1, triggerOnce: true });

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
