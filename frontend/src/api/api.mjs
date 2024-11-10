function send(method, url, data){
    return fetch(`${process.env.NEXT_PUBLIC_BACKEND}${url}`, {
        method: method,
        headers: {"Content-Type": "application/json"},
        body: (data)? JSON.stringify(data): null,
    })
    .then(x => x.json())
}

export function getBudget() {
	return send("GET", "/api/budgetings/budget/", null);
  }

export function getBudgets() {
	return send("GET", "/api/budgetings/all/budget/", null);
  }

export function getGoal() {
	return send("GET", "/api/budgetings/goal/", null);
  }

export function getGoals() {
	return send("GET", "/api/budgetings/all/goal/", null);
  }

export function addBudgeting(type, limit, reset) {
    return send("POST", "/api/budgetings/", {type: type, limit: limit, reset: reset});
}

export function deleteBudgeting(budgettingId) {
	return send("DELETE", `/api/budgets/${budgettingId}/`, null);
}

export function updateBudgetings(changeAmount) {
    return send("PATCH", "/api/budgetings/", {changeAmount: changeAmount});
}

export function getUpdate(callback){
  send("GET", "/api/update/", null, callback);
};