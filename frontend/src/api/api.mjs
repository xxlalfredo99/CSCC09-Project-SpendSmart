import dotenv from "dotenv";
dotenv.config();

const backend = process.env.BACKEND || "http://localhost:4000";

function send(method, url, data) {
  return fetch(`${backend}${url}`, {
    method: method,
    headers: { "Content-Type": "application/json" },
    body: (data) ? JSON.stringify(data) : null,
    credentials: "include"
  })
    .then(x => x.json())
}

export function signup(name, email, password, age) {
  return send("POST", "/auth/signup/", { type: "Native", name: name, email: email, password: password, age: age });
}

export function signin(email, password) {
  return send("POST", "/auth/signin/", { type: "Native", email: email, password: password });
}

export function signout() {
  return send("POST", "/auth/signout/", null);
}

export function getUser() {
  return send("GET", "/auth/user/", null);
}

export function addBook(bookName, userId) {
  return send("POST", "/api/books/", { bookName: bookName, userId: userId });
}

export function getUserBooks() {
  return send("GET", "/api/books/", null);
}

export function chooseUserBook(bookId) {
  return send("GET", `/api/books/${bookId}`, null);
}

export function deleteBook(bookId, userId) {
  return send("DELETE", `/api/books/${bookId}`, { userId: userId });
}

export function addBudgeting(budgetingType, goalAmount, refreshTime, relatedBookId, userId) {
  return send("POST", "/api/budgetings/", { budgetingType: budgetingType, goalAmount: goalAmount, refreshTime: refreshTime, relatedBookId: relatedBookId, userId: userId });
}

export function getBudgets() {
  return send("GET", "/api/budgetings/budgets", null);
}

export function getBudget() {
  return send("GET", "/api/budgetings/budgets/one", null);
}

export function getGoals() {
  return send("GET", "/api/budgetings/goals", null);
}

export function getGoal() {
  return send("GET", "/api/budgetings/goals/one", null);
}

export function updateBudgetings(changeAmount, relatedBookId, userId) {
  return send("PATCH", "/api/budgetings/", { changeAmount: changeAmount, relatedBookId: relatedBookId, userId: userId });
}

export function deleteBudgeting(budgetingId, relatedBookId, userId) {
  return send("DELETE", `/api/budgetings/${budgetingId}`, { relatedBookId: relatedBookId, userId: userId });
}