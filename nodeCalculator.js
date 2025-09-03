const rs = require("readline-sync");
const plus = "+";
const minus = "-";
const dividedBy = "/";
const multipliedBy = "*";
const options = [plus, minus, dividedBy, multipliedBy];

const userName = rs.question("What is your name? ");

function getOperation() {
	while (true) {
		console.log(
			"Hello " + userName + "! Choose the operation you wish to perform:"
		);
		options.forEach((op, i) => {
			console.log(`[${op}] ${["Add", "Subtract", "Divide", "Multiply"][i]}`);
		});
		const key = rs.keyIn("Press one of the operation keys: ", {
			limit: "",
		});
		if (options.includes(key)) {
			console.log("this is the key", key);
			return key;
		} else {
			console.log("Invalid input! Please try again.");
		}
	}
}

const operator = getOperation();

const num1 = rs.questionInt("What is the first number?");
const num2 = rs.questionInt("What is the second number?");

function math(num1, num2, operator) {
	switch (operator) {
		case "+":
			return console.log("The Result is: ", num1 + num2);
		case "-":
			return console.log("The Result is: ", num1 - num2);
		case "*":
			return console.log("The Result is: ", num1 * num2);
		case "/":
			if (num2 === 0) {
				return console.log("Division by zero is not allowed.");
			}
			return console.log("The Result is: ", num1 / num2);
		default:
			return console.log("Unknown operator.");
	}
}

math(num1, num2, operator);
