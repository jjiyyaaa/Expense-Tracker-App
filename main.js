/**
 * ========================================================
 * Expense Tracker App � main.js
 * ========================================================
 */

const STORAGE_KEY = "EXPENSE_TRACKER";
let transactions = [];
let editingId = null;

const incomeList = document.getElementById("incomeList");
const expenseList = document.getElementById("expenseList");
const transactionForm = document.getElementById("transactionForm");
const titleInput = document.getElementById("transactionFormTitleInput");
const amountInput = document.getElementById("transactionFormAmountInput");
const dateInput = document.getElementById("transactionFormDateInput");
const typeSelect = document.getElementById("transactionFormTypeSelect");
const submitButton = document.querySelector(
  '[data-testid="transactionFormSubmitButton"]',
);
const searchInput = document.getElementById("searchTransactionFormTitleInput");
const searchForm = document.getElementById("searchTransactionForm");
const balanceAmount = document.querySelector(
  ".tracker-summary__balance-amount",
);
const incomeAmount = document.querySelector(
  ".tracker-summary__stat-amount--income",
);
const expenseAmount = document.querySelector(
  ".tracker-summary__stat-amount--expense",
);
const greetingElement = document.querySelector(".tracker-header__greeting");

function setGreeting() {
  if (!greetingElement) return;
  greetingElement.innerHTML =
    "Halo, <strong>Ghaziya Manna Putri Iwadani (jjiyyaaa)</strong>";
}

function loadTransactions() {
  const storedData = localStorage.getItem(STORAGE_KEY);
  if (!storedData) return [];

  try {
    const parsed = JSON.parse(storedData);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveTransactions() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

function dispatchRenderEvent() {
  document.dispatchEvent(new Event("render-transaction"));
}

function formatCurrency(value) {
  return `Rp ${value.toLocaleString("id-ID")}`;
}

function formatDate(dateString) {
  if (!dateString) return "-";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;

  return date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function resetForm() {
  transactionForm.reset();
  editingId = null;
  submitButton.textContent = "Simpan";
  typeSelect.value = "income";
}

function getFilteredTransactions() {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) return transactions;

  return transactions.filter((transaction) =>
    transaction.title.toLowerCase().includes(query),
  );
}

function createTransactionCard(transaction) {
  const card = document.createElement("article");
  card.className = "tracker-transaction-item";
  card.setAttribute("data-testid", "transactionItem");

  const icon = document.createElement("div");
  icon.className = `tracker-transaction-item__icon tracker-transaction-item__icon--${transaction.type}`;
  icon.setAttribute("data-testid", "transactionItemIcon");
  icon.textContent = transaction.type === "income" ? "+" : "-";

  const detail = document.createElement("div");
  detail.className = "tracker-transaction-item__detail";

  const title = document.createElement("p");
  title.className = "tracker-transaction-item__title";
  title.setAttribute("data-testid", "transactionItemTitle");
  title.textContent = transaction.title;

  const date = document.createElement("p");
  date.className = "tracker-transaction-item__date";
  date.setAttribute("data-testid", "transactionItemDate");
  date.textContent = formatDate(transaction.date);

  detail.append(title, date);

  const right = document.createElement("div");
  right.className = "tracker-transaction-item__right";

  const amount = document.createElement("p");
  amount.className = `tracker-transaction-item__amount tracker-transaction-item__amount--${transaction.type}`;
  amount.setAttribute("data-testid", "transactionItemAmount");
  amount.textContent = formatCurrency(transaction.amount);

  const actions = document.createElement("div");
  actions.className = "tracker-transaction-item__actions";

  const toggleTypeButton = document.createElement("button");
  toggleTypeButton.type = "button";
  toggleTypeButton.className = "tracker-transaction-item__btn";
  toggleTypeButton.setAttribute("data-testid", "transactionItemEditTypeButton");
  toggleTypeButton.textContent =
    transaction.type === "income" ? "Ubah ke Expense" : "Ubah ke Income";
  toggleTypeButton.addEventListener("click", () =>
    handleToggleTransactionType(transaction.id),
  );

  const editButton = document.createElement("button");
  editButton.type = "button";
  editButton.className = "tracker-transaction-item__btn";
  editButton.setAttribute("data-testid", "transactionItemEditButton");
  editButton.textContent = "Edit";
  editButton.addEventListener("click", () =>
    handleEditTransaction(transaction.id),
  );

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "tracker-transaction-item__btn";
  deleteButton.setAttribute("data-testid", "transactionItemDeleteButton");
  deleteButton.textContent = "Hapus";
  deleteButton.addEventListener("click", () =>
    handleDeleteTransaction(transaction.id),
  );

  actions.append(toggleTypeButton, editButton, deleteButton);
  right.append(amount, actions);
  card.append(icon, detail, right);

  return card;
}

function renderTransactions() {
  incomeList.innerHTML = "";
  expenseList.innerHTML = "";

  const transactionsToRender = getFilteredTransactions();

  transactionsToRender.forEach((transaction) => {
    const card = createTransactionCard(transaction);
    if (transaction.type === "income") {
      incomeList.appendChild(card);
    } else {
      expenseList.appendChild(card);
    }
  });
}

function renderDashboard() {
  const incomeTotal = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const expenseTotal = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const balanceTotal = incomeTotal - expenseTotal;

  incomeAmount.textContent = formatCurrency(incomeTotal);
  expenseAmount.textContent = formatCurrency(expenseTotal);
  balanceAmount.textContent = formatCurrency(balanceTotal);
}

function handleAddOrUpdateTransaction(event) {
  event.preventDefault();

  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  const date = dateInput.value;
  const type = typeSelect.value;

  if (!title) {
    alert("Judul transaksi tidak boleh kosong.");
    return;
  }

  if (!amount || amount < 1) {
    alert("Nominal transaksi harus lebih besar dari 0.");
    return;
  }

  if (editingId) {
    const transactionIndex = transactions.findIndex(
      (item) => item.id === editingId,
    );
    if (transactionIndex !== -1) {
      transactions[transactionIndex] = {
        ...transactions[transactionIndex],
        title,
        amount,
        date,
        type,
      };
    }
  } else {
    const newTransaction = {
      id: +new Date(),
      title,
      amount,
      date,
      type,
    };

    transactions.push(newTransaction);
  }

  saveTransactions();
  dispatchRenderEvent();
  resetForm();
}

function handleDeleteTransaction(id) {
  transactions = transactions.filter((transaction) => transaction.id !== id);
  saveTransactions();
  dispatchRenderEvent();
}

function handleEditTransaction(id) {
  const transaction = transactions.find((item) => item.id === id);
  if (!transaction) return;

  editingId = id;
  titleInput.value = transaction.title;
  amountInput.value = transaction.amount;
  dateInput.value = transaction.date;
  typeSelect.value = transaction.type;
  submitButton.textContent = "Perbarui";
  titleInput.focus();
}

function handleToggleTransactionType(id) {
  const transaction = transactions.find((item) => item.id === id);
  if (!transaction) return;

  transaction.type = transaction.type === "income" ? "expense" : "income";
  saveTransactions();
  dispatchRenderEvent();
}

function handleSearchInput() {
  renderTransactions();
}

function initializeApp() {
  setGreeting();
  transactions = loadTransactions();

  transactionForm.addEventListener("submit", handleAddOrUpdateTransaction);
  searchInput.addEventListener("input", handleSearchInput);
  searchForm.addEventListener("submit", (event) => event.preventDefault());

  document.addEventListener("render-transaction", () => {
    renderTransactions();
    renderDashboard();
  });

  dispatchRenderEvent();
}

initializeApp();
