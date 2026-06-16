import { AnimatedSection } from './AnimatedSection';
import { CodeBlock } from './CodeBlock';

const accuracyCode = `from sklearn.metrics import accuracy_score

accuracy = accuracy_score(y_test, y_pred)
print(accuracy)
# Correct Predictions / Total Predictions`;

const mseCode = `from sklearn.metrics import mean_squared_error

mse = mean_squared_error(y_test, y_pred)
# Lower is better`;

const cmCode = `from sklearn.metrics import confusion_matrix

cm = confusion_matrix(y_test, y_pred)
print(cm)`;

export function Evaluation() {
  return (
    <AnimatedSection>
      <div id="evaluation" className="section">
        <h2 className="section-title">Model Evaluation</h2>
        <p className="section-desc">How to measure if your model is good</p>

        <div className="eval-grid">
          <div className="eval-card">
            <h3>Accuracy</h3>
            <p>For classification — percentage of correct predictions</p>
            <div className="accuracy-meter">
              <div className="meter-fill" style={{ width: '85%' }} />
              <span className="meter-label">85%</span>
            </div>
            <CodeBlock code={accuracyCode} />
          </div>

          <div className="eval-card">
            <h3>Mean Squared Error (MSE)</h3>
            <p>For regression — measures prediction error. Lower is better.</p>
            <div className="mse-viz">
              <div className="mse-bar good" style={{ height: '30%' }} />
              <div className="mse-bar bad" style={{ height: '80%' }} />
              <span className="mse-label">Good vs Bad MSE</span>
            </div>
            <CodeBlock code={mseCode} />
          </div>

          <div className="eval-card full-width">
            <h3>Confusion Matrix</h3>
            <p>Detailed breakdown of classification results</p>
            <div className="cm-container">
              <table className="confusion-matrix">
                <thead>
                  <tr>
                    <th></th>
                    <th>Pred Yes</th>
                    <th>Pred No</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th>Actual Yes</th>
                    <td className="tp">TP <span>True Positive</span></td>
                    <td className="fn">FN <span>False Negative</span></td>
                  </tr>
                  <tr>
                    <th>Actual No</th>
                    <td className="fp">FP <span>False Positive</span></td>
                    <td className="tn">TN <span>True Negative</span></td>
                  </tr>
                </tbody>
              </table>
              <CodeBlock code={cmCode} />
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
