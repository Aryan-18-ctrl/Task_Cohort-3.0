let button=document.querySelectorAll("button");
let contentarea=document.querySelector(".contentarea")

let conthome=document.querySelector(".conthome")
let contabout=document.querySelector(".contabout")
let contcontact=document.querySelector(".contcontact")

button.forEach((elem)=>{
    elem.addEventListener("click",(e)=>{
        if(elem.dataset.tab==="home"){
            conthome.classList.add("active")
            conthome.classList.remove("content")
                    contabout.classList.add("content")
                                            contcontact.classList.add("content")


        
}
 else if(elem.dataset.tab==="about"){
                        contabout.classList.add("active")

        contabout.classList.remove("content")

                    conthome.classList.add("content")
                                            contcontact.classList.add("add")


}
else{
            contcontact.classList.remove("content")
                        conthome.classList.remove("add")
                                                contcontact.classList.remove("add")

                                contabout.classList.add("content")




}
    })

})