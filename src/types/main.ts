export interface UseViewOptions {
  threshold?: number;
  triggerOnce?: boolean;
}

export interface ExperienceItemProps {
  exp: {
    role: string;
    company: string;
    period: string;
    description: string;
  };
  index: number;
}
