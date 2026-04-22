const APP_KEY = 'ledgerwood-app-state';

export function loadState() {
  try {
    const raw = localStorage.getItem(APP_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveState(state) {
  localStorage.setItem(APP_KEY, JSON.stringify(state));
}
