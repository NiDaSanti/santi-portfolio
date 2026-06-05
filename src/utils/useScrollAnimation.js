import { useEffect, useRef, useState } from 'react';

/**
 * Fires once when the referenced element scrolls into the viewport.
 * Returns [ref, isVisible] — apply ref to the section element,
 * then conditionally add an "in-view" className to trigger CSS transitions.
 */
const useScrollAnimation = (threshold = 0.12) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target); // fire once only
        }
      },
      { threshold }
    );

    const el = ref.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, [threshold]);

  return [ref, isVisible];
};

export default useScrollAnimation;
