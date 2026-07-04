//!  JavaScript Advanced Concepts - Coding Problems 

// ** These coding problems are based on the topics covered in your notes about this, call/apply/bind, prototypes, and ES6 classes.

//! Problem 1: Global vs Function this


// "use strict"

// function showThis(){

//     console.log(this) // window object 
// }
// showThis()


// in strict mode 

// function showThis(){

//     console.log(this) // undefined  in strict mode  
// }
// showThis()


//* Problem 2: Object Method Context

// const user = {
//   name: "Anubhav",

//    greet:function(){
//     console.log(`Hello ${this.name}`)

//   }

// };

//  let ans= user.greet
//  ans() // Hello undefined 



// * Problem 3: Arrow Function vs Regular Function


// let obj={
//     name:"Rahul",


//      greet(){
//         console.log("kese ho "+ this.name)

//     },

 
//     sayBye:()=>{
//         console.log("bye " +  this.name) // bye Rahul
//     }
// }


// obj.greet();
// obj.sayBye() // bye undefined


 

// ** Problem 4: Nested Callback Problem

// let obj = {
//  name: "Rahul",
//  hobbies: ["Coding", "Gaming", "Reading"],
// display:function(){

//     for(let elem of this.hobbies){
// console.log(`${this.name} likes ${elem}`)

//     }
// }


// }

// obj.display()

// ** Problem 5: Event Handler Simulation

// let obj={
//     button:"Click me",

// regBtn:function(){
//     console.log(this.button)

// }
// ,
// arrowBtn:()=>{
//     console.log(this.button)

// }


// }

// obj.regBtn()  // click me
// obj.arrowBtn() // undefined



//! 2️⃣ call(), apply(), bind() // External Binding


// *Problem 6: Borrow a Method using call()

// const person1 = { name: "Anubhav",

//  intro:function(){
// console.log(`Hi, I am ${this.name}`)
//  }

//  };

// const person2 = { name: "Rahul" };
// person1.intro()

// person1.intro.call(person2)


// * Problem 7: apply() with Array Arguments


// const person1 = { name: "Anubhav",

//  intro:function(city,country){
// console.log(`I am ${this.name} from ${city}, ${country} `)
//  }

//  }

// const person2 = { name: "Rahul" };

// person1.intro.apply(person2,["Indore","India"])

// * Problem 8: bind() for Delayed Execution


// const user1 = { name: "Anubhav"

// }

//   let  intro=function(){

//         setTimeout(()=>{
//             console.log(this.name)
//         },2000)
//  }




// let result=intro.bind(user1)
// result()



// *  Problem 9: Custom Calculator



// let obj = {
//    value: 100 ,

//      }

//        let add= function (num1,num2){

//     this.value=this.value + num1 + num2
//     console.log(this.value)
//   }



//   add.call(obj,40,30)  // 170 


//   add.apply(obj,[20,30]) // 220 

//  let result= add.bind(obj,30,30) // 280
// result()



// ! 3️⃣ Prototypes

// * Problem 10: Prototype Lookup



// const person = {
//   name: "Rahul"
// };

// let ans=person.hasOwnProperty("name")

// console.log(ans)


// * Problem 11: Create a Custom Prototype Method



// let arr=[1,2,3,4] ;

 
// Array.prototype.sum=function sum(){
// let total=0;

// for(let i=0;i<this.length;i++){

//     total+=this[i] ;  

// }
// return  total ; 

// }



// console.log(arr.sum() )



// *   Problem 12: Object.create()


 
// let animal={

//     name:"dog",
//     eat:function(){
//         console.log("animal eating")
//     },
//     sleep:function(){
//         console.log("animal sleeping")
//     }

// }

// let dog= Object.create(animal) 

// dog.bark="ha bark kra hai "


// dog.eat()
// dog.sleep() 

 
// * Problem 13: Prototype Inheritance

let vehicle={

    start:function(){
        console.log(this.name + " start")
    }
    ,
        stop:function(){
        console.log(this.name + " stop")
    }

}

// let car={
//     name:"car"

// }

// let bike={
//     name:"bike"
    
// }
// let truck={
//     name:"truck"
    
// }

// car.__proto__=vehicle

// bike.__proto__= car

// truck.__proto__=bike


// // console.log(truck) 
// truck.start()
// truck.stop();
// car.start();
// car.stop() ;


//  ------------or-------------

// let car = Object.create(vehicle);
// car.name = "car";

// let bike = Object.create(vehicle);
// bike.name = "bike";

// let truck = Object.create(vehicle);
// truck.name = "truck";

// car.start();

// car.stop() 


//***  Problem 14: Constructor Function + Prototype


// function Person(name, age){

// this.name=name;
// this.age=age;


// }

// let g1=new Person("Rahul", 26)

// console.log(g1)
// Person.prototype.greet=function (){
// console.log("Hi, I am " + this.name)

// }



// g1.greet() // Hi, I am Rahul 


// **Problem 15: Prototype Chain Investigation

// const arr=[]


// console.log(arr.__proto__); // prototype of array is array  contains array method and propeertiees
// console.log(arr.__proto__.__proto__)  // Object.Prototype
//  console.log(arr.__proto__.__proto__.__proto__)  // null

// ! 4️⃣ ES6 Classes

//  **** Problem 16: Basic Class

// class Student{

//     constructor(name,course){
//         this.name=name;
//         this.course=course;
 

//     }

//     introduce(){
//                 console.log("I am " + this.name + " and I study "+ this.course)

//  }

    
// }

// let  intro=new Student("Aman","MERN Stack")

// intro.introduce()


// ** Problem 17: Employee Management


