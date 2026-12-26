import {
  ABOUT_EXAMPLE_TEXTS,
  ABOUT_GIF_STEP_SEC,
  BENEFIT_CASES,
  BENEFIT_GIF_STEP_SEC,
  BENEFIT_LEAD,
  HOW_GIF_EYEBROW,
  HOW_GIF_STEP_SEC,
  HOW_GIF_STEPS,
} from '../screens/onboarding-shared.js';

export function BubbleIn({ children, time = '12:00', footer = null, media = null }) {
  return (
    <div className="msg-in-wrap">
      <div className={`bubble in${media ? ' bubble--media' : ''}`}>
        {media ? (
          <div className="bubble-media">{media}</div>
        ) : (
          <div className="bubble-row">
            <div className="bubble-text">{children}</div>
            <span className="time">{time}</span>
          </div>
        )}
        {media ? <span className="time time--media">{time}</span> : null}
      </div>
      {footer}
    </div>
  );
}

/** Плейсхолдер под onboarding-гифку (sendAnimation) */
export function BubbleAnimation({ time = '12:00', variant = 'how' }) {
  const media =
    variant === 'benefits' ? (
      <BenefitsGifPlaceholder />
    ) : variant === 'about-examples' ? (
      <AboutExamplesGifPlaceholder />
    ) : (
      <HowGifPlaceholder />
    );

  return <BubbleIn time={time} media={media} />;
}

function HowGifPlaceholder() {
  const [step1, step2, step3] = HOW_GIF_STEPS;
  const howCycleSec = HOW_GIF_STEP_SEC * 3;
  const howStyle = {
    '--how-cycle': `${howCycleSec}s`,
    '--how-step': `${HOW_GIF_STEP_SEC}s`,
  };

  return (
    <div className="tg-animation tg-animation--how" style={howStyle} aria-hidden>
      <div className="tg-animation-shine" />
      <p className="tg-gif-eyebrow">{HOW_GIF_EYEBROW}</p>
      <div className="tg-gif-story tg-gif-story--how">
        <div className="tg-gif-frame tg-gif-frame--1">
          <div className="tg-how-card">
            <p className="tg-how-card-title">1 · {step1.label}</p>
            <div className="tg-how-bubbles">
              <span className="tg-how-bubble tg-how-bubble--in">Коротко о себе?</span>
              <span className="tg-how-bubble tg-how-bubble--out">Продакт, финтех</span>
            </div>
            <p className="tg-how-card-foot">{step1.hint}</p>
          </div>
        </div>

        <div className="tg-gif-frame tg-gif-frame--2">
          <div className="tg-how-card">
            <p className="tg-how-card-title">2 · {step2.label}</p>
            <div className="tg-how-chain" aria-hidden>
              <span className="tg-how-pill">Марина</span>
              <span className="tg-how-chain-line" />
              <span className="tg-how-pill tg-how-pill--you">ты</span>
              <span className="tg-how-chain-line" />
              <span className="tg-how-pill">Олег</span>
            </div>
            <p className="tg-how-card-foot">{step2.hint}</p>
          </div>
        </div>

        <div className="tg-gif-frame tg-gif-frame--3">
          <div className="tg-how-card">
            <p className="tg-how-card-title">3 · {step3.label}</p>
            <div className="tg-how-search">
              <div className="tg-how-search-row">
                <span className="tg-how-lbl">Запрос</span>
                <span className="tg-how-val">бэкенд Go, highload</span>
              </div>
              <div className="tg-how-search-arrow" aria-hidden>
                ↓
              </div>
              <div className="tg-how-search-row">
                <span className="tg-how-lbl">Нашли</span>
                <span className="tg-how-val tg-how-val--strong">Алексей К.</span>
              </div>
              <div className="tg-how-search-row tg-how-search-row--path">
                <span className="tg-how-lbl">Путь</span>
                <span className="tg-how-path">ты → Марина → Алексей</span>
              </div>
              <p className="tg-how-search-action">Сначала пишешь Марине в Telegram</p>
            </div>
            <p className="tg-how-card-foot">{step3.hint}</p>
          </div>
        </div>
      </div>
      <ul className="tg-gif-steps">
        <li className="tg-gif-step tg-gif-step--1">
          <span>1</span> {step1.label}
        </li>
        <li className="tg-gif-step tg-gif-step--2">
          <span>2</span> {step2.label}
        </li>
        <li className="tg-gif-step tg-gif-step--3">
          <span>3</span> {step3.label}
        </li>
      </ul>
    </div>
  );
}

function AboutExamplesGifPlaceholder() {
  const cycleSec = ABOUT_EXAMPLE_TEXTS.length * ABOUT_GIF_STEP_SEC;
  const style = {
    '--about-cycle': `${cycleSec}s`,
    '--about-step': `${ABOUT_GIF_STEP_SEC}s`,
  };

  return (
    <div className="tg-animation tg-animation--about-examples" style={style} aria-hidden>
      <div className="tg-animation-shine" />
      <div className="tg-gif-about-examples-stage">
        {ABOUT_EXAMPLE_TEXTS.map((line, i) => (
          <p
            key={line}
            className="tg-gif-about-sample"
            style={{ animationDelay: `${i * ABOUT_GIF_STEP_SEC}s` }}
          >
            {line}
          </p>
        ))}
      </div>
      <div className="tg-gif-about-examples-dots">
        {ABOUT_EXAMPLE_TEXTS.map((line, i) => (
          <span
            key={line}
            className="tg-gif-about-examples-dot"
            style={{ animationDelay: `${i * ABOUT_GIF_STEP_SEC}s` }}
          />
        ))}
      </div>
    </div>
  );
}

function BenefitsGifPlaceholder() {
  const cycleSec = BENEFIT_CASES.length * BENEFIT_GIF_STEP_SEC;
  const style = {
    '--benefit-cycle': `${cycleSec}s`,
    '--benefit-step': `${BENEFIT_GIF_STEP_SEC}s`,
    '--benefit-slot': `${100 / BENEFIT_CASES.length}%`,
  };

  return (
    <div className="tg-animation tg-animation--benefits" style={style} aria-hidden>
      <div className="tg-animation-shine" />
      <p className="tg-gif-benefit-lead">{BENEFIT_LEAD}</p>
      <div className="tg-gif-benefit-copy">
        {BENEFIT_CASES.map((line, i) => (
          <p
            key={line}
            className="tg-gif-benefit-line"
            style={{ animationDelay: `${i * BENEFIT_GIF_STEP_SEC}s` }}
          >
            {line}
          </p>
        ))}
      </div>
      <div className="tg-gif-benefit-dots">
        {BENEFIT_CASES.map((line, i) => (
          <span
            key={line}
            className="tg-gif-benefit-dot"
            style={{ animationDelay: `${i * BENEFIT_GIF_STEP_SEC}s` }}
          />
        ))}
      </div>
    </div>
  );
}

export function BubbleOut({ children, time = '12:01' }) {
  return (
    <div className="msg-out-wrap">
      <div className="bubble out">
        <div className="bubble-row">
          <div className="bubble-text">{children}</div>
          <span className="time">
            {time}
            <span className="checks" aria-hidden>
              {' '}
              ✓✓
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

export function InlineKeyboard({ rows, pressed = null, stale = false }) {
  return (
    <div className={`inline-kb${stale ? ' inline-kb--stale' : ''}`}>
      {rows.map((row, i) => (
        <div className="inline-kb-row" key={i}>
          {row.map((label, j) => (
            <button
              type="button"
              className={`inline-kb-btn${pressed === label ? ' inline-kb-btn--pressed' : ''}`}
              key={j}
            >
              {label}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}