import { useInView } from "@/hooks/useView";
import { portfolioData } from "@/utils/portfolioData";

export const AboutSection = () => {
  // Use the hook to trigger animation when this section is on screen
  const { ref, isInView } = useInView({ threshold: 0.1, triggerOnce: true });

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
