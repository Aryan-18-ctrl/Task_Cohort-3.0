
const images = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1511497584788-876760111969",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e"
];




let img=document.querySelector("img")
let left=document.querySelector(".left");
let right=document.querySelector(".right");
let interval;
    let idx=0;


    function rightFunc(){
    
    idx++;



        if(idx>=images.length){
    idx=0;
}
        img.src=images[idx] ; 

    }


    

    function leftFunc(){
    idx--;


     if (idx < 0) {
        idx = images.length - 1;
    }
        img.src= images[idx]; 
 

    }





function crousel(){
    clearInterval(interval)
    right.addEventListener("click",rightFunc)


    left.addEventListener("click",leftFunc) 
   


 interval=   setInterval(()=>{
    rightFunc()
},2000)


}

crousel()




