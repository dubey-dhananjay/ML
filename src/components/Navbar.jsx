import { useEffect, useState } from 'react';

const navItems = [
  { id: 'intro', label: 'Intro' },
  { id: 'terminology', label: 'Terms' },
  { id: 'types', label: 'Types' },
  { id: 'workflow', label: 'Workflow' },
  { id: 'libraries', label: 'Libraries' },
  { id: 'algorithms', label: 'Algorithms' },
  { id: 'evaluation', label: 'Evaluation' },
  { id: 'project', label: 'Project' },
  { id: 'roadmap', label: 'Roadmap' },
];

export function Navbar() {
  const [active, setActive] = useState('intro');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPos = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPos) {
          setActive(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        <a href="#intro" className="navbar-logo" onClick={(e) => { e.preventDefault(); scrollTo('intro'); }}>
          <span className="logo-icon">🧠</span>
          ML Basics
        </a>
        <ul className="navbar-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                className={active === item.id ? 'active' : ''}
                onClick={() => scrollTo(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
