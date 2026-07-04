// let price = [100 , 250, 500,150,700];

// let ans=price.filter((elem)=>{
// return elem>300
// })


// console.log(ans);

// ?-------------------------------------

// let marks=[80,90,70,85,95];

// let avg=marks.reduce((accum,elem)=>{ 
//     return (accum+elem)
// },0)

// console.log(avg/marks.length) // 84


// ?-------------------------------------
//!  most frequent number
    

// let numbers=[1,2,3,2,4,2,5,1,1,1]

// let obj={};

// numbers.forEach((elem)=>{

//     if(obj[elem]){
//         obj[elem]=obj[elem]+1
//     }
//     else{
//         obj[elem]=1
//     }



// })
// // console.log(obj)
// let values=Object.values(obj)
// let maxFreq=Math.max(...values)

// for(let keys in obj){

//     if(obj[keys]===maxFreq){
//         console.log(keys)
//     }
// }




// ! Modify age


// let  user={
//     name:"Ritik",
//     age:26
// }
    
// user.age=21

// console.log(user)

// ! print user information


let  user={
    name:"Ritik",
    age:26,
    city:"Bhopal"
}


// for(let item in user){

//     console.log(item + " : " +user[item])
// }


// ! Employee with highest  salary

// let employees={

//     aman:25000,
//     ritik:50000,
//     priya:45000


// }


// let valueArr=Object.values(employees)

// let max=valueArr[0]
// for(let i=0;i<valueArr.length;i++){
// if(valueArr[i]>max){
//     max=valueArr[i]
// }
// }
// for(let keys in employees){

//     if(employees[keys]===max){
//         console.log(keys) // ritik
//     } 
// }  
 


// ! functions -------------------------


// function greet(name){
// console.log(`Hello ${name}`)

// }

// greet("Ritik")


//?---------------------------------------

// function calculateDiscount(price){

//     return price-(price*10/100);

// }


// console.log(calculateDiscount(500)) // 450



//?---------------------------------------
// !Rest operator

// function sum(...nums){

//    return  nums.reduce((accum,elem)=>{
//         return accum+elem

//     })

// }

// console.log(sum(1,2,3) // 6
// )

// ?   ---------------------------

// let users=[

// {name:"Ritik",age:20},
// {name:"Aman" , age:16},
// {name:"Priya" , age:25}

// ]

// function getAdults(users){

//     return  users.filter((elem)=>{

//         return elem.age>=18

//     })

// } 

// console.log(getAdults(users))

// ! Shopping cart total 


// let cart= [
// { name:"Mouse", price:500, qty:2 },
// { name:"Keyboard", price:1000, qty:1 },
// { name:"Monitor", price:10000, qty:1 }
// ];

// ? using for loop ---------------------

// function getCartTotal(cart){

//     let sum=0;
//     for(let i=0;i<cart.length;i++){
// sum=sum+(cart[i].price)*cart[i].qty
//     }
//     return sum

// }
// console.log(getCartTotal(cart))

// ? using reduce ------------------------

// function getCartTotal(cart){
// return cart.reduce((accum,elem)=>{
//     return accum+elem.price*elem.qty

// },0)
// }


// console.log(getCartTotal(cart))  // 12000

// !  Student Grade Report----------------

// let students= [
// {
// name:"Ritik",
// marks: [80,90,85]
// },
 
// {
// name:"Aman",
// marks: [50,40,60]
// }
// ];


// function generateReport(students){

//    return  students.map((elem)=>{
// let total= elem.marks.reduce((accum,elem)=> accum+elem


// ,0)
// let avg=total/elem.marks.length
// return {name:elem.name,
//     average:avg,
//     grade:avg>=85?"A" : avg>=75 ? "B" :"C"
// }

//  })

// }

// console.log(generateReport(students))  



//!-----------------Mini Library Management System----------------

// let books=[]


// function addBook(title,author){

//     let newBook={
//         id:books.length+1,
//         title:title,
//         author:author,
//         isBorrowed:false,
//     }
// books.push(newBook)


// }

// addBook("Atomic Habits", "James Clear")
// addBook("Harry potter", "jk Rawlings")
// addBook("Harry potter", "jk Rawlings")




// //  borrow book 

// function borrowBook(id,books){

// let book=books.find((elem)=>{

//     return elem.id===id


// })

// if(book){

//     book.isBorrowed=true
// }



// }

// borrowBook(1,books)
// borrowBook(2,books)
// borrowBook(3,books)





// //  return book 


// function returnBook(id,books){

//  let book=   books.find((elem)=>{
//         if(elem.id===id){

//             return elem
//         }
//     })

//     if(book){

//         book.isBorrowed=false
//     }


// }

// returnBook(3,books)


// // showAvailable books



// function showAvailableBooks(books){
// let availableBoook= books.filter((elem)=>elem.isBorrowed===false) 

// return availableBoook

// }    



// console.log(showAvailableBooks(books)) ;  


// !  Student Grade Report


// let students= [
// {
// name:"Ritik",
// marks: [80,90,85]
// },
 
// {
// name:"Aman",
// marks: [50,40,60]
// }
// ];


// function generateReport(students){

//    return  students.map((elem)=>{
// let total=elem.marks.reduce((accum,elem)=>{

// return accum+elem ;

//         },0)

//         let avg=total/elem.marks.length;
//         return {
//             name:elem.name,
//             average:avg,
//             grade:avg>=85?"A" : avg>=75?"B" : "C"
            

//         }

//     })

// }


// console.log(generateReport(students))