export function SearchPersonCard({ name, badge, why, paths = [], updated = null }) {
  return (
    <>
      <strong>{name}</strong>
      {badge ? (
        <>
          {' '}
          <span className="search-card-badge">{badge}</span>
        </>
      ) : null}
      <br />
      <br />
      {why}
      {paths.map((path) => (
        <div className="search-path" key={path}>
          Ты → {path}
        </div>
      ))}
      {updated ? <div className="search-meta">Обновлено {updated}</div> : null}
    </>
  );
}