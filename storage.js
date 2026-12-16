/*
 * storage.js — Persistence module (Feature 5)
 *
 * In ES modules, `export` exposes functions/values so another module (app.js)
 * can `import` them. Unlike Python, files don't auto-export top-level names;
 * anything without `export` stays private to this file.
 */

// TODO (Feature 5): Define a constant key name (e.g., STORAGE_KEY) for localStorage.

export function loadExpenses() {
  // TODO (Feature 5): Read the JSON string from localStorage using the key.
  // Use nullish coalescing (??) and try/catch with JSON.parse() so missing
  // or corrupted data safely returns an empty array [].
}

export function saveExpenses(expenses) {
  // TODO (Feature 5): Convert the expenses array with JSON.stringify()
  // and store it in localStorage inside a try/catch block.
}
