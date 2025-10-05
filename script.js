const resultElement = document.getElementById('result')
const clearBtn = document.getElementById('clear-button')
const deleteBtn = document.getElementById('delete-button')
const divideBtn = document.getElementById('divide-button')
const multiplyBtn = document.getElementById('multiply-button')
const substractBtn = document.getElementById('subtract-button')
const addBtn = document.getElementById('addition-button')
const percentBtn = document.getElementById('percent-button')
const decimalBtn = document.getElementById('decimal-button')
const equalBtn = document.getElementById('equal-button')
const numberBtns = document.querySelectorAll('.number')

let result = '';
let operation = '';
let previousOperand = 0;

const selectOperator = (operatorValue) => {
    // Do nothing if no number typed and no previous number
    if(result === '' && previousOperand === '') return;

    // If a previous operator exists and a new number is typed, calculate intermediate result
    if(operation !== '' && result !== '') {
        calculateResult();
    }

    // Store the operator and prepare for next number
    operation = operatorValue;
    previousOperand = result || previousOperand;
    result = '';
    updateDisplay();
}


const calculateResult = () => {
    const prev = parseFloat(previousOperand);
    const current = parseFloat(result);

    if(isNaN(prev) || isNaN(current)) return;

    let evaluatedResult;

    switch(operation) {
        case '+': evaluatedResult = prev + current; break;
        case '-': evaluatedResult = prev - current; break;
        case '*': evaluatedResult = prev * current; break;
        case '/': evaluatedResult = prev / current; break;
        default: return;
    }

    result = evaluatedResult.toString();
    previousOperand = '';
    operation = '';
    updateDisplay();
}




const appendNumber = (button) => {
    if(button === '.' && result.includes('.'))
    {
        return;
    }

    result += button;
    updateDisplay();
}



const updateDisplay = () => {
    if(operation) {
        resultElement.value = `${previousOperand} ${operation} ${result}`;
    } else {
        resultElement.value  = result;
    }
}

const clearDisplay = () => {
    result = '';
    operation = '';
    previousOperand = '';
    updateDisplay();
}

const deleteDisplay = () => {
    if(result !== '') {

        result = result.slice(0, -1);
    } else if(operation !== '') {

        operation = '';
    } 
    updateDisplay();
}

const percentValue = () => {
    if(result === '') return;  

    result = (parseFloat(result) / 100).toString();

    updateDisplay();
}



numberBtns.forEach(number => {
    number.addEventListener('click', () => {
        appendNumber(number.innerText);
        console.log(number.innerText);
    })
})

decimalBtn.addEventListener('click', () => appendNumber('.'));
addBtn.addEventListener('click', () => selectOperator('+'));
substractBtn.addEventListener('click', () => selectOperator('-'));
multiplyBtn.addEventListener('click', () => selectOperator('*'));
divideBtn.addEventListener('click', () => selectOperator('/'));
percentBtn.addEventListener('click', () => percentValue());
equalBtn.addEventListener('click', () => {
    if(result === '') return;
    calculateResult();
    updateDisplay();
});

clearBtn.addEventListener('click', () => {
    clearDisplay();
});

deleteBtn.addEventListener('click', () => {
    deleteDisplay();
});