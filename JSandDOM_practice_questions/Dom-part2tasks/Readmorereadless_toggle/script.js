let button=document.querySelector("button")

let textdiv=document.querySelector(".textdiv")
let paratext=document.querySelector(".paratext")



let flag=false;
button.addEventListener("click",()=>{
    if(flag){
paratext.classList.add("para")
flag=false
button.textContent="Read More"
    }
    else{
        paratext.classList.remove("para")
button.textContent="Read less"

flag=true;
    }

})