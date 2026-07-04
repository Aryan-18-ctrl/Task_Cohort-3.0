let button=document.querySelector("button")

let arr=["red","green","blue","pink","orange"]


let count=0;
button.addEventListener("click",()=>{
    document.body.style.backgroundColor=arr[count]
    count++;
if(count===arr.length){
count=0;
}
})