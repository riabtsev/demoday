import { useCallback, useEffect, useMemo, useState } from 'react';
import { TelegramPreview } from './components/TelegramPreview.jsx';
import { groupByScenario, states } from './states/index.js';

export default function App() {
  const [index, setIndex] = useState(0);

  const current = states[index];
  const meta = current.meta;
  const Screen = current.Screen;

  const go = useCallback((next) => {
    setIndex((i) => Math.min(states.length - 1, Math.max(0, i + next)));
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);

  const scenarioGroups = useMemo(() => groupByScenario(states), []);

  return (
    <div className="app">
      <aside className="panel">
        <div className="panel-header">Сценарии · стейты</div>
        {scenarioGroups.map(([scenario, mods]) => (
          <div className="scenario-block" key={scenario}>
            <div className="scenario-title">{scenario}</div>
            <ul className="state-list">
              {mods.map((mod) => {
                const idx = states.indexOf(mod);
                const active = idx === index;
                return (
                  <li className="state-item" key={mod.meta.id}>
                    <button
                      type="button"
                      className={`state-btn${active ? ' active' : ''}`}
                      onClick={() => setIndex(idx)}
                    >
                      {mod.meta.title}
                      <span className="id">{mod.meta.id}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </aside>

      <main className="center">
        <div className="nav-bar">
          <button type="button" onClick={() => go(-1)} disabled={index === 0}>
            ← Назад
          </button>
          <span className="counter">
            {index + 1} / {states.length}
          </span>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={index === states.length - 1}
          >
            Далее →
          </button>
        </div>
        <TelegramPreview>
          <Screen />
        </TelegramPreview>
      </main>

      <aside className="panel notes-panel">
        <div className="panel-header">Заметки сценария</div>
        <span className="scenario-tag">{meta.scenario}</span>
        <h2>{meta.title}</h2>
        <div className="meta-id">{meta.id}</div>
        <h3>PRD / UX</h3>
        <p>{meta.notes}</p>
      </aside>
    </div>
  );
}