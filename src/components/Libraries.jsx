import { AnimatedSection } from './AnimatedSection';
import { CodeBlock } from './CodeBlock';
import { libraries } from '../data/mlContent';

const numpyCode = `import numpy as np

arr = np.array([1, 2, 3, 4])
print(arr)
print(arr.mean())   # 2.5
print(arr.max())    # 4
print(arr.min())    # 1`;

const pandasCode = `import pandas as pd

data = {
    "Age": [20, 25, 30],
    "Salary": [20000, 30000, 40000]
}
df = pd.DataFrame(data)
print(df)`;

const splitCode = `from sklearn.model_selection import train_test_split

X = [[1],[2],[3],[4],[5]]
y = [10, 20, 30, 40, 50]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)`;

export function Libraries() {
  return (
    <>
      <AnimatedSection>
        <div id="libraries" className="section">
          <h2 className="section-title">Python Libraries for ML</h2>
          <p className="section-desc">Essential tools in every data scientist&apos;s toolkit</p>

          <div className="library-grid">
            {libraries.map((lib, i) => (
              <div key={lib.name} className="library-card" style={{ '--i': i }}>
                <span className="lib-icon">{lib.icon}</span>
                <h3>{lib.name}</h3>
                <p>{lib.purpose}</p>
              </div>
            ))}
          </div>

          <div className="install-box">
            <span className="install-label">Install all essentials:</span>
            <code>pip install numpy pandas matplotlib scikit-learn</code>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={100}>
        <div className="section data-libs">
          <div className="two-col">
            <div>
              <h3 className="sub-title">NumPy Basics</h3>
              <CodeBlock code={numpyCode} />
              <div className="method-chips">
                {['np.array()', 'np.mean()', 'np.max()', 'np.min()', 'np.sum()', 'np.sqrt()', 'np.random.rand()'].map((m) => (
                  <span key={m} className="method-chip">{m}</span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="sub-title">Pandas Basics</h3>
              <CodeBlock code={pandasCode} />
              <div className="method-chips">
                {['head()', 'tail()', 'info()', 'describe()', 'shape', 'columns', 'isnull()', 'drop()', 'fillna()'].map((m) => (
                  <span key={m} className="method-chip">{m}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="split-section">
            <h3 className="sub-title">Splitting Data — Train vs Test</h3>
            <p>Training data teaches the model. Testing data checks accuracy.</p>
            <CodeBlock code={splitCode} />
            <div className="param-table">
              <div className="param-row">
                <span className="param-name">test_size</span>
                <span className="param-desc">Test percentage (e.g. 0.2 = 20%)</span>
              </div>
              <div className="param-row">
                <span className="param-name">random_state</span>
                <span className="param-desc">Fixed random split for reproducibility</span>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
