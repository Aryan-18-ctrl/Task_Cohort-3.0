// ! Phase 2 Practice Sheet

// ! Part 1: Arrays (20 Questions)

// ? Find Expensive Products

// let prices= [100,250,500,150,700];

// let ans=prices.filter((elem)=>{
//     return elem >300
// })
// console.log(ans)


// ? Question 2 — Last Student in Class

// let students= ["Aman","Ritik","Priya","Rahul"];

// console.log(students[students.length-1]) // Rahul
// ? Question 3 — Add New Product


// let products= ["Laptop","Mouse","Keyboard"];


// products.push("Monitor")
// console.log(products)

// ?Question 4 — Remove Last Notification

// let notifications= [
// "Order Placed",
// "Order Shipped",
// "Order Delivered"
// ];

// notifications.pop()

// console.log(notifications);

//?  Question 5 — Check User Exists

// let users= ["Aman","Ritik","Priya"];


// console.log(users.includes("Ritik"))

// ? Question 6 — Convert Marks to Percentage

// let marks= [80,90,70];

// let ans=marks.map((elem)=>{
//     return elem+"%"
// })
// console.log(ans)


// ? Question 7 — Count Products


// let cart= [
// "Mouse",
// "Keyboard",
// "Monitor",
// "Laptop"
// ];



// console.log(cart.length) // 4


// ! 🟡 Moderate Level (Q8 - Q14)

//? Question 8 — Student Average

// let marks= [80,90,70,85,95];


// let total= marks.reduce((accum,elem)=>{
//  return accum+elem


// })


// console.log(total/marks.length)


// ?Question 9 — Even Numbers Finder

// let numbers= [1,2,3,4,5,6,7,8];


// let nums=numbers.filter((elem)=>{

//     return elem%2==0

// })

// console.log(nums)


// ?Question 10 — Product Search


// let products= [
// "Laptop",
// "Mouse",
// "Keyboard",
// "Monitor"
// ];


// console.log(products.indexOf("Keyboard")); // 2


// ? Question 11 — Total Revenue


// let sales= [500,700,1000,300];


// let totalEarning=sales.reduce(function(accum,elem){

//     return accum+elem


// })


// console.log(totalEarning)

// ? Question 12 — Uppercase Usernames

// let users= ["ritik","aman","priya"];

// let display=users.map((elem)=>{
//     return elem.toUpperCase()
// })


// console.log(display)



//? Question 13 — Find First Adult

// let ages= [12,15,17,19,22];


// let ans=ages.find((elem)=>{
//     return elem>=18
// })
// console.log(ans) // 19

//? Question 14 — Positive Number Check

// let nums= [5,8,10,3];

// let ans=nums.every((elem)=>{
//     return elem>0
// })
// console.log(ans) // true
   
// ! 🔴 Hard Level (Q15 - Q20)


//? Question 15 — Most Frequent Number


// let numbers= [1,2,3,2,4,2,5,1,1,1];

// let obj={};


// numbers.forEach((elem)=>{

//     if(obj[elem]){

//         obj[elem]=obj[elem]+1;
//     }
//     else{
//         obj[elem]=1
//     }

    
// })


// let maxValues=Math.max(...Object.values(obj))


// for(let keys in obj){

//     if(obj[keys]==maxValues){
//         console.log(keys)
//     }

// }



// ? Question 16 — Second Largest Number


// let nums= [10,50,20,80,40];

// // nums.sort((a,b)=>a-b)


// // console.log(nums[nums.length-2])

// let max=-Infinity;
// let secMax=-Infinity;

// for(let i=0;i<nums.length;i++){

//     if(nums[i]>max){

// secMax=max;
//         max=nums[i]
//     }

//     else if(nums[i]<max && nums[i]>secMax){
//         secMax=nums[i];
//     }


// }


// if(secMax===-Infinity){
//     console.log("thre is no second Largest")

// }
// else{
//     console.log(secMax) // 50
// }



// ?  Question 17 — Remove Duplicates
 
// let ids= [1,2,2,3,4,4,5,5];

// // console.log([...new Set(ids)])



// let ans=ids.filter((elem,idx,arr)=>{
// return arr.indexOf(elem)===idx

// })


// console.log(ans)

// ? Question 18 — Longest Word


// let words= [
// "JavaScript",
// "HTML",
// "CSS",
// "Programming"
// ];


// let ans=words.map((elem)=>{
//     return elem.length
// })

// let max=Math.max(...ans);

