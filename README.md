# Expense Tracker App

## Project Description

Expense Tracker App is a lightweight web application designed to help users manage personal finance entries with ease. It provides a clean interface for recording income and expenses, viewing transaction history, and monitoring account balance in real time.

This repository contains an HTML/CSS front-end structure with JavaScript logic to implement transaction management, data persistence, and interactive filtering.

## Key Features

- Add income and expense transactions with title, amount, date, and type
- Edit existing transactions and update values immediately
- Delete transactions and persist changes
- Toggle transaction type between income and expense
- Live search filter for transaction titles
- Dashboard summary showing total income, total expense, and current balance
- Data persistence using browser `localStorage`

## Tech Stack

- HTML5
- CSS3
- JavaScript (ES6+)
- Browser `localStorage`

## Getting Started

To run this project locally, follow these steps:

1. Clone or download the repository.
2. Open the project folder in Visual Studio Code or your preferred editor.
3. Open `index.html` in a web browser.

### Recommended

Use the Live Server extension in VS Code:

1. Right-click `index.html`
2. Select **Open with Live Server**
3. The app will launch in your browser automatically

## Usage

1. Enter a transaction title, amount, date, and type.
2. Click **Simpan** to add the transaction.
3. Use the **Edit** button to modify an existing transaction.
4. Use the **Hapus** button to remove a transaction.
5. Use the **Ubah Tipe** button to switch a transaction between income and expense.
6. Type in the search field to filter transactions by title.
7. The dashboard updates automatically to reflect totals and balance.

## Notes

- Do not change `data-testid` attributes or essential element `id` values in `index.html`, as they are used for automated verification.
- Custom styling is allowed in `style.css` if you want to personalize the appearance.

## License

This project is open for learning and demonstration purposes.
