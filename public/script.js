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
  li.dataset.id = data.id;
  list.appendChild(li);
}

// create an expense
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

// delete an expense
async function deleteExpense(e) {
  try {
    if (e.target.classList.contains("delete-btn")) {
      // checking if the target is the delete button
      const id = e.target.parentElement.dataset.id * 1; // extracting the dataset id from the parent li item of the delete button
      await axios.delete(`${api}/${id}`);
      init();
    }
  } catch (error) {
    console.log(error.message);
  }
}

function init() {
  list.innerHTML = ""; //clear the list
  fetchExpenses();
}

init();
form.addEventListener("submit", createExpense);
list.addEventListener("click", deleteExpense);
