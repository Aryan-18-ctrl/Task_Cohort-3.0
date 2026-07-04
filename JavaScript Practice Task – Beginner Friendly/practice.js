//! Q1. Create a function that returns the sum of two numbers.

// function add(a,b){

//     return a+b


// }

// console.log(add(10, 20))

//! Q2. Create a function that returns the square of a number.

// let  square=(a)=>{
//     return a**2
// }

// console.log(square(5))


//!Q3. Create a function that checks whether a number is Even or Odd.

// let checkEvenOdd=(n)=>{

//     if(n%2==0){
//         return "even"
//     }
// else{
//         return "odd"

// }

// }

// console.log(checkEvenOdd(7)) // odd

// !. Create a function that returns the larger number among two numbers.

// function max(a,b){

//     if(a>b){
//         return a
//     }
//     else{
//         return b
//     }


// }


// console.log(max(10, 20))

// !Q5. Create a function that checks if a person is eligible to vote.

// let isEligible=(age)=>{


//     if(age>=18){
//         return "Eligible"
//     }

//     else{
//         return "not eligible"
//     }
// }




// console.log(isEligible(18))



//!Part 2: Loops

// . Print numbers from 1 to 50 using a loop.


// for(let i=1;i<=50;i++){

//     console.log(i)
// }


// !7. Print all even numbers between 1 and 100.

// for(let i=1;i<=100;i++){

//     if(i%2==0){

//         console.log(i)
//     }
// }

// ! Q8. Find the sum of numbers from 1 to 100.

// let sum=0;
// for(let i=1;i<=100;i++){

//     sum=sum+i


// }
// console.log(sum) // 5050



// !Q9. Print the multiplication table of a number.




// function table(a){

// for(let i=1;i<=10;i++)

//     console.log(`5 * ${i} = ${5*i}`)


// }
// table(5);


//! Q10. Count how many digits are present in a number.



// function countDigits(n){
// let count=0;
//     while(n>0){

//         let rem=n%10;
//         count++

//         n=Math.floor(n/10)

//     }
//     return count ;

// }


// console.log(countDigits(12345)) // 5



// function countDigits(n){

// let count=String(n).length
// return count


// }


// console.log(countDigits(12345)) ///5 


//! Part 3: Strings


// function reverseString(str){

//     let revStr=str.split("").reverse().join("")
//     console.log(revStr)


// }


// reverseString("hello"); // olleh



// ! Q12. Count vowels in a string.


// function countVowels(str){

//      str=str.toLowerCase();

// let count=0
//     for(let i=0;i<str.length;i++){

//         if(str.charAt(i)=="a" ||str.charAt(i)=="e" ||  str.charAt(i)=="i" ||str.charAt(i)=="o" || str.charAt(i)=="u"){
//             count++;

//         }
     


//     }

//             return count



// }

// console.log(countVowels("javascript")) //3


//! 13. Check whether a string is a palindrome.


// let isPalindrome=(str)=>{

//     let rev=""

//     for(let i=str.length-1;i>=0;i--){

//         rev=rev+str.charAt(i)


//     }

// if(str.toLowerCase()==rev.toLowerCase()){
//     return true
// }
// else{
//     return false
// }

// }



// console.log(isPalindrome("madam")) 



// let isPalindrome=(str)=>{
//     let lowerStr = str.toLowerCase(); 

//   let arr=  lowerStr.split("");
//   let i=0;
//   let j=arr.length-1 
// while(i<j){
//     let temp=arr[i]
//     arr[i]=arr[j]
//     arr[j]=temp;

//     i++;
//     j--;


// }


// if(str==arr.join("")){
//     return true
// }
// return false;

// }



// console.log(isPalindrome("madam")) 



// !  Q14. Convert the first letter of every word to uppercase.


// function capitalize(str){

//  let ans=   str.split(" ").map((elem)=>{
//     return (elem.charAt(0).toUpperCase()+elem.slice(1))
//     })

//     return ans.join(" ")
// }


// console.log(capitalize("hello world"))


// ! Q15. Count how many times a character appears in a string.


// let countChar=(str,ch)=>{

//     let count=0;
//     for(let  i=0;i<str.length;i++){
// if(str.charAt(i)===ch){
//     count++
// }


//     }
//     return count

// }




// console.log(countChar("javascript", "a")) //2



// ! Part 4: Arrays


//! Q16. Find the largest number in an array.

// let arr=[10, 20, 30, 40, 50];

// console.log(Math.max(...arr)) /// 50


// let max=-Infinity
// for(let i=0;i<arr.length;i++){
// if(arr[i]>max){

//     max=arr[i]
// }




// }
// console.log(max)


// ! Q17. Find the smallest number in an array.


// let arr=[10, 20, 30, 40, 50]

// // console.log(Math.min(...arr)) // 10


// let min=Infinity

// for(let i=0;i<arr.length;i++){
//     if(arr[i]<min){
//         min=arr[i]
//     }
// }


// console.log(min)



// ! Q18. Find the sum of all array elements.


// let arr = [1,2,3,4,5]

// let sum=0;
// for(let i=0;i<arr.length;i++){
//     sum=sum+arr[i]
// }

// console.log(sum)


// let ans=arr.reduce((accum,elem)=>{
//     return accum+elem
// },0)

// console.log(ans)


// ! Q19. Return only even numbers from an array.

// let arr= [1,2,3,4,5,6];

// let result=arr.filter((elem)=>{

//     return elem%2==0
// })
// console.log(result)

//! Q20. Remove duplicate values from an array.

// let arr= [1,2,2,3,4,4,5]

// // let arrUnique=[...new Set(arr)]
// // console.log(arrUnique) //  [1,2,3,4,5]



// let arr2=[]


// for(let i=0;i<arr.length;i++){

//     if(!arr2.includes(arr[i])){
//         arr2.push(arr[i])
//     }

// }

// console.log(arr2)


//!  🎯 Bonus Task (For Fast Learners)

// ! Build a Student Marks Calculator.

