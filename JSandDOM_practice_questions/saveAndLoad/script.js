let textarea=document.querySelector("textarea");
let button=document.querySelector("button")


textarea.value=localStorage.getItem("text") || ""

function saveToLocal(){

    localStorage.setItem("text",textarea.value)
    textarea.value=""
}






button.addEventListener("click",saveToLocal)

