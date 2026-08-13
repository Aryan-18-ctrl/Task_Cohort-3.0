"use strict";
// let a=10; // inference
// a=3;
Object.defineProperty(exports, "__esModule", { value: true });
//  a=10;
// a=3;
// console.log(a)
// let b:number=10; // annotation
// b=3;
// b="hi"
// console.log(b)
// let h:string="jo"
// console.log(h)
// let a:undefined=undefined
// console.log(a)
// let bool:boolean=true
// console.log(bool);
// let arr:number[]=[1,2,3,4,5]
// console.log(arr)
// type user={  // alias 
// n:number,
// name:string
// }
// let arr: user[] =[  { n: 1, name: "jo" },
//   { n: 2, name: "sam" }]
// console.log(arr)
// let a:string="ko"
// console.log(a.toUpperCase())
// touples
// ** union
// let yolo:number | string | bigint=12;
// yolo="hello"
// yolo=16789077777777799999n
// console.log(typeof yolo)
// literals 
// type Status="pending"  | "success" | "failure"
// let status:Status="pending"
// console.log(status)
// alias---------
// type user={name:string,
//     age:number,
//     city:string,
//     isMarried?:boolean
//     address:{
//         pin:number
//     }
// }
// let obj:user={
//     name:"ram",
//     age:34,
//     city:"delhi"
//     ,
//     address:{
//         pin:23001,
//     }
// }
// obj.isMarried=true;
// console.log(obj)
// function sum(a:number,b:number=1):void{
// console.log(a+b);
// return ;
// }
// sum(3)
// function sum(a :number,...rest:number[]){
// return rest.reduce((accum,elem)=>{
//     return accum+elem
// })
// }
// console.log(sum(1,3,4,6,7,8))
//# sourceMappingURL=index.js.map