// stats.js — логика страницы статистики

document.addEventListener('DOMContentLoaded', function () {
  const runs = getRuns();

  if (runs.length === 0) {
    document.getElementById('stats-main').innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon">📊</div>
        <p class="empty-state__text">Нет данных для статистики. Добавьте несколько забегов!</p>
        <a href="form.html" class="btn btn--primary">Добавить забег</a>
      </div>
    `;
    return;
  }

  renderOverallStats(runs);
  renderSurvivorStats(runs);
  renderDifficultyStats(runs);
  renderRecentRuns(runs);
});

function renderOverallStats(runs) {
  const total = runs.length;
  const wins = runs.filter(function (r) { return r.completed; }).length;
  const losses = total - wins;
  const winRate = total > 0 ? Math.round((wins / total) * 100) : 0;

  document.getElementById('stat-total').textContent = total;
  document.getElementById('stat-wins').textContent = wins;
  document.getElementById('stat-losses').textContent = losses;
  document.getElementById('stat-rate').textContent = winRate + '%';
}

function renderSurvivorStats(runs) {
  const map = {};

  runs.forEach(function (run) {
    if (!map[run.survivor]) {
      map[run.survivor] = { total: 0, wins: 0 };
    }
    map[run.survivor].total++;
    if (run.completed) map[run.survivor].wins++;
  });

  const sorted = Object.entries(map).sort(function (a, b) {
    return b[1].total - a[1].total;
  });

  const container = document.getElementById('survivor-stats');
  container.innerHTML = sorted.map(function (entry) {
    const name = entry[0];
    const data = entry[1];
    const rate = Math.round((data.wins / data.total) * 100);
    const emoji = getSurvivorEmoji(name);

    return `
      <div class="stat-row">
        <div class="stat-row__info">
          <span class="stat-row__name">${emoji} ${name}</span>
          <span class="stat-row__value">${data.total} забегов · ${data.wins} побед · ${rate}%</span>
        </div>
        <div class="stat-bar">
          <div class="stat-bar__fill" style="width: ${rate}%"></div>
        </div>
      </div>
    `;
  }).join('');
}

function renderDifficultyStats(runs) {
  const map = {};

  runs.forEach(function (run) {
    const diff = run.difficulty.startsWith('Eclipse') ? 'Eclipse' : run.difficulty;
    if (!map[diff]) map[diff] = { total: 0, wins: 0 };
    map[diff].total++;
    if (run.completed) map[diff].wins++;
  });

  const order = ['Drizzle', 'Rainstorm', 'Monsoon', 'Eclipse'];
  const sorted = order.filter(function (d) { return map[d]; }).map(function (d) {
    return [d, map[d]];
  });

  const container = document.getElementById('difficulty-stats');
  container.innerHTML = sorted.map(function (entry) {
    const diff = entry[0];
    const data = entry[1];
    const rate = Math.round((data.wins / data.total) * 100);
    const diffClass = getDifficultyClass(diff);

    return `
      <div class="stat-row">
        <div class="stat-row__info">
          <span class="card__badge ${diffClass}">${diff}</span>
          <span class="stat-row__value">${data.total} забегов · ${data.wins} побед · ${rate}%</span>
        </div>
        <div class="stat-bar">
          <div class="stat-bar__fill stat-bar__fill--${diff.toLowerCase()}" style="width: ${rate}%"></div>
        </div>
      </div>
    `;
  }).join('');
}

function renderRecentRuns(runs) {
  const recent = runs.slice(0, 5);
  const container = document.getElementById('recent-runs');

  container.innerHTML = recent.map(function (run) {
    const emoji = getSurvivorEmoji(run.survivor);
    const diffClass = getDifficultyClass(run.difficulty);
    const outcomeIcon = run.completed ? '🏆' : '💀';

    return `
      <div class="recent-run">
        <span class="recent-run__outcome">${outcomeIcon}</span>
        <span class="recent-run__survivor">${emoji} ${run.survivor}</span>
        <span class="card__badge ${diffClass}">${run.difficulty}</span>
        <span class="recent-run__stage">${run.stage}</span>
        <span class="recent-run__date">${formatDate(run.date)}</span>
      </div>
    `;
  }).join('');
}
