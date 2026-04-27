// main.js — логика главной страницы

document.addEventListener('DOMContentLoaded', function () {
  renderRuns();
  setupFilters();
  updateCounters();
});

function renderRuns(filter) {
  const activeFilter = filter || getCurrentFilter();
  const container = document.getElementById('runs-container');
  let runs = getRuns();

  if (activeFilter === 'wins') {
    runs = runs.filter(function (r) { return r.completed; });
  } else if (activeFilter === 'losses') {
    runs = runs.filter(function (r) { return !r.completed; });
  }

  if (runs.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon">🌧️</div>
        <p class="empty-state__text">Забегов пока нет.</p>
        <a href="form.html" class="btn btn--primary">Добавить первый забег</a>
      </div>
    `;
    return;
  }

  container.innerHTML = runs.map(createRunCard).join('');
  attachCardEvents();
}

function createRunCard(run) {
  const diffClass = getDifficultyClass(run.difficulty);
  const outcomeLabel = getOutcomeLabel(run.completed);
  const emoji = getSurvivorEmoji(run.survivor);
  const checkedAttr = run.completed ? 'checked' : '';
  const cardModifier = run.completed ? 'card--won' : 'card--lost';

  return `
    <div class="card ${cardModifier}" data-id="${run.id}">
      <div class="card__header">
        <div class="card__survivor-info">
          <span class="card__emoji">${emoji}</span>
          <span class="card__survivor">${run.survivor}</span>
        </div>
        <span class="card__badge ${diffClass}">${run.difficulty}</span>
      </div>
      <div class="card__body">
        <div class="card__detail">
          <span class="card__detail-icon">📍</span>
          <span>Последняя стадия: <strong>${run.stage}</strong></span>
        </div>
        <div class="card__detail">
          <span class="card__detail-icon">📅</span>
          <span>${formatDate(run.date)}</span>
        </div>
        ${run.notes ? `<div class="card__notes"><span class="card__detail-icon">📝</span> ${run.notes}</div>` : ''}
      </div>
      <div class="card__footer">
        <label class="card__status-label">
          <input
            type="checkbox"
            class="status-checkbox"
            data-id="${run.id}"
            ${checkedAttr}
          >
          <span class="status-text">${outcomeLabel}</span>
        </label>
        <button class="btn btn--delete" data-id="${run.id}" title="Удалить забег">
          🗑 Удалить
        </button>
      </div>
    </div>
  `;
}

function attachCardEvents() {
  document.querySelectorAll('.btn--delete').forEach(function (btn) {
    btn.addEventListener('click', handleDelete);
  });
  document.querySelectorAll('.status-checkbox').forEach(function (cb) {
    cb.addEventListener('change', handleStatusChange);
  });
}

function handleDelete(event) {
  const id = event.currentTarget.dataset.id;
  if (confirm('Удалить этот забег? Действие необратимо.')) {
    deleteRun(id);
    renderRuns();
    updateCounters();
  }
}

function handleStatusChange(event) {
  const id = event.currentTarget.dataset.id;
  toggleRunStatus(id);
  renderRuns();
  updateCounters();
}

function setupFilters() {
  document.querySelectorAll('.filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter-btn').forEach(function (b) {
        b.classList.remove('active');
      });
      btn.classList.add('active');
      renderRuns(btn.dataset.filter);
    });
  });
}

function getCurrentFilter() {
  const activeBtn = document.querySelector('.filter-btn.active');
  return activeBtn ? activeBtn.dataset.filter : 'all';
}

function updateCounters() {
  const runs = getRuns();
  const wins = runs.filter(function (r) { return r.completed; }).length;
  const losses = runs.length - wins;

  const elTotal = document.getElementById('counter-total');
  const elWins = document.getElementById('counter-wins');
  const elLosses = document.getElementById('counter-losses');

  if (elTotal) elTotal.textContent = runs.length;
  if (elWins) elWins.textContent = wins;
  if (elLosses) elLosses.textContent = losses;
}
