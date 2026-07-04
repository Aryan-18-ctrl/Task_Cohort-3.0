let hour=document.querySelector(".hour");
let min=document.querySelector(".min");
let sec=document.querySelector(".sec");
let ampm=document.querySelector(".ampm")
function time(){
    const date=new Date();
    let hours=date.getHours()
hour.textContent =hours;
min.textContent=date.getMinutes();
sec.textContent=date.getSeconds()
if(hours>=12){
    ampm.textContent="PM"
}
else{
    ampm.textContent="AM"
}

}



setInterval(()=>{
    time(); 

},1000)  ; 