const calculator = document.querySelector('.calculator');
const keys = calculator.querySelector('.calculator-keys');
const display = document.querySelector('.calculator-screen');

let firstValue = null;
let operator = null;
let waitingForSecondValue = false;

function calculate(first, operator, second) {
    if (operator === '+') return first + second;
    if (operator === '-') return first - second;
    if (operator === '*') return first * second;
    if (operator === '/') return first / second;
    return second;
}

keys.addEventListener('click', event => {
    const { target } = event;
    const { value } = target;

    if (!target.matches('button')) {
        return; // Exit if the click is not on a button
    }

    // Handle Number input
    if (target.classList.contains('number')) {
        if (waitingForSecondValue === true) {
            display.value = value;
            waitingForSecondValue = false;
        } else {
            // Append value, or replace '0'
            display.value = display.value === '0' ? value : display.value + value;
        }
    }
    
    // Handle Decimal input
    if (target.classList.contains('decimal')) {
        // Prevent multiple decimals
        if (!display.value.includes('.')) {
            display.value += '.';
        }
    }

    // Handle Operator
    if (target.classList.contains('operator')) {
        const inputValue = parseFloat(display.value);

        if (firstValue === null) {
            firstValue = inputValue;
        } else if (operator) {
            const result = calculate(firstValue, operator, inputValue);
            display.value = String(result);
            firstValue = result; // Set result as the new firstValue
        }

        waitingForSecondValue = true;
        operator = value; // Store the new operator
    }

    // Handle Equals
    if (target.classList.contains('equal-sign')) {
        const inputValue = parseFloat(display.value);

        if (firstValue === null || operator === null) {
            return; // Nothing to calculate
        }

        const result = calculate(firstValue, operator, inputValue);
        display.value = String(result);

        // Reset for next calculation
        firstValue = null;
        operator = null;
        waitingForSecondValue = true; // Wait for the start of a new calculation
    }

    // Handle Clear (AC)
    if (target.classList.contains('all-clear')) {
        firstValue = null;
        operator = null;
        waitingForSecondValue = false;
        display.value = '0';
    }
});