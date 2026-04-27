
function generateId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function formatDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
}

function getDifficultyClass(difficulty) {
  if (difficulty === 'Drizzle') return 'diff--drizzle';
  if (difficulty === 'Rainstorm') return 'diff--rainstorm';
  if (difficulty === 'Monsoon') return 'diff--monsoon';
  if (difficulty.startsWith('Eclipse')) return 'diff--eclipse';
  return '';
}

function getOutcomeLabel(completed) {
  return completed ? '🏆 Победа' : '💀 Поражение';
}

function getSurvivorEmoji(survivor) {
  const map = {
    'Commando': '🔫',
    'Huntress': '🏹',
    'Bandit': '🎩',
    'MUL-T': '🔧',
    'Engineer': '🛡️',
    'Artificer': '💥',
    'Mercenary': '⚔️',
    'Rex': '🌿',
    'Loader': '🦾',
    'Acrid': '☠️',
    'Captain': '🚀',
    'Railgunner': '🎯',
    'Void Fiend': '🌀',
    'Seeker': '🌙',
    'False Son': '👁️',
    'Chef': '🍳'
  };
  return map[survivor] || '❓';
}