// for(let elem of words ){

// if(elem.length==max){
//     console.log(elem)
// }

// }


// ?-------

// let longest = words[0];

// for (let i = 1; i < words.length; i++) {
//     if (words[i].length > longest.length) {
//         longest = words[i];
//     }
// }

// console.log(longest);



//? Question 19 — Rotate Array Right

// let nums= [1,2,3,4,5];

// let a=nums[nums.length-1]


// for(let i=nums.length-1;i>0;i--){

//     nums[i]=nums[i-1]

// }
// nums[0]=a;


// console.log(nums) // [ 5, 1, 2, 3, 4 ]


// ? Question 20 — Best Selling Product


// let sales= ["Mouse","Keyboard","Mouse","Keyboard"]

// let ans=sales.reduce((accum,elem)=>{

// accum[elem]=(accum[elem] || 0)+1;
// return accum


// },{})

// let maxVal=Math.max(...Object.values(ans))
// for(let keys in ans){

//     if(ans[keys]===maxVal){
//         console.log(keys) // Mouse
//     }
// }


// ! Part 2: Objects (20 Questions)


// ! 🟢 Easy Level (Q1 - Q7)


// ?Question 1 — Access User Name


// let user = {
// name:"Ritik",
// age:21,
// city:"Bhopal"
// };

// console.log(user.name)


// ? Question 2 — Update User Age


// let user = {
// name:"Ritik",
// age:21
// };

// user.age=22

// console.log(user)

// ?Question 3 — Add Country


// let user= {
// name:"Ritik",
// city:"Bhopal"
// };

// user.country="India"
// console.log(user)

// ? Question 4 — Delete Property

// let user= {
// name:"Ritik",
// age:21,
// password:"12345"
// };


// delete user.password

// console.log(user)


// ? Question 5 — Check Property Exists


// let product= {
// name:"Laptop",
// price:60000
// };



// console.log(Object.keys(product).includes("price")
// )

// ? Question 6 — Print All Keys


// let car= {
// brand:"BMW",
// model:"X5",
// year:2025

// };

// console.log(Object.keys(car))

// for(let keys in car){

//     console.log(keys)
// }

// ? 7 — Print All Values

// let car= {
// brand:"BMW",
// model:"X5",
// year:2025
// }

// console.log(Object.values(car))


//! 🟡 Moderate Level (Q8 - Q14)

// ? Question 8 — Print User Information Dynamically

// let user= {
// name:"Ritik",
// age:21,
// city:"Bhopal"
// };

// for(let keys in user){
// console.log(keys, ": " , user[keys])

// }

// ? Question 9 — Employee Salary Increase

// let employee= {
// name:"Aman",
// salary:50000
// };


// employee.salary=employee.salary+(employee.salary*10/100)
// console.log(employee)

//? Question 10 — Nested Object Access

// let user= {
// name:"Ritik",
// address: {
// city:"Bhopal",
// state:"MP"
// }
// };
// console.log(user.address?.city)   // Bhopal



//? Question 11 — Object Destructuring

// let student= {
// name:"Priya",
// age:20,
// course:"BCA"
// };

// const {name , age}=student;

// console.log(name)
// console.log(age)

// ? Question 12 — Rename During Destructuring


// let student= {
// name:"Priya",
// age:20
// };

// const {name:studentName,age: studentAge}=student

// console.log(studentName , studentAge)

//? Question 13 — Merge User and Address


// let user= {
// name:"Ritik",
// age:21
// };


// let address= {
// city:"Bhopal",
// state:"MP"
// };


// let  userData={...user,...address}
// console.log(userData)


//? Question 14 — Count Object Properties

// let user= {
// name:"Ritik",
// age:21,
// city:"Bhopal",
// country:"India"
// };


// console.log(Object.keys(user).length)


// ! 🔴 Hard Level (Q15 - Q20)

// ! These require real-world logic and object manipulation.

// ? Question 15 — Highest Paid Employee


// let
// employees= {
// aman:25000,
// ritik:50000,
// priya:45000,

// };


// let arrVal=Object.values(employees)

// let maxSalary=Math.max(...arrVal)

// for(let keys in employees){
// if(employees[keys]===maxSalary){
//     console.log(keys)
//     break;
// }

// }


// ? Question 16 — Most Used Programming Language


// let votes= {
// JavaScript:25,
// Python:30,
// Java:15,
// Cpp:10
// };


// let maxVotes=Math.max(...Object.values(votes))

