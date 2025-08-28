const api = "http://localhost:3000/expense";

const form = document.getElementById("form");
const name = document.getElementById("name");
const category = document.getElementById("category");
const amount = document.getElementById("amount");
const deleteBtn = document.querySelector(".delete-btn");
const submitBtn = document.querySelector(".submit-btn");
const list = document.getElementById("list");

// fetch all expenses
async function fetchExpenses() {
  try {
    const res = await axios.get(api);
    const expenses = res.data;
    // console.log(data);
    expenses.forEach(addExpenseToDOM);
    // return data;
  } catch (error) {
    console.log(error);
  }
}

function addExpenseToDOM(data) {
  //   const data = fetchExpenses();
  const li = document.createElement("li");
  li.innerHTML = `
    ${data.name} - <span>${data.category}</span> - <span>${data.amount}</span>
          <button class="delete-btn">Delete</button>
    `;
  list.appendChild(li);
}

function createExpense(e) {
  e.preventDefault();
  axios.post();
}

function init() {
  fetchExpenses();
}

init();
form.addEventListener("submit", createExpense);
