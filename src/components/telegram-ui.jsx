export function BubbleIn({ children, time = '12:00' }) {
  return (
    <div className="bubble in">
      {children}
      <span className="time">{time}</span>
    </div>
  );
}

export function BubbleOut({ children, time = '12:01' }) {
  return (
    <div className="bubble out">
      {children}
      <span className="time">{time}</span>
    </div>
  );
}

export function InlineKeyboard({ rows }) {
  return (
    <div className="tg-keyboard">
      {rows.map((row, i) => (
        <div className="kb-row" key={i}>
          {row.map((label, j) => (
            <button type="button" className="kb-btn" key={j}>
              {label}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

export function PrimaryKeyboard({ rows }) {
  return (
    <div className="tg-keyboard">
      {rows.map((row, i) => (
        <div className="kb-row" key={i}>
          {row.map((label, j) => (
            <button
              type="button"
              className={`kb-btn${j === 0 && row.length === 1 ? ' primary' : ''}`}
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
