import { AnimatedSection } from './AnimatedSection';
import { coreMethods, roadmap } from '../data/mlContent';

export function Roadmap() {
  return (
    <>
      <AnimatedSection>
        <div className="section methods-section">
          <h2 className="section-title">Essential ML Methods</h2>
          <p className="section-desc">Functions and methods to remember</p>

          <div className="methods-table">
            {coreMethods.map((item, i) => (
              <div key={item.method} className="method-row" style={{ '--i': i }}>
                <code className="method-name">{item.method}</code>
                <span className="method-purpose">{item.purpose}</span>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={100}>
        <div id="roadmap" className="section roadmap-section">
          <h2 className="section-title">ML Learning Roadmap</h2>
          <p className="section-desc">Your path from beginner to AI practitioner</p>

          <div className="roadmap-track">
            {roadmap.map((step, i) => (
              <div key={step} className="roadmap-step" style={{ '--i': i }}>
                <div className="roadmap-dot">
                  <span>{i + 1}</span>
                </div>
                <span className="roadmap-label">{step}</span>
                {i < roadmap.length - 1 && <div className="roadmap-line" />}
              </div>
            ))}
          </div>

          <div className="summary-box">
            <p className="summary-quote">
              <strong>Machine Learning = Data + Algorithm + Training + Prediction</strong>
            </p>
          </div>
        </div>
      </AnimatedSection>

      <footer className="footer">
        <p>Built for students learning Machine Learning with Python</p>
        <p className="footer-sub">Start with fit() → predict() → score()</p>
      </footer>
    </>
  );
}
