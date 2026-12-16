/*
 * app.js — Main application logic (Features 1–8)
 *
 * Follow the TODOs in feature order (1 -> 8).
 * Tip: Keep state variables and DOM element references near the top of the file
 * once we reach those steps.
 */

// TODO (Feature 5): Import loadExpenses and saveExpenses from './storage.js'.

// TODO (Features 1, 6, 7): Declare application state (expenses, selectedCategory, sortOrder).

// TODO (Features 1–8): Grab references to the DOM elements you need.

function handleAddExpense(event) {
  // TODO (Feature 1):
  // 1. Stop the default form submit page reload (event.preventDefault()).
  // 2. Read and trim the title, parse the amount as a number, and read the category.
  // 3. Reject empty titles and amounts <= 0 by showing a message in #form-error.
  // 4. Clear #form-error, create a new expense object { id, title, amount, category },
  //    add it to expenses using the spread syntax (...), reset the form, and re-render.
}

function getVisibleExpenses() {
  // TODO (Features 6 & 7):
  // 1. Filter expenses by selectedCategory unless it is 'all' (Feature 6).
  // 2. Sort the filtered result by amount using toSorted() for 'asc' / 'desc' (Feature 7).
  // 3. Return the resulting array.
}

function renderExpenses() {
  // TODO (Feature 2):
  // 1. Get the expenses to display (all expenses first; getVisibleExpenses() from Feature 6+).
  // 2. Toggle #empty-message based on whether there are 0 expenses to show.
  // 3. Transform each expense into an <li> string using map(), destructuring, and
  //    template literals, then update #expense-list.
}

function handleDeleteExpense(event) {
  // TODO (Feature 3):
  // 1. Use event delegation on #expense-list to check if a .delete-btn was clicked.
  // 2. Read the expense id safely using optional chaining (?.).
  // 3. Find the expense object with find() so you can ask confirm() with its title.
  // 4. If confirmed, remove it using filter() and re-render.
}

function renderTotal() {
  // TODO (Feature 4):
  // Calculate the total amount using reduce() and update #total-amount.
}

function handleFilterChange(event) {
  // TODO (Feature 6):
  // Update selectedCategory from the filter <select> value and re-render.
}

function handleSortChange(event) {
  // TODO (Feature 7):
  // Update sortOrder from the sort <select> value and re-render.
}

function renderCategoryTotals() {
  // TODO (Feature 8):
  // Group and sum expenses per category using reduce() and nullish coalescing (??),
  // then render the category summary items into #category-totals.
}

function renderApp() {
  // TODO (Features 2, 4, 5, 8):
  // Call the render functions to sync the DOM with state (and saveExpenses in Feature 5).
}

function init() {
  // TODO (Features 1, 3, 5, 6, 7):
  // Load initial expenses (Feature 5), attach event listeners, and run initial render.
}

// TODO (Feature 1): Call init() once you implement Feature 1.
