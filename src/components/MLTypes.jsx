import { useState } from 'react';
import { AnimatedSection } from './AnimatedSection';
import { mlTypes } from '../data/mlContent';

export function MLTypes() {
  const [active, setActive] = useState('supervised');
  const current = mlTypes.find((t) => t.id === active);

  return (
    <AnimatedSection>
      <div id="types" className="section">
        <h2 className="section-title">Types of Machine Learning</h2>
        <p className="section-desc">Three main paradigms of learning</p>

        <div className="type-tabs">
          {mlTypes.map((type) => (
            <button
              key={type.id}
              className={`type-tab ${active === type.id ? 'active' : ''}`}
              style={{ '--accent': type.color }}
              onClick={() => setActive(type.id)}
            >
              <span className="tab-icon">{type.icon}</span>
              {type.title}
            </button>
          ))}
        </div>

        {current && (
          <div className="type-panel" style={{ '--accent': current.color }}>
            <div className="type-panel-header">
              <span className="type-panel-icon">{current.icon}</span>
              <div>
                <h3>{current.title}</h3>
                <p>{current.description}</p>
              </div>
            </div>

            <div className="type-panel-body">
              <div className="type-col">
                <h4>Examples</h4>
                <ul>
                  {current.examples.map((ex) => (
                    <li key={ex}>{ex}</li>
                  ))}
                </ul>
              </div>
              <div className="type-col">
                <h4>Algorithms</h4>
                <div className="algo-tags">
                  {current.algorithms.map((algo) => (
                    <span key={algo} className="algo-tag">{algo}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AnimatedSection>
  );
}
