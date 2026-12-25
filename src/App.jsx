import { TelegramPreview } from './components/TelegramPreview.jsx';
import { scenarios } from './scenarios/index.js';

function ScreenCard({ step, mod }) {
  const { meta, Screen } = mod;
  return (
    <article className="screen-card" id={meta.id}>
      <header className="screen-card-header">
        <span className="step-num">Шаг {step}</span>
        <h2>{meta.title}</h2>
        <code className="screen-id">{meta.id}</code>
      </header>
      {meta.notes ? <p className="screen-notes">{meta.notes}</p> : null}
      <TelegramPreview>
        <Screen />
      </TelegramPreview>
    </article>
  );
}

export default function App() {
  let globalStep = 0;

  return (
    <div className="storyboard">
      <aside className="toc">
        <div className="toc-title">Сценарии</div>
        {scenarios.map((sc) => (
          <div className="toc-scenario" key={sc.id}>
            <a className="toc-scenario-link" href={`#scenario-${sc.id}`}>
              {sc.title}
            </a>
            <ul>
              {sc.screens.map((mod) => (
                <li key={mod.meta.id}>
                  <a href={`#${mod.meta.id}`}>{mod.meta.title}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </aside>

      <main className="storyboard-main">
        <header className="board-header">
          <h1>Социальный граф · prototype_64:04</h1>
          <p>Моки экранов Telegram — скролл сверху вниз, как снимки подряд.</p>
        </header>

        {scenarios.map((sc) => (
          <section className="scenario-section" key={sc.id} id={`scenario-${sc.id}`}>
            <h2 className="scenario-heading">{sc.title}</h2>
            <div className="screen-stack">
              {sc.screens.map((mod) => {
                globalStep += 1;
                const step = globalStep;
                return <ScreenCard key={mod.meta.id} step={step} mod={mod} />;
              })}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}