const input = document.querySelector('#display');

const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');

const clearButton = document.querySelector('#clear');
const equalsButton = document.querySelector('#equals');
const decimalButton = document.querySelector('#decimal');

const btn1 = document.querySelector('#btn1');
const btn2 = document.querySelector('#btn2');
const btn3 = document.querySelector('#btn3');
const btn4 = document.querySelector('#btn4');
const btn5 = document.querySelector('#btn5');
const btn6 = document.querySelector('#btn6');
const btn7 = document.querySelector('#btn7');
const btn8 = document.querySelector('#btn8');
const btn9 = document.querySelector('#btn9');
const btn0 = document.querySelector('#btn0');
const allButtons = document.querySelectorAll('.btn');
const allOperators = document.querySelectorAll('.operator');

allButtons.forEach(button => {
    button.addEventListener('click', () => {
      input.value += button.dataset.value;
    });
});

equalsButton.addEventListener("click" , function(){
    try{
    input.value = eval(input.value) ;

} catch(error){
input.value = "Error" ;
}
})
clearButton.addEventListener("click" , function(){
    input.value = " "
})
