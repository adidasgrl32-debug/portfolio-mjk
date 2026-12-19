import { useState } from 'react';
import './HeroVisual.css';

export default function HeroVisual() {
  const [activeTab, setActiveTab] = useState('about');
  const [accentTheme, setAccentTheme] = useState('blue');

  const themes = {
    blue: '#2563eb',
    sky: '#0284c7',
    slate: '#334155',
  };

  const currentAccent = themes[accentTheme];

  return (
    <div className="hero-visual-wrapper">
      <div className="code-card" style={{ '--accent': currentAccent }}>
        <div className="card-header">
          <div className="window-dots">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green" />
          </div>

          <div className="card-tabs">
            <button
              type="button"
              className={activeTab === 'about' ? 'tab active' : 'tab'}
              onClick={() => setActiveTab('about')}
            >
              melissa.ts
            </button>
            <button
              type="button"
              className={activeTab === 'stack' ? 'tab active' : 'tab'}
              onClick={() => setActiveTab('stack')}
            >
              stack.json
            </button>
          </div>
        </div>

        <div className="card-body">
          {activeTab === 'about' ? (
            <pre className="code-block">
              <code>
                <span className="kw">const</span> <span className="var">engineer</span> = {'{\n'}
                {'  '}name: <span className="str">'Melissa'</span>,{'\n'}
                {'  '}role: <span className="str">'Frontend Engineer'</span>,{'\n'}
                {'  '}location: <span className="str">'Mesa, AZ'</span>,{'\n'}
                {'  '}focus: <span className="str">'Effortless UX'</span>,{'\n'}
                {'  '}available: <span className="bool">true</span>{'\n'}
                {'};'}
              </code>
            </pre>
          ) : (
            <pre className="code-block">
              <code>
                {'{\n'}
                {'  '}<span className="prop">"frontend"</span>: [<span className="str">"React"</span>, <span className="str">"Next.js"</span>, <span className="str">"TypeScript"</span>, <span className="str">"JavaScript"</span>],{'\n'}
                {'  '}<span className="prop">"styling"</span>: [<span className="str">"Tailwind CSS"</span>, <span className="str">"CSS3"</span>],{'\n'}
                {'  '}<span className="prop">"backend"</span>: [<span className="str">"Node.js"</span>, <span className="str">"PostgreSQL"</span>, <span className="str">"Python"</span>]{'\n'}
                {'}'}
              </code>
            </pre>
          )}
        </div>

        <div className="card-footer">
          <span className="footer-label">Interactive Accent:</span>
          <div className="theme-swatches">
            {Object.keys(themes).map((key) => (
              <button
                key={key}
                type="button"
                aria-label={`Switch accent to ${key}`}
                className={accentTheme === key ? 'swatch active' : 'swatch'}
                style={{ backgroundColor: themes[key] }}
                onClick={() => setAccentTheme(key)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="floating-badge">
        <span className="pulse-dot" />
        <span>Open to Frontend Roles</span>
      </div>
    </div>
  );
}

