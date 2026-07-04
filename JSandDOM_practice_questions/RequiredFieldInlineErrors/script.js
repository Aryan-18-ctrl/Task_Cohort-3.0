let form=document.querySelector("form")

let req1=document.querySelector(".req1")
let req2=document.querySelector(".req2")




form.addEventListener("submit",(e)=>{
    e.preventDefault();
        let hasError = false;

    if(form[0].value.trim()==="" ){
req1.textContent="field can't be empty *"
hasError=true;
    } 
    else{
        req1.textContent=""


    }
    if(form[1].value.trim()==="" ){
req2.textContent="field can't be empty *"
hasError=true; 

    }
       else{
        req2.textContent=""

    }

    if(hasError)return  


console.log(form[0].value)
console.log(form[1].value)


    

 form[0].value=""
form[1].value=""


})