let lastResult = null;

function addValue(value) {
    let input = document.getElementById("result");

    if (lastResult !== null && !isOperator(value)) {
        input.value = "";
        lastResult = null;
    }

    if (input.value.length > 0) {
        let lastChar = input.value[input.value.length - 1];
        if (isOperator(lastChar) && isOperator(value)) {
            input.value = input.value.slice(0, -1);
        }
    }

    input.value += value;
}

function clearResult() {
    document.getElementById("result").value = "";
    lastResult = null;
}

function calculate() {
    let input = document.getElementById("result");
    let expression = input.value;

    try {
        if (expression.includes("/0")) {
            input.value = "Error: Can't divide by zero!";
            lastResult = null;
        } else if (expression) {
            let answer = eval(expression);
            input.value = answer;
            lastResult = answer;
        }
    } catch (err) {
        input.value = "Error: Invalid Expression!";
        lastResult = null;
    }
}

function isOperator(char) {
    return ["+", "-", "*", "/"].includes(char);
}
