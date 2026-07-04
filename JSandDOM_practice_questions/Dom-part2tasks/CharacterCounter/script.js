let textarea=document.querySelector("textarea")
let charleft=document.querySelector(".charleft")


textarea.addEventListener("input",()=>{
    let textlength=textarea.value.length
    if(textlength>50){
    alert("character limit exceeds")
    return ;
}


charleft.textContent=50-textlength

    if (50 - textlength <= 10) {
        charleft.style.color = "orange";
    } else {
        charleft.style.color = "black";
    }

})