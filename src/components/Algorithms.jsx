import { useState } from 'react';
import { AnimatedSection } from './AnimatedSection';
import { CodeBlock } from './CodeBlock';
import { algorithms } from '../data/mlContent';

export function Algorithms() {
  const [active, setActive] = useState('linear');
  const current = algorithms.find((a) => a.id === active);

  return (
    <AnimatedSection>
      <div id="algorithms" className="section">
        <h2 className="section-title">ML Algorithms</h2>
        <p className="section-desc">Core algorithms with code examples</p>

        <div className="algo-tabs">
          {algorithms.map((algo) => (
            <button
              key={algo.id}
              className={`algo-tab ${active === algo.id ? 'active' : ''}`}
              onClick={() => setActive(algo.id)}
            >
              {algo.title}
              <span className="algo-type-badge">{algo.type}</span>
            </button>
          ))}
        </div>

        {current && (
          <div className="algo-detail">
            <div className="algo-info">
              <h3>{current.title}</h3>
              <p className="algo-use">{current.use}</p>
              <div className="formula-box">
                <span className="formula-label">Concept</span>
                <code>{current.formula}</code>
              </div>

              {current.id === 'decision-tree' && (
                <div className="tree-viz">
                  <div className="tree-node root">Age &gt; 18?</div>
                  <div className="tree-branch">
                    <span className="tree-yes">Yes</span>
                    <div className="tree-node">Income &gt; 30000?</div>
                    <div className="tree-branch">
                      <span className="tree-yes">Yes</span>
                      <div className="tree-node leaf">Buy ✓</div>
                    </div>
                  </div>
                </div>
              )}

              {current.id === 'random-forest' && (
                <div className="forest-viz">
                  {['Tree 1 → Buy', 'Tree 2 → Buy', 'Tree 3 → Don\'t Buy'].map((t, i) => (
                    <div key={t} className="forest-tree" style={{ '--i': i }}>
                      🌳 {t}
                    </div>
                  ))}
                  <div className="forest-result">Final Vote: <strong>Buy</strong></div>
                </div>
              )}

              <div className="method-chips">
                {current.methods.map((m) => (
                  <span key={m} className="method-chip accent">{m}</span>
                ))}
              </div>
            </div>
            <CodeBlock code={current.code} title="Python Code" />
          </div>
        )}
      </div>
    </AnimatedSection>
  );
}
