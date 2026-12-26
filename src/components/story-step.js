/** Склеить фрагменты ленты: короткий контекст чата + новые сообщения шага */
export function chatMessages(...parts) {
  return parts.flat().filter(Boolean);
}

/**
 * Нажатие inline-кнопки на доске: не пузырь пользователя, а подсветка на клавиатуре
 * (см. resolveStoryMessages в TelegramScreen.jsx).
 */
export function tapButton(label, _time) {
  return { tap: label };
}