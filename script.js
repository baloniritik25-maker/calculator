console.log("hi");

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
    if (b != 0) { return a / b }
    return "Error divisble by 0 is not possible"
}

function operate(num1, operator, num2) {
    switch (operate) {
        case '+':
            return add(num1, num1);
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

let num1;
const ref_num = document.querySelectorAll(".num");
ref_num.forEach(num => {
    num.addEventListener("click", (e) => {
        num1 = e.target.textContent;
        console.log(num1);
        shw_num(num1);
    });
});


function shw_num(num1)
{
    const show = document.querySelector(".show");
    show.textContent=num1;
    ;
}