let currentNumber = "";
let previousNumber = "";
let operator = null;


// إضافة رقم للشاشة
function appendNumber(number) {

    // منع إضافة أكثر من فاصلة عشرية
    if (number === "." && currentNumber.includes(".")) {
        return;
    }

    currentNumber += number;

    updateDisplay();
}


// اختيار العملية الحسابية
function chooseOperator(selectedOperator) {

    if (currentNumber === "" && previousNumber === "") {
        return;
    }

    // لو فيه عملية قديمة نحسبها الأول
    if (previousNumber !== "" && currentNumber !== "") {
        calculate();
    }

    operator = selectedOperator;

    previousNumber = currentNumber;

    currentNumber = "";

    updateDisplay();
}


// تنفيذ العملية الحسابية
function calculate() {

    if (previousNumber === "" || currentNumber === "" || operator === null) {
        return;
    }

    const number1 = parseFloat(previousNumber);
    const number2 = parseFloat(currentNumber);

    let result;

    switch (operator) {

        case "+":
            result = number1 + number2;
            break;

        case "-":
            result = number1 - number2;
            break;

        case "*":
            result = number1 * number2;
            break;

        case "/":

            if (number2 === 0) {
                alert("مينفعش تقسم على صفر!");
                clearCalculator();
                return;
            }

            result = number1 / number2;
            break;

        case "%":
            result = number1 % number2;
            break;
    }

    currentNumber = result.toString();

    previousNumber = "";

    operator = null;

    updateDisplay();
}


// مسح الآلة الحاسبة بالكامل
function clearCalculator() {

    currentNumber = "";
    previousNumber = "";
    operator = null;

    updateDisplay();
}


// حذف آخر رقم
function deleteNumber() {

    currentNumber = currentNumber.slice(0, -1);

    updateDisplay();
}


// تحديث الشاشة
function updateDisplay() {

    const currentDisplay =
        document.getElementById("current-operation");

    const previousDisplay =
        document.getElementById("previous-operation");


    currentDisplay.textContent =
        currentNumber || "0";


    if (previousNumber !== "" && operator !== null) {

        previousDisplay.textContent =
            `${previousNumber} ${getOperatorSymbol(operator)}`;

    } else {

        previousDisplay.textContent = "";
    }
}


// تحويل رمز العملية للشكل الظاهر للمستخدم
function getOperatorSymbol(operator) {

    switch (operator) {

        case "*":
            return "×";

        case "/":
            return "÷";

        case "-":
            return "−";

        default:
            return operator;
    }
}