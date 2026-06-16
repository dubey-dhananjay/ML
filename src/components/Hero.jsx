import { AnimatedSection } from './AnimatedSection';

export function Hero() {
  return (
    <header id="intro" className="hero">
      <div className="hero-bg">
        <div className="grid-overlay" />
        <div className="floating-orb orb-1" />
        <div className="floating-orb orb-2" />
        <div className="floating-orb orb-3" />
      </div>

      <AnimatedSection className="hero-content">
        <span className="hero-badge">Student Guide</span>
        <h1 className="hero-title">
          Machine Learning
          <span className="gradient-text"> Basics</span>
        </h1>
        <p className="hero-subtitle">
          Learn patterns from data. Make predictions without explicit rules.
          <br />
          <strong>ML = Data + Algorithm + Training + Prediction</strong>
        </p>

        <div className="compare-cards">
          <div className="compare-card traditional">
            <h3>Traditional Programming</h3>
            <div className="flow-diagram">
              <span className="flow-box">Input</span>
              <span className="flow-arrow">+</span>
              <span className="flow-box highlight-rules">Rules</span>
              <span className="flow-arrow">→</span>
              <span className="flow-box">Output</span>
            </div>
            <pre className="mini-code">{`if marks > 40:
    print("Pass")
else:
    print("Fail")`}</pre>
          </div>

          <div className="compare-vs">VS</div>

          <div className="compare-card ml">
            <h3>Machine Learning</h3>
            <div className="flow-diagram vertical-flow">
              <div className="flow-row">
                <span className="flow-box">Input Data</span>
                <span className="flow-arrow">+</span>
                <span className="flow-box">Output Data</span>
              </div>
              <span className="flow-arrow down">↓</span>
              <span className="flow-box highlight-algo">ML Algorithm</span>
              <span className="flow-arrow down">↓</span>
              <span className="flow-box highlight-model">Model</span>
            </div>
            <p className="example-text">Past house prices → Train → Predict new price</p>
          </div>
        </div>
      </AnimatedSection>
    </header>
  );
}
