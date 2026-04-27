// form.js — логика страницы добавления забега

const SURVIVORS = [
  'Commando', 'Huntress', 'Bandit', 'MUL-T', 'Engineer',
  'Artificer', 'Mercenary', 'Rex', 'Loader', 'Acrid',
  'Captain', 'Railgunner', 'Void Fiend', 'Seeker', 'False Son', 'Chef'
];

const DIFFICULTIES = [
  'Drizzle', 'Rainstorm', 'Monsoon',
  'Eclipse 1', 'Eclipse 2', 'Eclipse 3', 'Eclipse 4',
  'Eclipse 5', 'Eclipse 6', 'Eclipse 7', 'Eclipse 8'
];

const STAGES = [
  'Distant Roost', 'Titanic Plains', 'Abandoned Aqueduct', 'Wetland Aspect',
  'Rallypoint Delta', 'Scorched Acres', 'Abyssal Depths', 'Siren\'s Call',
  'Sundered Grove', 'Sky Meadow', 'Commencement', 'A Moment, Fractured',
  'A Moment, Whole', 'Void Fields', 'Void Locus', 'The Planetarium'
];

document.addEventListener('DOMContentLoaded', function () {
  populateSurvivorSelect();
  populateDifficultySelect();
  populateStageSelect();
  setDefaultDate();
  setupForm();
});

function populateSurvivorSelect() {
  const select = document.getElementById('survivor');
  SURVIVORS.forEach(function (name) {
    const option = document.createElement('option');
    option.value = name;
    option.textContent = getSurvivorEmoji(name) + ' ' + name;
    select.appendChild(option);
  });
}

function populateDifficultySelect() {
  const select = document.getElementById('difficulty');
  DIFFICULTIES.forEach(function (diff) {
    const option = document.createElement('option');
    option.value = diff;
    option.textContent = diff;
    select.appendChild(option);
  });
}

function populateStageSelect() {
  const select = document.getElementById('stage');
  STAGES.forEach(function (stage) {
    const option = document.createElement('option');
    option.value = stage;
    option.textContent = stage;
    select.appendChild(option);
  });
}

function setDefaultDate() {
  const dateInput = document.getElementById('date');
  const today = new Date().toISOString().split('T')[0];
  dateInput.value = today;
}

function setupForm() {
  const form = document.getElementById('run-form');
  const cancelBtn = document.getElementById('cancel-btn');

  form.addEventListener('submit', handleSubmit);

  cancelBtn.addEventListener('click', function () {
    window.location.href = 'index.html';
  });
}

function validateForm(data) {
  if (!data.survivor) {
    alert('⚠️ Выберите выжившего!');
    return false;
  }
  if (!data.difficulty) {
    alert('⚠️ Выберите сложность!');
    return false;
  }
  if (!data.stage) {
    alert('⚠️ Выберите последнюю стадию!');
    return false;
  }
  if (!data.date) {
    alert('⚠️ Укажите дату забега!');
    return false;
  }
  return true;
}

function handleSubmit(event) {
  event.preventDefault();

  const data = {
    survivor: document.getElementById('survivor').value,
    difficulty: document.getElementById('difficulty').value,
    stage: document.getElementById('stage').value,
    date: document.getElementById('date').value,
    notes: document.getElementById('notes').value.trim(),
    completed: document.getElementById('completed').checked
  };

  if (!validateForm(data)) return;

  const run = {
    id: generateId(),
    survivor: data.survivor,
    difficulty: data.difficulty,
    stage: data.stage,
    date: data.date,
    notes: data.notes,
    completed: data.completed
  };

  addRun(run);
  window.location.href = 'index.html';
}
