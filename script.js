let input=document.getElementById("input")
let b1=document.getElementById("b1").addEventListener("click", () =>{
    input.value +="1"
} )
let b2=document.getElementById("b2").addEventListener("click", () =>{
    input.value+="2"
} )
let b3=document.getElementById("b3").addEventListener("click", () =>{input.value+=+"3"} )
let b4=document.getElementById("b4").addEventListener("click", () =>{input.value+="4"} )
let b5=document.getElementById("b5").addEventListener("click", () =>{input.value+="5"} )
let b6=document.getElementById("b6").addEventListener("click", () =>{input.value+="6"} )
let b7=document.getElementById("b7").addEventListener("click", () =>{input.value+="7"} )
let b8=document.getElementById("b8").addEventListener("click", () =>{input.value+="8"} )
let b9=document.getElementById("b9").addEventListener("click", () =>{input.value+="9"} )
let b0=document.getElementById("b0").addEventListener("click", () =>{input.value+="0"} )
let bp=document.getElementById("bp").addEventListener("click", () =>{input.value+="+"} )
let bm=document.getElementById("bm").addEventListener("click", () =>{input.value+="*"} )
let bd=document.getElementById("bd").addEventListener("click", () =>{input.value+="/"} )
let bs=document.getElementById("bs").addEventListener("click", () =>{input.value+="-"} )
let bf=document.getElementById("bf").addEventListener("click", () =>{input.value+="."} )
let bc=document.getElementById("bc").addEventListener("click", () =>{input.value=""} )
let be=document.getElementById("be").addEventListener("click", () =>{
   
   input.value=eval(input.value)
   
} )
let back=document.getElementById("back").addEventListener("click", () => {
  input.value = input.value.slice(0, -1);
});


