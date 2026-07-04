let answer=document.querySelector(".ans");
let button=document.querySelector("button");

button.addEventListener("click", () => {
    answer.classList.toggle("show");
  if(answer.classList.contains("show")){
    button.innerText="Open"
  }
  else{
    button.innerText="Close"

  }
});