// for(let keys in votes){

//     if(votes[keys]===maxVotes){
//         console.log(keys)
//     }
// }


//?  Question 17 — Reverse Key Value


// let countries= {
// India:"Delhi",
// Japan:"Tokyo",
// France:"Paris"
// };

// let reversed={}

// for(let  [keys , values] of Object.entries(countries)){

// reversed[values]=keys
// }
// console.log(reversed)

// *-- ---------------------------------

// let reversed={}

// for(let keys in countries){


//     reversed[countries[keys]]=keys


// }
// console.log(reversed);



// ? Question 18 — Student Marks Summary



// let marks= {
// math:90,
// science:80,
// english:85
// };


// let totalMarks=Object.values(marks).reduce((accum,elem)=>{
//     return accum+elem
// },0)
// console.log(totalMarks);




//? Question 19 — Find Missing Property



// let user= {
// name:"Ritik",
// age:21
// };


// if(!user.hasOwnProperty("email")){

// user.email="Not Provided"

// }


// console.log(user)


// ? Question 20 — Product Inventory Analyzer 



// let inventory= {
// mouse:25,
// keyboard:10,
// monitor:5,
// laptop:2
// };

// let stockArr=Object.values(inventory);

// let totalItemaINStock=stockArr.reduce((accum,elem)=>{
//     return accum+elem
// },0)

// console.log(totalItemaINStock) // 42


// let maxStock=Math.max(...stockArr)
// let minStock=Math.min(...stockArr)


// for(let keys in inventory){

//     if(maxStock===inventory[keys]){
//         console.log(keys)
//     }
// if(minStock===inventory[keys]){
//     console.log(keys)
// }


// }



// ! Part 3: Functions (20 Questions)


// ! 🟢 Easy Level (Q1 - Q7)

// ** These questions focus on understanding function
//*  creation, parameters, arguments, and return values.



// ? Question 1 — Greeting Function

// function greet(name){
// console.log(`Hello ${name}`)
// }

// greet("Ritik")



// ? Question 2 — Add Two Numbers

// function add(a,b){

//     return a+b;

// }
// console.log(add(10,20))





// ?  Question 3 — Find Square


// let square=(num)=>{


//     return num*num

// }

// console.log(square(5))


// ? Question 4 — Check Even Number

// function isEven(num){

//     if(num%2==0){
//         return true
//     }

//     else {
//         return false
//     }
// }

// console.log(isEven(4))


// ? Question 5 — Default Username

// function greet(name="Guest"){
//     console.log(`Hello ${name}`)

// }

// greet()

// ? Question 6 — Celsius to Fahrenheit


// function convertTemp(c){
   
//     let  f=(c*9/5)+32

//     return f;
    

// }



// console.log(convertTemp(100));

// ? Question 7 — Arrow Function Practice


// let functionMultiply=(a,b)=>{

//     return a*b

// }

// console.log(functionMultiply(3,4))

// ? 🟡 Moderate Level (Q8 - Q14)

// function calculateDiscount(price){
// let discountedPrice= price -(price*10/100);
// return discountedPrice;
// }


// console.log(calculateDiscount(500)) // 450


//? Question 9 — Largest of Three Numbers

// function findLargest(a,b,c){
//     if(a>b && a>c){
//         console.log(a)
//     }
// else if(b>a && b>c){
//     console.log(b)
// }
// else {
//     console.log(c)
// }

// }

// findLargest(10,50,20)

// ? Question 10 — Reverse String


// function reverseString(str){


//     let str2=""
//     for(let i=str.length-1;i>=0;i--){
// str2=str2+str.charAt(i)

//     }
//     return  str2

// }

// console.log(reverseString('hello') )


// ? Question 11 — Count Vowels


// function countVowels(str){
//     str=str.toLowerCase()
// let count=0;
//     for(let i=0;i<str.length;i++){
//         if(str.charAt(i)=='a' || str.charAt(i)=='e' || str.charAt(i)=='i'  || str.charAt(i)=='o' || str.charAt(i)=='u'  ){
//             count++;
//         }
//     }
//             return count;

// }

// console.log(countVowels("javascript"))

// ? Question 12 — Generate Username


// function generateUsername(name){
//   str2= name.toLowerCase().replace(" ","_")
//   return str2;

// }

// console.log(generateUsername( "Ritik Rajput"))


// ? Question 13 — Dynamic Sum Function


// function sum(...numbers){

