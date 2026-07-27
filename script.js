

function add(a, b) {

    return a + b;
}

function subtract(a, b) {
    return a - b;
}
function multiplication(a, b) {
    return a * b;
}
function division(a, b) {
    if (b != 0) { return (a / b).toFixed(2) }
    return "Error divisble by 0 is not possible"
}

function operate(num1, operator, num2) {
    num1 = +(num1);
    num2 = +(num2);

    switch (operator) {
        case '+':
            return add(num1, num2);
            break;

        case '-':
            return subtract(num1, num2);

        case '*':
            return multiplication(num1, num2);

        case '/':
            return division(num1, num2);

        default:
            return "Please enter appropriate operator";
    }
}


const number = document.querySelectorAll(".num");

const calculator = document.querySelector(".calc");
const operator = document.querySelectorAll(".operator");
const func = document.querySelectorAll(".func");
const show = document.querySelector(".show");


let num1 = '';
let num2 = '';
let opp = '';
let ans = '';

function num1_input(num) {
    num1 += num;
    show.textContent += num;


}

function num2_input(num) {
    num2 += num;
    show.textContent += num;
    ans = '';

}

function opp_input(operator) {
    opp = operator;
    show.textContent += opp;
}

function result(number1, oppp, number2) {
    ans = operate(number1, oppp, number2);

    show.textContent = ans;

    num1 = ans;
    num2 = '';
    opp = '';

}

function clear_screen() {
    show.innerHTML = '';
    num1 = '';
    num2 = '';
    opp = '';
    ans = '';


}





operator.forEach((oppp) => {
    oppp.addEventListener("click", (e) => {
        let operator = e.target.textContent;
        if (opp == '') {
            opp_input(operator);
        }
        else {
            result(num1, opp, num2);
            opp_input(operator);

        }

    })

})
number.forEach((num) => {
    num.addEventListener("click", (e) => {
        let n = e.target.textContent;

        (opp == '') ? num1_input(n) : num2_input(n);
        if (opp == '' && ans) { clear_screen(); num1_input(n) }

    })

})


func.forEach((f) => {
    f.addEventListener("click", (e) => {
        if (e.target.classList.contains('equal-to')) {
            result(num1, opp, num2);
        }
        else {
            clear_screen();
        }

    })

})













