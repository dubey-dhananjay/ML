import { useInView } from '../hooks/useInView';

export function AnimatedSection({ children, className = '', delay = 0 }) {
  const [ref, isVisible] = useInView();

  return (
    <section
      ref={ref}
      className={`animated-section ${isVisible ? 'visible' : ''} ${className}`}
      style={{ '--delay': `${delay}ms` }}
    >
      {children}
    </section>
  );
}
