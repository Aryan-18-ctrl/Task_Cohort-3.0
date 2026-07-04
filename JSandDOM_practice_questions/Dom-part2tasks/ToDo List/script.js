let input =document.querySelector("input");
let add=document.querySelector(".add")
let ul=document.querySelector("ul")




let removeItem=(e)=>{
e.target.closest("li").remove();
}


add.addEventListener("click",(e)=>{
    if(input.value.trim()===""){
        alert("fill all fields");
        return ;
    }

    let list =document.createElement("li")
    list.innerHTML=`<span>${input.value}</span> <span class="btnspan"><button onClick="removeItem(event)">Delete</button><button>Edit</button></span>`;
ul.append(list)

list.addEventListener("click",(e)=>{
let textSpan = e.target.closest("li").firstElementChild;

    textSpan.classList.toggle("taskhandle");
    
})


input.value=""
})