// return numbers.reduce((accum,elem)=>{
//     return accum+elem
// },0)
// }

// console.log(sum(1,2,3,4)) // 10

// ? Question 14 — Login Validation

// function login(username,password){
// if(username=="admin" && password=="1234"){
//     return "Login Successful"
// }    
// else{
//     return "Invalid Credentials"
// }
// }



// console.log(login("admin","1234"))
// console.log(login("admin","1999"))


// ! 🔴 Hard Level (Q15 - Q20)


// ! These questions require problem-solving and function composition.

// ? Question 15 — Factorial Function

// function factorial(n){

//     let fact=1;
//     for(let i=1;i<=n;i++){
//         fact=fact*i

//     }
//     return fact;

// }

// console.log(factorial(5));



// ? Question 16 — Palindrome Checker


// function isPalindrome(str){
// str=str.toLowerCase()

// let str2=str.split("").reverse().join("")

// if(str2===str){
//     return true;
// }

// return false

// }

// console.log(isPalindrome("madam"))


// ? Question 17 — Password Strength Checker

// function checkPassword(password){

//     if(password.length<8){
//         return "Weak"
//     }

//     for(let i=0;i<password.length;i++){

//         if(password.charAt(i)>="0" && password.charAt(i)<="9"){
//             return "Strong"
//         }
    
//     }

//     return "Weak"


// }
// console.log(checkPassword("aryangu12"));



// ? Question 18 — Function Returning Function


// function makeMultiplier(multiplier){

//     return function inner(num){

//         return multiplier*num

//     }


// }


// let double=makeMultiplier(2)

// console.log(double(10)) // 20


// ? Question 19 — Callback Function

// function processUser(name,callback){
//  console.log("Processing user...")

// return callback(name)

// }

// function welcomeUser(name){

// return `Welcome ${name}`

// }

// console.log(processUser("Ritik",welcomeUser));


//?  Question 20 — Shopping Bill Generator

// let items =[
// { name:"Mouse", price:500 },
// { name:"Keyboard", price:1000 },
// { name:"Monitor", price:10000 }
// ]


// function generateBill(items){
// return items.map((elem)=>{
//     return elem.price
// }).reduce((accum,elem)=>{
//    return accum+elem
// })




// }


// console.log(generateBill(items))

// ! Part 4: Arrays + Objects + Functions (20 Questions)




// ! 🟢 Easy Level (Q1 - Q7)


// ? Question 1 — Find Adult Users



// let users= [
// { name:"Ritik", age:20 },
// { name:"Aman", age:16 },
// { name:"Priya", age:25 }
// ];



// function getAdults(users){

//  return   users.filter((elem)=>  elem.age>=18
// )

// }


// console.log(getAdults(users)
// )


// ? Question 2 — Product Names Extractor


// let products= [
// { name:"Laptop", price:50000 },
// { name:"Mouse", price:500 }
// ];

// function getProductNames(products){

//  return   products.map((elem)=>{
//         return elem.name 
//     })
// }


// console.log(getProductNames(products)
// )


// ? Question 3 — Find User By Name

// let users= [
// { name:"Ritik" },
// { name:"Aman" },
// { name:"Priya" }
// ];



// function findUser(users,username){

//   return   users.find((elem)=>{
//         return elem.name===username
//     })


// }

// console.log(findUser(users,"Priya"));



// ? Question 4 — Total Marks

// let students= [
// { name:"Ritik", marks:80 },
// { name:"Aman", marks:90 },
// { name:"Priya", marks:70 }
// ];



// function getTotalMarks(students){

//     return students.map((elem)=>{
//         return elem.marks;
//     }).reduce((accum,elem)=>{
//         return accum+elem
//     })

// }


// console.log(getTotalMarks(students)) // 240

// ? Question 5 — Available Products

// let products= [
// { name:"Mouse", stock:10 },
// { name:"Keyboard", stock:0 },
// { name:"Monitor", stock:5 }
// ];


// function availableProducts(products){

//   return  products.filter((elem)=>{
//         return elem.stock>0

//     })

// }

// console.log(availableProducts(products))



//? Question 6 — Add New Student


// let students = [
//     { name: "Ritik", course: "BCA" },
//     { name: "Aman", course: "BTech" }
// ];

// function addStudent(students,student){


// students.push(student)
// }

// let newStudent={name:"Shivani", course:"BTech"}

// addStudent(students,newStudent)

// console.log(students)

// ? Question 7 — Count Premium Products

