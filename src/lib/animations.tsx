import { useEffect, useRef, useState } from 'react';

type AnimationType = 'fade-up' | 'fade-in' | 'slide-left' | 'slide-right' | 'scale' | 'blur';

interface UseScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  delay?: number;
}

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: UseScrollRevealOptions = {}
) {
  const { threshold = 0.15, rootMargin = '0px 0px -50px 0px', triggerOnce = true, delay = 0 } = options;
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (delay > 0) {
            setTimeout(() => setIsVisible(true), delay);
          } else {
            setIsVisible(true);
          }
          if (triggerOnce) observer.unobserve(entry.target);
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin, triggerOnce, delay]);

  return { ref, isVisible };
}

interface ScrollRevealProps {
  children: React.ReactNode;
  animation?: AnimationType;
  delay?: number;
  className?: string;
  threshold?: number;
}

export function ScrollReveal({
  children,
  animation = 'fade-up',
  delay = 0,
  className = '',
  threshold = 0.15,
}: ScrollRevealProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({ threshold, delay });

  const animationClasses: Record<AnimationType, string> = {
    'fade-up': 'transition-all duration-700 ease-out',
    'fade-in': 'transition-opacity duration-700 ease-out',
    'slide-left': 'transition-all duration-700 ease-out',
    'slide-right': 'transition-all duration-700 ease-out',
    'scale': 'transition-all duration-700 ease-out',
    'blur': 'transition-all duration-1000 ease-out',
  };

  const hiddenStates: Record<AnimationType, string> = {
    'fade-up': 'opacity-0 translate-y-12',
    'fade-in': 'opacity-0',
    'slide-left': 'opacity-0 -translate-x-12',
    'slide-right': 'opacity-0 translate-x-12',
    'scale': 'opacity-0 scale-95',
    'blur': 'opacity-0 blur-md',
  };

  return (
    <div
      ref={ref}
      className={`${animationClasses[animation]} ${isVisible ? 'opacity-100 translate-x-0 translate-y-0 scale-100 blur-0' : hiddenStates[animation]} ${className}`}
    >
      {children}
    </div>
  );
}

export function StaggerGroup({ children, className = '', stagger = 100 }: { children: React.ReactNode; className?: string; stagger?: number }) {
  return (
    <div className={className}>
      {Array.isArray(children) ? (
        children.map((child, i) => (
          <ScrollReveal key={i} delay={i * stagger} animation="fade-up">
            {child}
          </ScrollReveal>
        ))
      ) : (
        <ScrollReveal animation="fade-up">{children}</ScrollReveal>
      )}
    </div>
  );
}
