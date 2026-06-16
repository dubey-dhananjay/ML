import { useMemo, useState } from 'react';
import { AnimatedSection } from './AnimatedSection';
import { salaryData } from '../data/mlContent';

function linearRegression(x, y) {
  const n = x.length;
  const sumX = x.reduce((a, b) => a + b, 0);
  const sumY = y.reduce((a, b) => a + b, 0);
  const sumXY = x.reduce((acc, xi, i) => acc + xi * y[i], 0);
  const sumX2 = x.reduce((acc, xi) => acc + xi * xi, 0);

  const m = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const c = (sumY - m * sumX) / n;

  return { m, c, predict: (val) => m * val + c };
}

export function MiniProject() {
  const [experience, setExperience] = useState(6);
  const model = useMemo(
    () => linearRegression(salaryData.experience, salaryData.salary),
    []
  );
  const predicted = Math.round(model.predict(experience));

  const maxSalary = 75000;
  const chartHeight = 200;

  return (
    <AnimatedSection>
      <div id="project" className="section project-section">
        <h2 className="section-title">Mini ML Project</h2>
        <p className="section-desc">Predict Salary from Experience — Interactive Demo</p>

        <div className="project-layout">
          <div className="project-chart">
            <h3>Training Data</h3>
            <svg viewBox="0 0 400 240" className="regression-chart">
              {[0, 1, 2, 3, 4, 5, 6].map((x) => (
                <line
                  key={`grid-${x}`}
                  x1={40 + x * 50}
                  y1={20}
                  x2={40 + x * 50}
                  y2={220}
                  className="grid-line"
                />
              ))}
              {[0, 1, 2, 3, 4].map((i) => (
                <line
                  key={`hgrid-${i}`}
                  x1={40}
                  y1={20 + i * 50}
                  x2={340}
                  y2={20 + i * 50}
                  className="grid-line"
                />
              ))}

              <line
                x1={40}
                y1={220 - (model.predict(0) / maxSalary) * chartHeight}
                x2={340}
                y2={220 - (model.predict(6) / maxSalary) * chartHeight}
                className="regression-line"
              />

              {salaryData.experience.map((exp, i) => (
                <circle
                  key={exp}
                  cx={40 + exp * 50}
                  cy={220 - (salaryData.salary[i] / maxSalary) * chartHeight}
                  r={6}
                  className="data-point"
                />
              ))}

              <circle
                cx={40 + experience * 50}
                cy={220 - (predicted / maxSalary) * chartHeight}
                r={10}
                className="prediction-point"
              />

              <text x={40 + experience * 50} y={235} className="axis-label">{experience} yrs</text>
            </svg>
          </div>

          <div className="project-controls">
            <div className="prediction-result">
              <span className="pred-label">Predicted Salary</span>
              <span className="pred-value">₹{predicted.toLocaleString()}</span>
              <span className="pred-formula">y = {model.m.toFixed(0)}x + {model.c.toFixed(0)}</span>
            </div>

            <label className="slider-label">
              Years of Experience: <strong>{experience}</strong>
              <input
                type="range"
                min={1}
                max={10}
                value={experience}
                onChange={(e) => setExperience(Number(e.target.value))}
                className="experience-slider"
              />
            </label>

            <div className="core-commands">
              <h4>The 3 Most Important ML Commands</h4>
              <pre className="core-code">{`model.fit(X_train, y_train)
model.predict(X_test)
model.score(X_test, y_test)`}</pre>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
