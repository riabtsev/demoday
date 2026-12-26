import { Fragment } from 'react';
import { TelegramPreview } from './components/TelegramPreview.jsx';
import { scenarios } from './scenarios/index.js';

function FlowConnector() {
  return (
    <div className="flow-connector" aria-hidden>
      <svg className="flow-arrow-svg" viewBox="0 0 40 24" width="40" height="24">
        <line x1="2" y1="12" x2="28" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M24 6 L34 12 L24 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function FlowScreen({ mod, step }) {
  const { meta, Screen } = mod;
  const mode = meta.clientMode ?? 'chat';

  return (
    <figure className="flow-screen">
      <div className="flow-step-label">{step}</div>
      <TelegramPreview mode={mode} scrollKey={meta.id}>
        <Screen />
      </TelegramPreview>
      <figcaption>{meta.title}</figcaption>
    </figure>
  );
}

export default function App() {
  return (
    <div className="board">
      {scenarios.map((sc, branchIndex) => (
        <section className="flow-branch" key={sc.id}>
          <header className="flow-branch-header">
            <span className="flow-branch-index">{branchIndex + 1}</span>
            <h2 className="flow-branch-title">{sc.title}</h2>
          </header>
          <div className="flow-track">
            <div className="flow-row">
              {sc.screens.map((mod, i) => (
                <Fragment key={mod.meta.id}>
                  {i > 0 ? <FlowConnector /> : null}
                  <FlowScreen mod={mod} step={i + 1} />
                </Fragment>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}