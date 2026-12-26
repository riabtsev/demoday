import { TgBlockquote, TgTime } from './telegram-format.jsx';

export { TgBlockquote } from './telegram-format.jsx';

export function SearchPersonCard({
  name,
  badge,
  why,
  paths = [],
  updatedLabel = null,
  expandableWhy = false,
}) {
  const whyBlock =
    expandableWhy && why.length > 72 ? (
      <TgBlockquote expandable>{why}</TgBlockquote>
    ) : (
      why
    );

  return (
    <>
      <b>{name}</b>
      {badge ? <i>{badge}</i> : null}
      {why ? (
        <>
          {'\n\n'}
          {whyBlock}
        </>
      ) : null}
      {paths.length > 0 ? (
        <TgBlockquote>
          {paths.map((path, index) => (
            <span key={path}>
              {index > 0 ? '\n' : null}
              Ты → {path}
            </span>
          ))}
        </TgBlockquote>
      ) : null}
      {updatedLabel ? (
        <>
          {'\n'}
          <i>Обновлено </i>
          <TgTime>{updatedLabel}</TgTime>
        </>
      ) : null}
    </>
  );
}