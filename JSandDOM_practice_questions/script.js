
//!  -----------JavaScript & DOM Practice Questions-----------


// ? Part 1 - JavaScript Tasks (Tasks 1-15)
//? EASY LEVEL (Tasks 1–5)




// function evenOdd(n){

//     if(n%2==0){
//         return "even"
//     }
//     else{
//         return "odd"
//     }

// }


// console.log(evenOdd(-2)) // even

// ? ------------------------------

// function greetingGenerator(name,age){
// return `Hello ${name} you are ${age} years old.`
// }
// console.log(greetingGenerator("Riya",21))


// ?----------------------------------------

// function areaRect(width,height){
//     return width*height
    
// }


// console.log(areaRect(23,12)
// )

// ?----------------------------------------

// let outer=()=>{
// let count=0;
//     let inner =()=>{

//       return  count+=1
//     }

//     return inner
// }


// let res=outer()
// console.log(res()) //1 
// console.log(res()) //2
// console.log(res()) //3


// ?----------------------------------------


// function largestNmber(arr){


//     let max=-Infinity;

// for(let i=0;i<arr.length;i++){
//     if(arr[i]>max){
//         max=arr[i] 
//     }


// }

//     return max



// }

// console.log(largestNmber([41,44,50,18,11,34,])
// )



// ?----------------------------------------

// ! MEDIUM LEVEL (Tasks 6–10)

// let products = [
//   {
//     name: "iPhone 15",
//     price: 79999,
//     category: "Mobile"
//   },
//   {
//     name: "Samsung Galaxy S24",
//     price: 74999,
//     category: "Mobile"
//   },
//   {
//     name: "HP Pavilion Laptop",
//     price: 65999,
//     category: "Laptop"
//   },
//   {
//     name: "Boat Rockerz 450",
//     price: 1499,
//     category: "Headphones"
//   },
//   {
//     name: "Noise Smart Watch",
//     price: 2999,
//     category: "Smartwatch"
//   }
// ];


// let result=products.map(function(elem){
//     return elem.name
// })

// console.log(result)


// let ans=products.filter((elem)=>{
//     return elem.category.toLowerCase()=="mobile"
// })
// console.log(ans);


// let total=products.reduce((accum,elem)=>{

//     return accum+elem.price
// },0);
// console.log(total)




// ?----------------------------------------
// ! Debouncing 

// function debounce(fn,delay){

//     let timer;
//     return function(){

// clearTimeout(timer)
//       timer=  setTimeout(()=>{
// fn();

//         },delay)



//     }

// } 

// function search() {
//     console.log("Searching...");
// }

// const debouncedSearch = debounce(search,1000);
// debouncedSearch()
// debouncedSearch()








// ?----------------------------------------


// function step1(){
// return new Promise((resolved,reject)=>{

//     setTimeout(()=>{
//       console.log("Step 1 done")
//         resolved()


//     },1000)
// })
 

// }



// function step2(){
//     return new Promise((resolved)=>{

//     setTimeout(()=>{
// console.log("Step 2 done")
//         resolved()
    
//     },1000)
// })
    
// }


// function step3(){
//     return new Promise((resolved)=>{

//     setTimeout(()=>{
//         console.log("Step 3 done")
//         resolved()
//     },1000)
// })
    
// }

// async function runTasks(){


//    await step1()
//    await    step2()

//      await   step3()


// }



// runTasks()
 

// ?----------------------------------------

// async function getData(){
//     try{
//         let response=await fetch('https://Fakestoreapi.com/products')
// let data=await response.json()
// let result=data.map((elem)=>{
//     return {
//         id:elem.id,
//         title:elem.title,
//     }
// })

// console.log(result)
//     }
//     catch(err){
//         console.log(err+" Something went wromg")
//     }

// }
// getData()

// ?----------------------------------------


// ?----------------------------------------


// function memoize(fn){
// let cache={};
// return function newVersion(...args){
//     let key=args.join()
// if(cache[key]){
// return cache[key]

// }

// let result=fn(...args) 
// cache[key]=result;
// return result;

// }
// }


//  function fn(a,b){
//     return a+b;   

// }

// let memoizeData=memoize(fn)
// console.log(memoizeData(4,5))



// ?----------------------------------------

// ! 12 



// ?----------------------------------------


// ?---------------------------------------- 
// ?----------------------------------------





// ?----------------------------------------
// ?----------------------------------------
// ?----------------------------------------
// ?----------------------------------------
// ?---------------------------------------- 
// ?----------------------------------------



// ?----------------------------------------
// ?----------------------------------------
// ?----------------------------------------
// ?----------------------------------------
// ?---------------------------------------- 
// ?----------------------------------------