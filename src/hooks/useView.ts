import { UseViewOptions } from "@/types/main";
import { useRef, useState, useEffect } from "react";

export const useInView = (options: UseViewOptions) => {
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

  return { ref, isInView };
};
