
const display = document.getElementById("display");

let previous = null;
let operator = null;
let newNumber = false;

function appendNumber(number) {
    if (newNumber || display.value === "Error") {
        display.value = "0";
        newNumber = false;
    }

    if (number === ".") {
        if (!display.value.includes(".")) {
            display.value += ".";
        }
    } else {
        display.value = display.value === "0"
            ? number
            : display.value + number;
    }
}

function chooseOperator(symbol) {
    if (display.value === "Error") return;

    if (operator !== null && !newNumber) {
        calculate();
    }

    if (display.value === "Error") return;

    previous = Number(display.value);
    operator = symbol;
    newNumber = true;
}

function calculate() {
    if (operator === null || previous === null) {
        return;
    }

    const current = Number(display.value);
    let result;

    switch (operator) {
        case "+":
            result = previous + current;
            break;

        case "-":
            result = previous - current;
            break;

        case "*":
            result = previous * current;
            break;

        case "/":
            result = current === 0
                ? NaN
                : previous / current;
            break;
    }

    display.value = Number.isFinite(result)
        ? Number(result.toPrecision(12))
        : "Error";

    previous = null;
    operator = null;
    newNumber = true;
}

function clearDisplay() {
    display.value = "0";
    previous = null;
    operator = null;
    newNumber = false;
}

function deleteLast() {
    if (display.value === "Error") {
        clearDisplay();
        return;
    }

    display.value = display.value.slice(0, -1) || "0";
}

function percentage() {
    if (display.value !== "Error") {
        display.value = Number(display.value) / 100;
    }
}

// Keyboard support
document.addEventListener("keydown", function(event) {
    const key = event.key;

    if (/^[0-9.]$/.test(key)) {
        appendNumber(key);
    } else if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        deleteLast();
    } else if (key === "Escape") {
        clearDisplay();
    } else if (key === "%") {
        percentage();
    }
});
