const input_detail = document.querySelector("#spent_detail");
const input_amount = document.querySelector("#spent_value");
const input_type = document.querySelector("#spent_type");

const total_text = document.querySelector("#total");
const rest_text = document.querySelector("#Rest");
const total_spent_text = document.querySelector("#spent");

const btn_add = document.querySelector("#add_spent_btn");
const btn_default = document.querySelector("#default");
const list = document.querySelector("#itemslist");

let total = 10000;
let rest = total

let expenses = JSON.parse(localStorage.getItem("my_expenses")) || [];

function updateUI() {
  let total_spent = 0;
  list.innerHTML = "";

  expenses.forEach(function (item) {
    total_spent += item.amount;
    list.innerHTML += `<li>${item.amount} DA &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; for ${item.type}(${item.detail})</li>`;
  });

  rest = total - total_spent; 

  total_text.textContent = total;
  rest_text.textContent = rest;
  total_spent_text.textContent = total_spent;
}

updateUI();

btn_add.addEventListener("click", function (e) {
  e.preventDefault();

  const amount = Number(input_amount.value);

  if (input_detail.value.trim() === "" || input_amount.value === "" || amount <= 0) {
    alert("enter a valid amount");return; }
if (rest - amount < 0) {alert("you dont have money ");return;}

  const newExpense = {
    detail: input_detail.value.trim(),
    amount: amount,
    type: input_type.value
  };

  expenses.push(newExpense);
  localStorage.setItem("my_expenses", JSON.stringify(expenses));
  updateUI();
  input_detail.value = "";
  input_amount.value = "";
});

btn_default.addEventListener("click", function (f) {
  f.preventDefault();
  localStorage.removeItem("my_expenses");
  expenses = [];
  input_detail.value = "";
  input_amount.value = "";
  updateUI();
});
