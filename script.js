

function add(a, b) {

    return (a + b).toFixed(2) ;
}

function subtract(a, b) {
    return (a - b).toFixed(2) ;
}
function multiplication(a, b) {
    return (a * b).toFixed(2) ;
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
let current_answer = '';

function num_input(num) {
 
    if (opp == '' && current_answer) { clear_screen();} //if user insert a number when answer is given it will del the answer and make a fresh start.

    else  if(opp == ''){   num1 += num;    }

    else{
        num2 += num;
        current_answer='';
    } 
    show.textContent += num;
 


}
 

function opp_input(operator) {
    if(!opp){
        opp = operator;
        show.textContent += opp;
        
    }
    else{
        result(num1,opp,num2);
        opp = operator;
        show.textContent += opp;
        
    }
}

function result(number1, oppp, number2) {
    current_answer = operate(number1, oppp, number2);
    show.textContent = current_answer;
    num1 = current_answer;
    num2 = '';
    opp = '';
}

function clear_screen() {
    show.innerHTML = '';
    num1 = '';
    num2 = '';
    opp = '';
    current_answer = '';
}

function decimal_starter()
{
    let dec = document.querySelector('.decimal');
    dec.disabled = false;

    let text = show.textContent;
    if(num2 && !num2.includes('.')){
        num_input('.')
    }
    else if(num1 && !num1.includes('.')){
      num_input('.')
    }
}
 
function backspace_functioning(){
    console.log(show.textContent);
    let text = show.textContent.split('');
    text.splice(text.length -1 ,1);
    text = text.join('');
    show.textContent=text;
    if (opp == '' && current_answer) { clear_screen();}
    
    else if(opp && num2){
        let num2_arr=num2.split('');
        num2_arr.splice(num2_arr.length-1 , 1);
        num2= num2_arr.join(''); 
    }
    else if(opp && !num2){
        opp='';
    }
    else{
        let num1_arr=num1.split('');
        num1_arr.splice(num1_arr.length-1 , 1);
        num1= num1_arr.join(''); 
      
    }
  
   
}


operator.forEach((oppp) => {
    oppp.addEventListener("click", (e) => {
        let operator = e.target.textContent;
        opp_input(operator);
        
    })

})
number.forEach((num) => {
    num.addEventListener("click", (e) => {
        let n = e.target.textContent;


        if(e.target.classList.contains('decimal') ){
            
            decimal_starter(); return;
        }
        num_input(n); 

         
         
        })
        
    })
    
    
    func.forEach((f) => {
        f.addEventListener("click", (e) => {
            if (e.target.classList.contains('equal-to')) {
                result(num1, opp, num2);
            }
            else if(e.target.classList.contains('backspace')){
                backspace_functioning();
                console.log(`num1 is :${num1} and num2 is :${num2}`);
        
        }
        else{clear_screen();}
      
    })

})

    document.addEventListener("keydown",(event)=>{
            const key = event.key;
            if(key>='0' && key<='9'){
                num_input(key);
                return;
            }

            if(key === '+' || key === '-' || key === '*' || key ==='/'){
                opp_input(key);
                return;
            }
            if(key ==='.'){
                decimal_starter(key);
                return;
            }

            if(key ==='Backspace'){
                backspace_functioning();
                return;
            }
           if(key === 'Enter'){
                result(num1,opp,num2);
           } 
           if(key ==='Delete' || key ==='Escape'){
            clear_screen();
           }
    })