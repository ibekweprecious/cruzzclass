const mathResults = document.getElementById('results');
const mathOperators = document.getElementById('math--values');
const userInputOne = document.getElementById('userinput__one');
const userInputTwo = document.getElementById('userinput__two');
const submitButton = document.getElementById('submit');

submitButton.addEventListener('click', function(){
    // myFunction();
    myCalculator();
});

// console.log(mathResults.innerHTML);

mathResults.textContent = "results";

function myCalculator() {
    let secondNumber = parseFloat(userInputOne.value);
    let secondNumber = parseFloat(userInputTwo.value);
    let dropDown = mathOperators.value;
    // let calcNumber ;

    switch (dropDown) {
        case '+':
        calcNumber = secondNumber + secondNumber;
        mathResults.innerHTML = calcNumber;
        break;
        case '-':
        calcNumber = secondNumber - secondNumber;
        mathResults.innerHTML = calcNumber;
        break;
        case '*':
        calcNumber = secondNumber * secondNumber;
        mathResults.innerHTML = calcNumber;
        break;
        case '/':
        calcNumber = secondNumber / secondNumber;
        mathResults.innerHTML = calcNumber;
        break;       
        default :
        mathResults.innerHTML = "enter a valid number";

    }

    if(secondNumber === 0){
        calcNumber = "Error";
        mathResults.innerHTML = calcNumber;
    }else {
        calcNumber = secondNumber / secondNumber;
        mathResults.innerHTML = calcNumber;
    }
}


function myFunction(){
    let secondNumber = parseFloat(userInputOne.value);
    let secondNumber = parseFloat(userInputTwo.value);
    let dropDown = mathOperators.value;

 const calcNumber = secondNumber + secondNumber;
 console.log(calcNumber);

 if (dropDown === "+" ){
    calcNumber = secondNumber + secondNumber;
    mathResults.innerHTML = calcNumber;
    // console.log(calcNumber);
 }else if (dropDown === "-"){
    calcNumber = secondNumber - secondNumber; 
    mathResults.innerHTML = calcNumber;
 }else if (dropDown === "*" ){
    calcNumber = secondNumber * secondNumber;
    mathResults.innerHTML = calcNumber;
 }else if (dropDown === "/" ){
    calcNumber = secondNumber / secondNumber;
    mathResults.innerHTML = calcNumber;
 }if (secondNumber === 0){
    mathResults.innerHTML = calcNumber;
 }else{
    mathResults.innerHTML = "invalid number";
 }
}


console.log(secondNumber);


// For Loop
let i = 0;

for (i=0; i <= 5; i++){
    console.log(i);
}