const api = "http://localhost:3000/expense";

const form = document.getElementById("form");
const expenseName = document.getElementById("name");
const category = document.getElementById("category");
const amount = document.getElementById("amount");
const deleteBtn = document.querySelector(".delete-btn");
const submitBtn = document.querySelector(".submit-btn");
const list = document.getElementById("list");

// fetch all expenses from the server
async function fetchExpenses() {
  try {
    const res = await axios.get(api);
    const expenses = res.data;
    expenses.forEach(addExpenseToDOM);
    // return data;
  } catch (error) {
    console.log(error);
  }
}

// adding the expense to the DOM
function addExpenseToDOM(data) {
  const li = document.createElement("li");
  li.innerHTML = `
    ${data.name} - <span>${data.category}</span> - <span>${data.amount}</span>
          <button class="delete-btn">Delete</button>
    `;
  list.appendChild(li);
}

async function createExpense(e) {
  e.preventDefault();
  try {
    await axios.post(api, {
      name: expenseName.value,
      category: category.value,
      amount: amount.value * 1,
    });
    expenseName.value = "";
    category.value = "";
    amount.value = "";
    init();
  } catch (error) {
    console.log(error);
  }
}

function init() {
  list.innerHTML = ""; //clear the list
  fetchExpenses();
}

init();
form.addEventListener("submit", createExpense);
