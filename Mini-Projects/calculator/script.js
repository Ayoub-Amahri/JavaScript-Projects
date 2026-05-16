let display = document.getElementById("display");


function addNumber(value){
    display.value += value;
}


function clearDisplay(){
    display.value = "";
}


function calculate(){
    try{
        display.value = eval(display.value);
    }catch{
        alert("Error");
    }
}