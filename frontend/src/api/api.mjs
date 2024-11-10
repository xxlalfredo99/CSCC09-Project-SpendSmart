function send(method, url, data){
    return fetch(`${process.env.BACKEND}${url}`, {
        method: method,
        headers: {"Content-Type": "application/json"},
        body: (data)? JSON.stringify(data): null,
    })
    .then(x => x.json())
}

export function addBook(bookName, userId) {
  return send("POST", "/api/books/", {bookName: bookName, userId: userId});
}

export function getUserBooks() {
  return send("GET", "/api/books/", null);
}

export function chooseUserBook(bookId) {
  return send("GET", `/api/books/${bookId}`, null);
}

export function deleteBook(bookId, userId) {
  return send("DELETE", `/api/books/${bookId}`, {userId: userId});
}

export function addBudgeting(budgetingType, goalAmount, refreshTime, relatedBookId, userId) {
  return send("POST", "/api/budgetings/", {budgetingType: budgetingType, goalAmount: goalAmount, refreshTime: refreshTime, relatedBookId: relatedBookId, userId: userId});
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
  return send("PATCH", "/api/budgetings/", {changeAmount: changeAmount, relatedBookId: relatedBookId, userId: userId});
}

export function deleteBudgeting(budgetingId, relatedBookId, userId) {
	return send("DELETE", `/api/budgetings/${budgetingId}/`, {relatedBookId: relatedBookId, userId: userId});
}