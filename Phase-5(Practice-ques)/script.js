// ! Phase 5 Practice Questions
//! 🟢 Easy Level (Q1 - Q4)

// ?  Question 1 — Synchronous vs
//?Asynchronousconsole.log("Start");


// console.log("Start");
// setTimeout(() => {
// console.log("Timer");
// },2000);
// console.log("End");
// //start
// //End
// // Timer


// ? Question 2 — Simple Callback
// function greet(name){

// console.log(`Hello ${name}`);
// }

// function welcome(callback){
//     callback("Ritik")

// }
// welcome(greet)

// ?Question 3 — setTimeout with Arguments

// function greet(name){
//     setTimeout(()=>{
//             console.log(`Hello ${name}`)

//     },2000)
// }

// greet("Ritik");

// ? Question 4 — Stop a Timer

// let popupTimer=setTimeout(function(){
// console.log("Show Pop-up")
// },5000);
// clearTimeout(popupTimer)


// ! 🟡 Moderate Level (Q5 - Q8)

//? Question 5 — Countdown Timer

// let count=5;
// let intervalId=setInterval(()=>{
//     console.log(count)
//         count--
// if(count<=0){
//     console.log("Done");
//     clearInterval(intervalId)
// }

// },1000);


// ! Question 6 — Fake API Call

// function fetchUser(callback){
//     console.log("Fetching user...")
//   setTimeout(()=>{
//  let user = {
//             id: 1,
//             name: "Ritik"
//         };
//         callback(user)

// },2000)


// }

// let user=(user)=>{
  
//     console.log(user)


// }
// fetchUser(user)

// ? Question 7 — Create Your First Promise

//   let p=new Promise((resolved)=>{
    
//     setTimeout(()=>{
// resolved("Data Received")
//     },2000)

//   });

// p.then((res)=>{
//     console.log(res)
// }).catch((rej)=>{
//     console.log(rej)
// }).finally(()=>{
//     console.log("completed")
// })


// ? Question 8 — Promise Rejection
//   let p=new Promise((resolved,rejected)=>{
    
//     setTimeout(()=>{
// rejected("Server Down")
//     },2000)



//   });

// p.then((res)=>{
//     console.log(res)
// }).catch((rej)=>{
//     console.log(rej)
// })


// ! 🔴 Hard Level (Q9 - Q12)

//?  Question 9 — Promise Chaining


// function addTen(num){

//     return  new  Promise ((resolved,rejected)=>{

//         resolved(num)
        

//     })

// }

// addTen(0).then((res)=>{
//     console.log(res+10)
//     return res+10;
// }).then((res)=>{
//     console.log(res+10)
//     return res+10;

// }).then((res)=>{
//     console.log(res+10);
// })


// ? Question 10 — Async/Await Conversion

// function fetchData() {
//  return new Promise((resolve,reject) => {
//  if(true){
//     setTimeout(() => {
//  resolve("Data Received");
//  }, 2000);
//  }
//  else{
//     reject("something went wrong")
//  }
//  })
// }

// async function fetch(){
//               try{
//           let response= await  fetchData()
// console.log(response)
//      }
// catch(err){
//     console.log(err)
// }

// }

// fetch()

// ?Question 11 — Event Loop Prediction

// console.log("A");

// setTimeout(() => {
// console.log("B");
// },0);
// Promise.resolve()
// .then(() => {
// console.log("C");
// });
// console.log("D");

//A
//D
//C
//B

// ? Question 12 — Fetch + JSON (Mini Project)


// async function fetchData(){
//     try{
//         let response= await fetch("https://jsonplaceholder.typicode.com/users/1")
//          if (!response.ok) {
//             throw new Error("Request Failed");
//         }
//     let data=await response.json()
// console.log(data.name)        }

//     catch(err){
//         console.log(err)
//     }
// }
// fetchData()

// ? � Bonus Interview Question

// console.log("Start");
// setTimeout(() => {
// console.log("Timeout");
// },0);
// Promise.resolve()
// .then(() => {
// console.log("Promise 1");
// })
// .then(() => {
// console.log("Promise 2");
// });
// console.log("End");

// Start
// End 
// Promise 1
// Promise 2
// Timeout