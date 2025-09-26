"use client";

import { useRef, useEffect, useState } from 'react';

type ScrollAnimatorProps = {
  children: React.ReactNode;
  className?: string;
};

const ScrollAnimator = ({ children, className }: ScrollAnimatorProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const targetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if(targetRef.current) {
            observer.unobserve(targetRef.current);
          }
        }
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.1,
      }
    );

    if (targetRef.current) {
      observer.observe(targetRef.current);
    }

    return () => {
      if (targetRef.current) {
        observer.unobserve(targetRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={targetRef}
      className={`${className || ''} ${
        isVisible ? 'opacity-100' : 'opacity-0'
      } transition-opacity duration-700`}
    >
      {children}
    </div>
  );
};

export default ScrollAnimator;
