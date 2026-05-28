let btn = document.getElementById("btncontainer");
let bns = document.querySelectorAll("button");
let display = document.getElementById("display");
let calculate = document.getElementById("calculate");
let olddisplay = document.getElementById("olddisplay");

let firstnumber = "";
let secondnumber = "";
let operator = "";
let result = "";
let justCalculated = false;
const operators = ["+", "-", "/", "*"];
const specialevent = ["C", "=", "DELETE"];

for(let i = 0; i < bns.length; i++)  {
bns[i].addEventListener("click", (e) => {
    const btn = e.target;

    btn.classList.add("active");

    setTimeout(() => {
        btn.classList.remove("active");
    }, 100);
}) }
document.addEventListener("keydown", (e) => {  
for(let i = 0; i < bns.length; i++) { 
     let input = mapKeyToInput(e.key);
    if (bns[i].textContent === input) {
         bns[i].classList.add("active");
        setTimeout(() => {
        bns[i].classList.remove("active");
    }, 100);
    }
}})

function multiply (a, b) {
    return a * b 
};
function add (a, b) {
   return a + b
};
function restar (a, b) {
    return a - b
};
function divid (a, b) { 
   return a / b
};

function operate (firstnumber, operator, secondnumber) {
let oneNumber = Number(firstnumber);
let twoNumber = Number(secondnumber);
if (operator === "+") {
    return add(oneNumber, twoNumber)
}
else if (operator === "-") {
    return restar(oneNumber, twoNumber)
}
else if (operator === "*") {
    return multiply(oneNumber, twoNumber) 
}
else if (operator === "/") {
    return divid(oneNumber, twoNumber)
}
};

btn.addEventListener("click", (e) => { 
    let input = e.target.textContent;
    handlerlogic(input);
});

function mapKeyToInput(key) { 
        if (!isNaN(key))  {
            return key; }
        if (operators.includes(key)) { 
            return key; 
        }
        if (key === "Enter") { return "="; }
        if (key === "Backspace") { return "DELETE"; }
        if (key.toLowerCase() === "c") { return "C";} 
        if (key === ".") { return "."; } };
document.addEventListener("keydown", (e) => { 
 let input = mapKeyToInput(e.key);
 handlerlogic(input);
});

function handlerlogic(input) {
if (display.textContent.length >= 19 ) {
  if (input !== "DELETE" && input !== "C") {
    alert("Limit passed");
    return;  } }

if (!isNaN(input)) {

    if (justCalculated) {
        firstnumber = input;
        olddisplay.textContent = result;
        olddisplay.classList.remove("oldoperation");
        void olddisplay.offsetWidth;
        olddisplay.classList.add("oldoperation");
        secondnumber = "";
        operator = "";
        result = "";
        justCalculated = false;
        display.textContent = firstnumber;
    return;
    }

    if (!operator) {
        firstnumber += input;
        display.textContent = firstnumber;
    return;
    }
        secondnumber += input;
        display.textContent = firstnumber + operator + secondnumber;
    return;
}

if (operators.includes(input) && !firstnumber) { 
        return;
}

if (operators.includes(input)) {

    if (firstnumber && operator && secondnumber) {
        result = operate(firstnumber, operator, secondnumber);
        display.textContent = result;
        firstnumber = result;
        secondnumber = "";
    }

    if (justCalculated) {
        justCalculated = false;
    }

    operator = input;
    display.textContent = firstnumber + operator;
    return;
}

if (input === "=") {
    if (!firstnumber || !operator || !secondnumber) {
        return;
    }
    result = operate(firstnumber, operator, secondnumber);
    olddisplay.textContent = firstnumber + operator + secondnumber;
    olddisplay.classList.remove("oldoperation");
    void olddisplay.offsetWidth;
    olddisplay.classList.add("oldoperation");
    firstnumber = result;
    secondnumber = "";
    operator = "";
    display.textContent = firstnumber;
    justCalculated = true;
    return;
}


if (input === "DELETE") {   
     if (result && justCalculated) {
        firstnumber = firstnumber.toString();
        firstnumber = firstnumber.slice(0, firstnumber.length -1);
        display.textContent = firstnumber;
        secondnumber = "";
        operator = "";
        result = ""
        justCalculated = false;
        return;
    }
    if (secondnumber) 
      {
     secondnumber = secondnumber.slice(0, secondnumber.length - 1);
     display.textContent = firstnumber + operator + secondnumber;
     return;
      } 
    if (operator) {
        operator = "";
        display.textContent = firstnumber;
        return;
    }    
    if (firstnumber) {
        firstnumber = firstnumber.slice(0, firstnumber.length -1);
         display.textContent = firstnumber;
         return;
    } 
}
if (input === "C") {
firstnumber = "";
secondnumber = "";
result = "";
justCalculated = false;
operator = "";
display.textContent = "0";
olddisplay.textContent = "0";
olddisplay.classList.remove("oldoperation");
void olddisplay.offsetWidth;
olddisplay.classList.add("oldoperation"); 
}
if (input === ".") {
    if (result && justCalculated) {
        justCalculated = false;
        result = result.toString();
        firstnumber = firstnumber.toString();
        firstnumber = result;
        display.textContent = firstnumber;
        result = "";
     }
if (!operator) {
    if (firstnumber === "") 
    { firstnumber = "0.";
        display.textContent = firstnumber;
    }
    else if (firstnumber.includes(".")) {
     return;
    }
    else { 
        firstnumber = firstnumber + ".";
        display.textContent = firstnumber;
    }
} else {
    if (secondnumber === "") {
    secondnumber = "0.";
    display.textContent = firstnumber + operator + secondnumber;
    }
    else if (secondnumber.includes(".")) {
        return
    }
    else { 
        secondnumber = secondnumber + ".";
        display.textContent = firstnumber + operator + secondnumber;
    }
}
}
};
