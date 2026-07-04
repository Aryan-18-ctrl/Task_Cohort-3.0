let positive=document.querySelector(".pos")
let negative=document.querySelector(".neg")
let count=document.querySelector(".count")
let counter=0;
positive.addEventListener("click",()=>{
if(counter<20){
    counter++
}

count.textContent=counter;


})


negative.addEventListener("click",()=>{
    if(counter>0){
        counter--;
count.textContent=counter;

    }


})




