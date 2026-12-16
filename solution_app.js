/*
 * solution_app.js — Complete Reference Solution (Features 1–8)
 *
 * NOTE ON MODULES (Feature 5):
 * In your exercise, loadExpenses() and saveExpenses() live in storage.js
 * and app.js imports them with:
 *   import { loadExpenses, saveExpenses } from './storage.js';
 * Both exported functions are included here so this single file contains
 * the complete answered solution and can also run standalone as a module.
 */

// ============================================================================
// Feature 5: Persistence helpers (normally in storage.js)
// ============================================================================

const STORAGE_KEY = 'expense-tracker-expenses';

// `export` exposes this function to other ES modules (nothing is auto-exported like in Python).
export function loadExpenses() {
  try {
    // localStorage.getItem returns `null` when missing; `??` falls back ONLY on null/undefined
    // (unlike `||`, which would also fall back on "" or 0).
    const raw = localStorage.getItem(STORAGE_KEY) ?? '[]';
    const parsed = JSON.parse(raw);

    // Guard against corrupted/non-array JSON stored under the same key.
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to load expenses from localStorage:', error);
    return [];
  }
}

export function saveExpenses(expenses) {
  try {
    // localStorage only stores strings (like a string->string map), so serialize with JSON.
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch (error) {
    console.error('Failed to save expenses to localStorage:', error);
  }
}

// ============================================================================
// Application State & DOM References (Features 1–8)
// ============================================================================

// `let` allows reassignment (e.g. `expenses = [...]`); `const` only locks the binding,
// NOT the contents inside an array/object (different from C++ `const` on values).
let expenses = [];
let selectedCategory = 'all';
let sortOrder = 'none';

const expenseForm = document.querySelector('#expense-form');
const titleInput = document.querySelector('#title-input');
const amountInput = document.querySelector('#amount-input');
const categoryInput = document.querySelector('#category-input');
const formError = document.querySelector('#form-error');
const totalAmountEl = document.querySelector('#total-amount');
const categoryTotalsEl = document.querySelector('#category-totals');
const filterCategorySelect = document.querySelector('#filter-category');
const sortAmountSelect = document.querySelector('#sort-amount');
const emptyMessage = document.querySelector('#empty-message');
const expenseList = document.querySelector('#expense-list');

// Escape user-entered text before inserting via innerHTML to prevent XSS injection.
function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// ============================================================================
// Feature 1: Add an Expense + Validation
// ============================================================================

function handleAddExpense(event) {
  // Forms reload the page by default on submit; stop that so JS state survives.
  event.preventDefault();

  const title = titleInput.value.trim();
  // <input>.value is always a string. Number("") is 0 and Number("abc") is NaN
  // (unlike Python float("") which throws ValueError).
  const amount = Number(amountInput.value);
  const category = categoryInput.value;

  if (!title) {
    formError.textContent = 'Please enter an expense title.';
    titleInput.focus();
    return;
  }

  // Common JS mistake: `amount === NaN` is ALWAYS false; always use Number.isNaN().
  if (Number.isNaN(amount) || amount <= 0) {
    formError.textContent = 'Please enter an amount greater than 0.';
    amountInput.focus();
    return;
  }

  formError.textContent = '';

  const newExpense = {
    id: crypto.randomUUID(),
    title,
    amount,
    category,
  };

  // Spread creates a new array instead of mutating in place (similar to [*expenses, newExpense] in Python).
  expenses = [...expenses, newExpense];

  expenseForm.reset();
  titleInput.focus();
  renderApp();
}

// ============================================================================
// Features 6 & 7: Filter by Category + Sort by Amount
// ============================================================================

function getVisibleExpenses() {
  const filtered =
    selectedCategory === 'all'
      ? expenses
      : expenses.filter((expense) => expense.category === selectedCategory);

  // Use toSorted() instead of sort():
  // - sort() mutates the array in place (like Python list.sort()), AND without a comparator
  //   it sorts numbers alphabetically ("10" before "2"!).
  // - toSorted() returns a sorted copy (like Python sorted()).
  if (sortOrder === 'asc') {
    return filtered.toSorted((a, b) => a.amount - b.amount);
  }
  if (sortOrder === 'desc') {
    return filtered.toSorted((a, b) => b.amount - a.amount);
  }

  return filtered;
}

// ============================================================================
// Feature 2: Render Expense List + Empty Message
// ============================================================================

function renderExpenses() {
  const visibleExpenses = getVisibleExpenses();

  emptyMessage.hidden = visibleExpenses.length > 0;
  if (visibleExpenses.length === 0) {
    emptyMessage.textContent =
      expenses.length === 0
        ? 'No expenses yet. Add one above!'
        : 'No expenses match the selected category.';
  }

  // Destructure each object inside map() and join HTML strings generated via template literals.
  expenseList.innerHTML = visibleExpenses
    .map(
      ({ id, title, amount, category }) => `
        <li class="expense-item">
          <div class="expense-info">
            <span class="expense-title">${escapeHtml(title)}</span>
            <span class="expense-category">${escapeHtml(category)}</span>
          </div>
          <div class="expense-actions">
            <span class="expense-amount">$${amount.toFixed(2)}</span>
            <button type="button" class="delete-btn" data-id="${escapeHtml(id)}">
              Delete
            </button>
          </div>
        </li>
      `
    )
    .join('');
}

// ============================================================================
// Feature 3: Delete Expense with Event Delegation + Confirmation
// ============================================================================

function handleDeleteExpense(event) {
  // Event delegation: one listener on #expense-list handles clicks on dynamically rendered buttons.
  const deleteBtn = event.target.closest('.delete-btn');

  // Optional chaining (?.) safely returns undefined instead of throwing if deleteBtn is null.
  const id = deleteBtn?.dataset.id;
  if (!id) return;

  const expenseToDelete = expenses.find((expense) => expense.id === id);
  if (!expenseToDelete) return;

  const confirmed = window.confirm(`Delete "${expenseToDelete.title}"?`);
  if (!confirmed) return;

  expenses = expenses.filter((expense) => expense.id !== id);
  renderApp();
}

// ============================================================================
// Feature 4: Total Amount
// ============================================================================

function renderTotal() {
  // Totals currently visible (filtered) expenses; swap to `expenses` for an all-category grand total.
  const visibleExpenses = getVisibleExpenses();

  // Always pass initial value `0` to reduce(); otherwise an empty array throws a TypeError.
  const total = visibleExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  totalAmountEl.textContent = `$${total.toFixed(2)}`;
}

// ============================================================================
// Features 6 & 7: Filter and Sort Handlers
// ============================================================================

function handleFilterChange(event) {
  selectedCategory = event.target.value;
  renderApp();
}

function handleSortChange(event) {
  sortOrder = event.target.value;
  renderApp();
}

// ============================================================================
// Feature 8: Per-Category Totals
// ============================================================================

function renderCategoryTotals() {
  // Build a { Category: sum } dictionary. `?? 0` initializes missing categories cleanly.
  const totalsByCategory = expenses.reduce((acc, { category, amount }) => {
    acc[category] = (acc[category] ?? 0) + amount;
    return acc;
  }, {});

  const entries = Object.entries(totalsByCategory);

  if (entries.length === 0) {
    categoryTotalsEl.innerHTML =
      '<li class="category-total-item">No expenses yet</li>';
    return;
  }

  // Destructure [category, total] from each [key, value] pair returned by Object.entries().
  categoryTotalsEl.innerHTML = entries
    .map(
      ([category, total]) => `
        <li class="category-total-item">
          ${escapeHtml(category)}: <strong>$${total.toFixed(2)}</strong>
        </li>
      `
    )
    .join('');
}

// ============================================================================
// App Orchestration & Initialization
// ============================================================================

function renderApp() {
  renderExpenses();
  renderTotal();
  renderCategoryTotals();
  saveExpenses(expenses);
}

function init() {
  expenses = loadExpenses();

  // Arrow callbacks delegate each DOM event to its handler.
  expenseForm.addEventListener('submit', (event) => handleAddExpense(event));
  expenseList.addEventListener('click', (event) => handleDeleteExpense(event));
  filterCategorySelect.addEventListener('change', (event) =>
    handleFilterChange(event)
  );
  sortAmountSelect.addEventListener('change', (event) =>
    handleSortChange(event)
  );

  renderApp();
}

init();
