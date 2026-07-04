
// function abc(){
//     console.log(this) // window object
// }


// abc()

// console.log(this) // window objet


// ?-----------------------


// let user={

//     name:"Araum"
// ,
//     greet:function(){
// console.log(this.name)
//     }
// }

// user.greet()



// ?-----------------------
// function abc(){
//     console.log(this) // "use strict" in strict mode  gives undefined
 
// }


// *Explicit binding

// function  introduce(city){
// console.log(this.name , city)
// }
// const person={

//     name:"Ritik"

// }

// introduce.call(person,"delhi","india")
// 

// ?------------------------
// function  introduce(city,country){
// console.log(this.name , city, country)
// }
// const person={

//     name:"Ritik"

// }

// introduce.apply(person,["delhi","india"])

//?------------------------
// const user= {
//  name:"Ritik",
//  greet() {
// console.log(this.name);
//  }
// }; 

// const fn=user.greet.bind(user);
// fn();

//? ----------------------
// ! Question 1 — Understanding this in an Object
// const user= {
//  name:"Ritik",
//  greet() {
// console.log(this.name);
//  }
// };

// user.greet(); // Ritik

// ? Question 2 — Default Binding



// function show() {
// console.log(this);
// }
// show();

// browser: Window Object
// node : global object 
// strict mode : undefined



// ? Question 3 — call()


// function introduce() {
// console.log(this.name);
// }
// const person= {
//  name:"Ritik"
// };
//  introduce.call(person)

// // let fn=introduce.bind(person)

// ? Question 4 — apply()


// function introduce(city,country) {
// console.log(`${this.name} from ${city} , ${country}`);
// }
// const person= {
//  name:"Ritik"
// };

// introduce.apply(person,["Agra","India"])




// !  🟡 Moderate Level (Q5 - Q7)


// const user= {
//  name:"Ritik",
//  greet() {
// console.log(this.name);
//  }
// };

// const fn=user.greet.bind(user);

// fn()

//! Question 6 — Create an Inheritance Chain

// const animal= {
//  eats:true
// };


// const dog =  Object.create(animal) 
// dog.color="brown"
// console.log(dog.eats);

// ? Question 7 — Prototype Method

// function Person(name) {
// this.name=name;

// }

// Person.prototype.greet=function(){
//     console.log(this.name)
// }

// let p1=new Person("Aman");
// let p2=new Person("Richa")


// p1.greet()
// p2.greet()


// ! 🔴 Hard Level (Q8 - Q10)

// class Student{
// constructor(name,marks){
//     this.name=name;
//     this.marks=marks;
// }
// getGrade(){
//     if(this.marks>=90){
//         console.log("A")
//     }
//     else if(this.marks>=75){
//         console.log("B")
//     }
//      else if(this.marks>=60){
//         console.log("C")
//      }
//     else{
//         console.log("F")

//     }

// }
// }


// let s1=new Student("Raja",78)
// let s2=new Student("Mohit",68);
// let s3=new Student("Mohit",48)



// s1.getGrade();
// s2.getGrade()

// s3.getGrade()


// ? Question 9 — Employee Inheritance

// class Employee{

//     constructor(name,salary){
//         this.name=name;
//         this.salary=salary

//     }

// work(){

//     console.log(`employee name is ${this.name}  and salary is ${this.salary}`)
// }
// }

// let e1=new Employee("Raj",200000)



// class Developer extends Employee{

//     constructor(name,marks){
//         super(name,marks)

//     }


// }

// let d1=new Developer("Vicky",3000000);
// e1.work()
// d1.work();

// ? Question 10 — Bank Account (Interview Level)


// class  BankAccount{
//          #balance=0; // privete varible no need constructor function 

//  deposit(amount){


//  this.#balance+=amount

 
// }

// withdraw(amount){

//     if(this.#balance>=amount){
//         this.#balance-= amount

//     }
//     else{
//         console.log("insufficient balance")
//     }
// }



// getBalance(){
//   return   this.#balance
    
// }



// }

// const acc = new  BankAccount();
// acc.deposit(1000);
// acc.withdraw(300);
// console.log(acc.getBalance()); // 700