// let products= [
// { name:"Laptop", price:50000 },

// { name:"Phone", price:30000 },
// { name:"Mouse", price:500 }
// ];

// function premiumProducts(products){

//    return  products.filter((elem)=>elem.price>10000)

// }

// console.log(premiumProducts(products)
// )

// ! 🟡 Moderate Level (Q8 - Q14)

//? Question 8 — Shopping Cart Total



// let cart= [
// { name:"Mouse", price:500, qty:2 },
// { name:"Keyboard", price:1000, qty:1 },
// { name:"Monitor", price:10000, qty:1 }
// ];



// function getCartTotal(cart){


//    return  cart.reduce((accum,elem)=>{
//         return accum+elem.price*elem.qty

//     },0)

// }
// console.log(getCartTotal(cart)) // 12000


// ? Question 9 — Student Average Generator


// let students= [
// { name:"Ritik", marks: [80,90,85] },
// { name:"Aman", marks: [70,75,80] }
// ];

// function getAverageMarks(students){ 

// return  students.map((elem)=>{
//    let totalMarks= elem.marks.reduce((accum,elem)=>accum+elem)

//    let avg=totalMarks/elem.marks.length

//    return {name:elem.name,
//     average:avg
//    }
// }
// )


// }
// console.log(getAverageMarks(students)
// )

// ? Question 10 — Inventory Search

// let
// inventory= [
// { id:1, name:"Laptop" },
// { id:2, name:"Mouse" },
// { id:3, name:"Monitor" }
// ];

// function findProductById(inventory,id){

//  return    inventory.find((elem)=>{
//         return elem.id==id
//     })




// }
// console.log(findProductById(inventory,2))

// ? Question 11 — Usernames Generator

// let users= [
// { name:"Ritik Rajput" },
// { name:"Aman Gupta" }
// ];

// function generateUserName(users){

//    return users.map((elem)=>{
//         return  elem.name.replace(" ","_")
//     })

// }


// console.log(generateUserName(users)
// )



// ? Question 12 — Highest Scoring Student

// let students= [
// { name:"Ritik", marks:85 },
// { name:"Aman", marks:95 },
// { name:"Priya", marks:75 }
// ];

// function highestScoringStudent(students){

//  let ans=   students.map((elem)=>{
//         return elem.marks
//     })

// let maxMarks=Math.max(...ans)

// for(let items of  students){
//     if(items.marks===maxMarks){
//         return items.name
//     }
// }



// }


// console.log(highestScoringStudent(students)
// )


// ? Question 13 — Update Product Stock

// Array of product objects
// let inventory = [
//     { id: 101, name: "Laptop", stock: 15 },
//     { id: 102, name: "Mouse", stock: 50 },
//     { id: 103, name: "Keyboard", stock: 25 }
// ];

// function updateStock(inventory,id,quantity){

//  let product=   inventory.find((elem)=>{

//     return elem.id===id


//     })

//     if(product){
//         product.stock=quantity
//     }
// }


// updateStock(inventory,103,15)

// console.log(inventory)

// ? Question 14 — Sort Students by Marks

// let students=[
// {name:"A", marks:70},
// {name:"B", marks:95},
// {name:"C", marks:80}
// ]

// students.sort((a,b)=>b.marks-a.marks)

// console.log(students)

// ! 🔴 Hard Level (Q15 - Q20)

// ! These are close to actual frontend interview questions.

// ? Question 15 — Student Grade Report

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
   
//    return students.map((elem)=>{

//       let total=  elem.marks.reduce((accum,elem)=>{
//             return accum+elem
//         },0)

//         let average=total/elem.marks.length
//         return {
//             name:elem.name,
//             average:average,
//             grade:average>=90?"A" : average>=80 ? "B" :"C"
//         }

//     })
    

// }

// console.log(generateReport(students))


// ? Question 16 — Product Revenue Analyzer



// let products= [
// {
// name:"Mouse",
// price:500,
// sold:20
// },
// {
// name:"Keyboard",
// price:4000,
// sold:10
// }
// ];

// * 1. Revenue per product

// function Revenue(products){

//  return   products.map((elem)=>{

//         return { 
//             name:elem.name,
//             revenue:elem.price*elem.sold
//         }

//     })

// }

// let revenueObj=Revenue(products)
// console.log(revenueObj)


// * 2. Total Revenue

// function totalRevenue(products){

// return products.reduce((accum,elem)=>{
//     return accum+elem.price*elem.sold
// },0)


