import { useEffect, useState } from 'react';
import { AnimatedSection } from './AnimatedSection';
import { workflowSteps } from '../data/mlContent';

export function Workflow() {
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % workflowSteps.length);
    }, 1800);
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <AnimatedSection>
      <div id="workflow" className="section">
        <h2 className="section-title">ML Workflow</h2>
        <p className="section-desc">The step-by-step process of every ML project</p>

        <div className="workflow-controls">
          <button
            className={`play-btn ${playing ? 'playing' : ''}`}
            onClick={() => setPlaying(!playing)}
          >
            {playing ? '⏸ Pause' : '▶ Play'} Animation
          </button>
        </div>

        <div className="workflow-pipeline">
          {workflowSteps.map((step, i) => (
            <div key={step} className="workflow-item">
              <div
                className={`workflow-node ${i <= activeStep ? 'active' : ''} ${i === activeStep ? 'current' : ''}`}
                onClick={() => { setActiveStep(i); setPlaying(false); }}
              >
                <span className="workflow-num">{i + 1}</span>
                <span className="workflow-label">{step}</span>
              </div>
              {i < workflowSteps.length - 1 && (
                <div className={`workflow-connector ${i < activeStep ? 'filled' : ''}`}>
                  <div className="connector-line" />
                  <span className="connector-arrow">▼</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
