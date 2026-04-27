// storage.js — функции для работы с localStorage

const STORAGE_KEY = 'ror2_runs';

function getRuns() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

function saveRuns(runs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(runs));
}

function addRun(run) {
  const runs = getRuns();
  runs.unshift(run);
  saveRuns(runs);
}

function deleteRun(id) {
  const runs = getRuns().filter(function(r) {
    return r.id !== id;
  });
  saveRuns(runs);
}

function toggleRunStatus(id) {
  const runs = getRuns();
  const run = runs.find(function(r) {
    return r.id === id;
  });
  if (run) {
    run.completed = !run.completed;
    saveRuns(runs);
  }
}
