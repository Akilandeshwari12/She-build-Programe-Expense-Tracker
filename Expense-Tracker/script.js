
const form = document.getElementById("transactionForm");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const transactionList = document.getElementById("transactionList");
const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");
const balance = document.getElementById("balance");
const errorMessage = document.getElementById("errorMessage");
const filterType = document.getElementById("filterType");
let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];
dateInput.value = new Date().toISOString().split("T")[0];
const saveTransactions = () => {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
};
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;
    const date = dateInput.value;

    if (!description || !amount || amount <= 0 ||
        !type || !category || !date) {
        errorMessage.textContent =
            "Please fill all fields correctly.";
        return;
    }

    const transaction = {
        id: Date.now().toString() + Math.random(),
        description,
        amount,
        type,
        category,
        date
    };

    transactions.push(transaction);

    saveTransactions();
    updateApp();

    form.reset();
    dateInput.value = new Date().toISOString().split("T")[0];
    errorMessage.textContent = "";
});
const updateApp = () => {
    const income = transactions
        .filter(({ type }) => type === "income")
        .reduce((sum, item) => sum + item.amount, 0);

    const expense = transactions
        .filter(({ type }) => type === "expense")
        .reduce((sum, item) => sum + item.amount, 0);

    const currentBalance = income - expense;

    totalIncome.textContent = `₹${income.toFixed(2)}`;
    totalExpense.textContent = `₹${expense.toFixed(2)}`;
    balance.textContent = `₹${currentBalance.toFixed(2)}`;

    displayTransactions();
};
const displayTransactions = () => {
    const selectedType = filterType.value;

    const filteredTransactions = transactions.filter(item =>
        selectedType === "all" || item.type === selectedType
    );

    if (filteredTransactions.length === 0) {
        transactionList.innerHTML =
            '<p class="empty">No transactions found.</p>';
        return;
    }

    transactionList.innerHTML = "";

    filteredTransactions.forEach(item => {
        const div = document.createElement("div");

        div.className = `transaction-item ${
            item.type === "income" ? "income-item" : "expense-item"
        }`;

        const info = document.createElement("div");
        info.className = "transaction-info";

        const title = document.createElement("h3");
        title.textContent = item.description;

        const details = document.createElement("p");
        details.textContent = `${item.category} | ${item.date}`;

        info.append(title, details);

        const amount = document.createElement("span");
        amount.className = item.type === "income"
            ? "amount-income"
            : "amount-expense";

        amount.textContent =
            `${item.type === "income" ? "+" : "-"}₹${item.amount.toFixed(2)}`;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteTransaction(item.id);
        });

        div.append(info, amount, deleteButton);
        transactionList.appendChild(div);
    });
};
const deleteTransaction = (id) => {
    transactions = transactions.filter(item => item.id !== id);

    saveTransactions();
    updateApp();
};
filterType.addEventListener("change", displayTransactions);
updateApp();
