let current = "0";
let previous = "";
let operator = null;

const display = document.getElementById('display');
const history = document.getElementById('history');

function pressNum(num) {
    if (current === "0" && num !== ".") current = num;
    else current += num;
    update();
}

function setOp(op) {
    if (operator !== null) calculate();
    previous = current;
    operator = op;
    current = "0";
    history.innerText = `${previous} ${operator}`;
    update();
}

function calculate() {
    let res;
    let p = parseFloat(previous);
    let c = parseFloat(current);
    if (isNaN(p) || isNaN(c)) return;

    switch(operator) {
        case '+': res = p + c; break;
        case '-': res = p - c; break;
        case '×': res = p * c; break;
        case '÷': res = c === 0 ? "Error" : p / c; break;
    }
    history.innerText = `${previous} ${operator} ${current} =`;
    current = res.toString();
    operator = null;
    update();
}

function clearAll() {
    current = "0"; previous = ""; operator = null;
    history.innerText = ""; update();
}

function backspace() {
    current = current.length > 1 ? current.slice(0,-1) : "0";
    update();
}

function update() {
    display.innerText = current;
}