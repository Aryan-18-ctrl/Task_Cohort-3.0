// let btn1=document.querySelector("#btn1");
// let btn2=document.querySelector("#btn2");

// let counter=document.querySelector("#count");

// let count=0;
// btn1.addEventListener("click",()=>{
//     count++
//     counter.textContent=count;

// })

// btn2.addEventListener("click",()=>{
//         count--
//     counter.textContent=count;

// })



// let textarea=document.querySelector("textarea");

// let para=document.querySelector("#para")



// textarea.addEventListener("input",()=>{
//   let   values=textarea.value.length
//     para.textContent=`Characters:${values}`
// })



//?---------------------------------------
// let btn=document.querySelector("#btn");
// let input=document.querySelector("input")
// let ul=document.querySelector("#ul");


// btn.addEventListener("click",()=>{
//     if(input.value.trim()===""){
//         alert("fill field first")
//         return ;
//     }
//     let list=document.createElement("li")
// list.innerText=input.value;
// ul.append(list)
// input.value=""
// })


//?-----------------------------------------

// const imageUrls = [
//   "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
//   "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500",
//   "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500",
//   "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500",
//   "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500",
//   "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500",
//   "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=500",
//   "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=500"
// ];



// let btn=document.querySelector("#btn");
// let img=document.querySelector("img")
// let idx=0;
// btn.addEventListener("click",()=>{

//             idx++;
//               if(idx>=imageUrls.length-1){
//             idx=0
//     }
// img.src=imageUrls[idx]
    

    

// })


// ?---------------------------------------
// let btn=document.querySelector("#btn");
// btn.addEventListener("click",()=>{
//     document.body.classList.toggle("bgchange")
//     if(document.body.classList.contains("bgchange")){
//     btn.innerText="☀️ Light Mode"
//     btn.style.backgroundColor="yellow"

// }
// else{

//         btn.innerText="🌙 Dark Mode"
// btn.style.backgroundColor="gray"
// }
// }

// )


// ? -----------------------------------------------

let inputcourse=document.querySelector(".inputcourse");
let inputname=document.querySelector(".inputname")
let form =document.querySelector("form");
let cardDiv=document.querySelector("#students")

let studentData=[]
let currIdx=null;

let renderCard=()=>{


   if(studentData.length === 0){
        cardDiv.innerHTML = "<h2>No data yet</h2>";
        return;
    }
    cardDiv.innerHTML=""
    studentData.forEach((elem,idx)=>{
    cardDiv.innerHTML+=`<div class="card">
    <p class="sname">Name : <span>${elem.name}</span></p>
        <p class="scourse">Course : <span>${elem.course}</span></p>
       <div class="bvtndiv">
    <button onclick="handleDelete(${idx})" class="del">Delete</button>
    <button onclick="handleEdit('${elem.name}')" class="edit">Edit</button>
</div>
</div>`
})


}



renderCard()

let addCards=(e)=>{

    e.preventDefault()

    let name=inputname.value;
    let course=inputcourse.value

    if(name.trim()==="" || course.trim()===""){
        alert("fill all fields")
        return ;
    } 

    if(currIdx!=null){
       studentData[currIdx]={
        name,course
       } 
       currIdx=null
    }
else{
    studentData.push({
    name,course

})
}

renderCard()


form.reset()

}


form.addEventListener("submit",addCards)



function handleDelete(idx){
    studentData.splice(idx,1)
renderCard()

}


let handleEdit=(name)=>{
 let student= studentData.find((elem)=>{
        return elem.name===name
    })

    let idx=studentData.findIndex((elem)=>{
          return elem.name===name
    })
 inputname.value=student.name
inputcourse.value=student.course

currIdx=idx

}