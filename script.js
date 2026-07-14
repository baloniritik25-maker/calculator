console.log("hi");  

function add(a,b){
    return a+b;
}

function subtract(a,b){
    return a-b;
}
function multiplication(a,b){
    return a*b;
}
function division(a,b){
     if(b !=0){return a/b}
     return "Error divisble by 0 is not possible"
}

function operate(num1,operator,num2){
    switch (operate)
    {
        case '+':
            return add(num1,num1);
            break;
        
        case '-':
            return subtract(num1,num2);

        case '*':
            return multiplication(num1,num2);

        case '/':
            return division(num1,num2);

        default:
            return "Please enter appropriate operator";
    }
}