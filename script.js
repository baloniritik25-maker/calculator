 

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

 
const number = document.querySelectorAll(".num");

const calculator = document.querySelector(".calc");
const operator = document.querySelectorAll(".operator");
const func = document.querySelectorAll(".func");
const show = document.querySelector(".show");

 
let num1='';
let num2='';
let opp='';

function num1_input(num)
{
num1+=num;
show.textContent = num1;
console.log(num1);

}

function num2_input(num)
{
    num2 +=num;
    show.textContent += num;
    console.log(num2);
     
}

function opp_input(operator)
{
    opp=operator;
    show.textContent+=opp;
}



 
   operator.forEach((opp)=>{opp.addEventListener("click",(e)=>{
       let operator = e.target.textContent;
       opp_input(operator);
    })
    
})
number.forEach((num)=>{ num.addEventListener("click",(e)=>{
    let n = e.target.textContent;
    if(opp === ''){num1_input(n)}
    else{ num2_input(n)}
})

})


 
 
 



    

 


 