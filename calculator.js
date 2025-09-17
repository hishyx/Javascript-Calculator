
//Input Box Store
let inputBox=document.getElementById("input-box")

//Calculation storage values

let result=0;
let operator=null
let errorstatus="no"


//All buttons

//let buttons=getElementsByClassName("buttons")

//Button Storing

  //Numbers
let button_one=document.getElementById("one-button")
let button_two=document.getElementById("two-button")
let button_three=document.getElementById("three-button")
let button_four=document.getElementById("four-button")
let button_five=document.getElementById("five-button")
let button_six=document.getElementById("six-button")
let button_seven=document.getElementById("seven-button")
let button_eight=document.getElementById("eight-button")
let button_nine=document.getElementById("nine-button")
let button_zero=document.getElementById("zero-button")

  //Operators and other values

let button_add=document.getElementById("add-button")
let button_minus=document.getElementById("substraction-button")
let button_multiply=document.getElementById("multiply-button")
let button_divide=document.getElementById("division-button")
let button_equals=document.getElementById("equals-button")
let button_clear=document.getElementById("clear-button")
let button_dot=document.getElementById("dot-button")
let button_root=document.getElementById("root-button")
let button_exit=document.getElementById("exit-button")
let button_percentage=document.getElementById("percentage-button")

//Button calling

button_one.addEventListener('click',()=> addToBox("1"))
button_two.addEventListener('click',()=>addToBox("2"))
button_three.addEventListener('click',()=>addToBox("3"))
button_four.addEventListener('click',()=>addToBox("4"))
button_five.addEventListener('click',()=>addToBox("5"))
button_six.addEventListener('click',()=>addToBox("6"))
button_seven.addEventListener('click',()=>addToBox("7"))
button_eight.addEventListener('click',()=>addToBox("8"))
button_nine.addEventListener('click',()=>addToBox("9"))
button_zero.addEventListener('click',()=>addToBox("0"))
button_dot.addEventListener('click',()=>addToBox("."))


//Operators calling screen button

operator=button_add.addEventListener('click',()=>{

    Calculations()
    inputBox.value=""
    operator="+";
})

button_minus.addEventListener('click',()=>{

    Calculations()
    inputBox.value=""
    operator="-";
})

button_multiply.addEventListener('click',()=>{

   

    Calculations()
    inputBox.value=""
    operator="x";
})

button_divide.addEventListener('click',()=>{

    Calculations()
    inputBox.value=""
    operator="/";
   
})

button_percentage.addEventListener('click',()=>{

    Calculations()
    inputBox.value=""
    operator="%"
})


button_equals.addEventListener('click',()=>{
    

    console.log(operator)
    Calculations()
    inputBox.value=result
    operator="=";
    
})


button_root.addEventListener('click',()=>{
    
    result=squareRoot(inputBox.value)
    if (result=="No perfect root found press clear (C) to continue"){

        inputBox.style.color="#ff0000ff"
        inputBox.style.fontSize = "18px";
        errorstatus="yes"

    }
    console.log(result)
    inputBox.value=result
    operator="RooT";

})





//Backspace Button

let button_backspace=document.getElementById("backspace-button");

button_backspace.addEventListener('click',()=>{

    inputBox.value=inputBox.value.slice(0,-1)
});

//Number buttons value insertions

function addToBox(num){

    if(errorstatus=="yes"){
        alert("Just press Clear")
        return;
    }else{

     inputBox.value+=num;
    }

  
}

//Calculation buttons 



function Calculations(){

     if(operator == "=" ){

     result=result
      }
        if(operator==null){
      result=Number(inputBox.value)
    }
    else if(operator=="+")
        {
        result+=Number(inputBox.value)
       
    }
    else if(operator=="-"){

        result-=Number(inputBox.value);
    }
    else if(operator=="/"){

        result/=Number(inputBox.value);
    }
    else if(operator=="x"){

        result*=Number(inputBox.value);
    }
    else if(operator=="%"){

        result=Number(inputBox.value)/100*result
    }
}

//Clear button

button_clear.addEventListener('click',()=>{

    result=0
    operator=null
    inputBox.value=""
    let errorstatus="no"
    
})

//Square root Calculation

function squareRoot(num){


    for(let i=1;i<=num;i++){
        if(num/i==i){
            
            return i;
        }   
    }

    return "No perfect root found press clear (C) to continue"
}

//Key press events Operators

document.addEventListener('keydown',(event)=>{

    if(event.key=="+")
    {
    Calculations()
    inputBox.value=""
    operator="+";
    }
    else if(event.key=="-"){

    Calculations()
    inputBox.value=""
    operator="-";
    }
    else if(event.key=="x"){

    Calculations()
    inputBox.value=""
    operator="x";
    }
    else if(event.key=="/"){

    Calculations()
    inputBox.value=""
    operator="/";
    }
    else if(event.key=="=" || event.key == "Enter"){

    Calculations()
    inputBox.value=result
    operator="=";
    }
    else if(event.key=="%"){

    Calculations()
    inputBox.value=""
    operator="%";
    }
 
})


//Key press events numbers

document.addEventListener('keydown',(event)=>{

    if(event.key=="1"){
        addToBox("1")
    }
    else if(event.key=="2"){
        addToBox("2")
    }
        else if(event.key=="3"){
        addToBox("3")
    }
        else if(event.key=="4"){
        addToBox("4")
    }
        else if(event.key=="5"){
        addToBox("5")
    }
        else if(event.key=="6"){
        addToBox("6")
    }
        else if(event.key=="7"){
        addToBox("7")
    }
        else if(event.key=="8"){
        addToBox("8")
    }
        else if(event.key=="9"){
        addToBox("9")
    }
        else if(event.key=="0"){
        addToBox("0")
    }
           else if(event.key=="."){
        addToBox(".")
    }
    

})


//Percentage Calculation

// function percentageCalculation(num){



// }