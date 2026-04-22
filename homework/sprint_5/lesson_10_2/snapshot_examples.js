// Небольшой модуль c функциями для демонстрации snapshot-тестов
// Все функции синхронные, чтобы акцент был на снимках вывода

// Форматирование даты в ISO (yyyy-mm-dd)
export function formatDate(date) {
  const d = new Date(date);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

// Простой "бейдж" (строка с HTML), удобно проверять toMatchInlineSnapshot
export function renderBadge(text, type = 'info') {
  const safeText = String(text);
  const cls = `badge badge--${type}`;
  return `<span class="${cls}">${safeText}</span>`;
}

// Конструктор пользователя с динамическими полями (покажем property matchers)
export function buildUser(name) {
  return {
    id: Math.floor(Math.random() * 100000), // динамика
    name,
    createdAt: new Date(), // динамика
    meta: {
      role: 'customer',
      tags: ['beta', 'email-confirmed'],
    },
  };
}

// Рендер списка в виде многострочной строки
export function renderList(items) {
  const lines = items.map((it, i) => `${i + 1}. ${it}`);
  return ['List:', ...lines].join('\n');
}

// Карточка пользователя (многострочный вывод, стабилен для снапшота)
export function renderCard(user) {
  const header = `User: ${user.name} (id: ${user.id})`;
  const created =
    user.createdAt instanceof Date ? user.createdAt.toISOString() : String(user.createdAt);
  const body = JSON.stringify(
    {
      id: user.id,
      name: user.name,
      createdAt: created,
      role: user?.meta?.role ?? 'unknown',
      tags: user?.meta?.tags ?? [],
    },
    null,
    2,
  );
  return `${header}\n${body}`;
}