// }

// console.log(totalRevenue(products))// 50000


// * 3. Best Selling Product


// function bestSellingProduct(products){

//    let res= products.map((elem)=>{
//         return elem.sold
//     })

// let maxVal=Math.max(...res);

// return products.find((elem)=>{ 
//   return  elem.sold===maxVal
// })

// }
// console.log(bestSellingProduct(products))


// ? Question 17 — Attendance System

// let students= [
// { name:"Ritik", present:true },
// { name:"Aman", present:false },
// { name:"Priya", present:true }
// ];

// // present count

// function countPresent(students){

// let ans= students.filter((elem)=>{
// return elem.present
// })


// return ans.length


// }

// console.log(countPresent(students) //2
// )


// // absent count

// function countAbsent(students){

// let ans= students.filter((elem)=>{
// return !elem.present
// })

// return ans.length


// }

// console.log(countAbsent(students)
// )

// //  all presents 

// function  getPresentStudents(students){

// return students.filter((elem)=>{
//     return elem.present==true
// })
    

// }

// console.log(getPresentStudents(students))

// ? Question 18 — Library Management System


// let library=[];

// function addBook(title){
// let book={
// id:library.length+1,
// title:title,
// borrowed:false
// }

// library.push(book)

// }

// addBook("Atomic Habits")
// addBook("Harry potter")


// //  Bowrrow book


// function borrowBook(library,id){

//   let book=  library.find((elem)=>{
//         return elem.id===id
//     })


//     if(book){
    
//    book.borrowed=true

//     }


// }



// borrowBook(library,1)

// // return book

// function returnBook(library,id){

//      let book=  library.find((elem)=>{
//         return elem.id===id
//     })


//     if(book){
    
//    book.borrowed=false

//     }

// }

// returnBook(library,2)


// //   available books

// function showAvailableBooks(library){

//   return  library.filter((elem)=>{
//         return elem.borrowed==false
//     })

// }

// console.log(showAvailableBooks(library))



// ?Question 19 — Order Management System

// let orders=[]
// function createOrder(customer,amount){
// let orderDetail={
// id:orders.length+1,
// customer:customer,
// amount:amount,
// status:"Pending"
// }

// orders.push(orderDetail)
// }

// createOrder("Ritik",4000)
// createOrder("Aman",7000)
// createOrder("riya",7090)
// createOrder("Shubhum",4000)



// // console.log(orders)



// // update orders

// function updateStatus(orders,id){

//  let pd=   orders.find((elem)=>{
//         return elem.id===id
//     })

//     if(pd){
//         pd.status="Completed"
//     }



// }

// updateStatus(orders,2)
// updateStatus(orders,3)


// console.log(orders)


// // getPending Orders

//  function getPendingOrders(orders){
// return orders.filter((elem)=>{
//     return elem.status==="Pending"
// })
// }

// console.log(getPendingOrders(orders))



// function getCompletedOrders(orders){
// return orders.filter((elem)=>{
//     return elem.status==="Completed"
// })
// }

// console.log(getCompletedOrders(orders))


// ? Question 20 — Mini E-Commerce System
//*(Interview Level)


let Products=[]

function addProduct(name,price,stock){
let item={
id:Products.length+1,
name:name,
price:price,
stock:stock,
}
Products.push(item)
}

addProduct("laptop",43000,20)
addProduct("Mouse",1000,10)
addProduct("Keyboard",2000,50)


// console.log(Products)


// removeProduct()


function removeProduct(id){

   Products= Products.filter((elem)=>{
        return elem.id!==id
    })

}
removeProduct(2)



// updateStock()

function updateStock(ProductList,id){

   let item= ProductList.find((elem)=>{
       return elem.id==id
    })
if(item){
    item.stock=4
}

}

updateStock(Products,3)

// purchaseProduct() :  Handle Customer Purchases (Reduces stock dynamically)

function purchaseProduct(ProductList,id){
  let item= ProductList.find((elem)=>{
       return elem.id==id
    })
if(item){
    item.stock=item.stock-1
}


}


purchaseProduct(Products,2)
purchaseProduct(Products,1)


//  Calculate total current asset valuation of warehouse

function getInventoryValue(ProductList){
   return   ProductList.reduce((accum,elem)=>{
        return accum+elem.price*elem.stock
    },0)

}


console.log("Final Warehouse Inventory:", Products);
console.log("Total Asset Portfolio Worth:", getInventoryValue(Products));