import { AnimatedSection } from './AnimatedSection';
import { terminology } from '../data/mlContent';

export function Terminology() {
  return (
    <AnimatedSection>
      <div id="terminology" className="section">
        <h2 className="section-title">Basic ML Terminology</h2>
        <p className="section-desc">Key terms every ML student must know</p>

        <div className="term-grid">
          {terminology.map((item, i) => (
            <div
              key={item.term}
              className="term-card"
              style={{ '--i': i }}
            >
              <span className="term-name">{item.term}</span>
              <span className="term-meaning">{item.meaning}</span>
            </div>
          ))}
        </div>

        <div className="example-table-wrap">
          <h3>Example: House Price Data</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Area (sqft) — Feature</th>
                <th>Price — Target</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1000</td><td>50L</td></tr>
              <tr><td>1200</td><td>60L</td></tr>
              <tr><td>1500</td><td>75L</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </AnimatedSection>
  );
}
