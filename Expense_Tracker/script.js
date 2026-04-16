const balanceEl = document.getElementById("total")
const incomeAmountEl = document.getElementById("income_price")
const expenseAmountEl = document.getElementById("expense_price")
const transactionListEL = document.getElementById("transaction-list")
const transactionFormEl = document.getElementById("transaction-form")
const descriptionEl = document.getElementById("description")
const amountEL = document.getElementById("amount")

let transactions = JSON.parse(localStorage.getItem("transactions"));

if (!Array.isArray(transactions)) {
    transactions = [];
}

transactionFormEl.addEventListener("submit", addTransition);

function addTransition(e) {
    e.preventDefault();

    const description = descriptionEl.value.trim();
    const amount = parseFloat(amountEL.value);
    transactions.push({
        id: Date.now(),
        description,
        amount,
    });

    localStorage.setItem("transactions", JSON.stringify(transactions))

    updateTransactionList()
    updateSummary()

    transactionFormEl.reset()
}

function updateTransactionList() {
    transactionListEL.innerHTML = ""

    const sortedTransaction = [...transactions].reverse()

    sortedTransaction.forEach((transaction) => {
        const transactionEl = createTransactionElement(transaction)
        transactionListEL.appendChild(transactionEl)
    })
}

function createTransactionElement(transaction) {
    const li = document.createElement("li")
    li.classList.add("transaction")
    li.classList.add(transaction.amount > 0 ? "income" : "expense")

    li.innerHTML = `
        <span>${transaction.description}</span>
        <span>${formatCurrency(transaction.amount)}
            <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
        </span>
    `;

    return li;
}

function updateSummary() {
    const balance = transactions.reduce((acc, transaction) => acc + transaction.amount, 0)

    const income = transactions.filter(transaction => transaction.amount > 0)
        .reduce((acc, transaction) => acc + transaction.amount, 0)

    const expenses = transactions.filter(transaction => transaction.amount < 0)
        .reduce((acc, transaction) => acc + transaction.amount, 0)

    balanceEl.textContent = formatCurrency(balance)
    incomeAmountEl.textContent = formatCurrency(income)
    expenseAmountEl.textContent = formatCurrency(expenses)
}

function formatCurrency(number) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
    }).format(number)
}

function removeTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id)

    localStorage.setItem("transactions", JSON.stringify(transactions))

    updateTransactionList()
    updateSummary()
}

updateTransactionList()
updateSummary()