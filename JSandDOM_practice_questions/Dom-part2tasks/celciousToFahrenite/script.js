let input=document.querySelector("input")
let invalue=document.querySelector(".invalue")

console.log(invalue)
input.addEventListener("input" ,()=>{
    let c=input.value
    let frn=(c*9/5)+32
    invalue.textContent=frn


})