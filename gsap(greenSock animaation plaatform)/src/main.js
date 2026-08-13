import { gsap } from "gsap";
import  "./style.css"
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger,CustomEase);

// let box=document.querySelector(".box")

// document.querySelector(".box").addEventListener("click",()=>{
//   document.querySelector(".box").style.backgroundColor="red"
// })

// two important terms tween and timeline 

// ** select the  elements

//?  syntax:  gsap.method(elemment,{proprties})


// 4 core tween methods

// ?--------------------------


// gsap.to([ ".box1", ".box2", ".box3"], {
//   x: 300,
//   duration: 2,
//   scale: 1.1,
//   rotate: 360,
//   ease: "power2.out"
// });

// ?--------------------------


// gsap.from(".box", {
//   opacity: 0,
//   x: 300,
//   duration: 1,
// });

// ?--------------------------

// gsap.fromTo(".box",{
//   y:400,
//   opacity:0.5,
//   backgroundColor:"yellow"
// },
// {

//   x:600,
//   y:0,
//     opacity:1,
// borderRadius:20,
// duration: 2,
// backgroundColor:"pink",
// rotate:360,
// ease:"power2.out"

// });


// ?--------------------------


// gsap.set(".box",{
//   x:200,
//   y:200,
//   backgroundColor:"blue",

// })

// ?--------------------------


// let counter={value:1};

// gsap.to(counter,{
//   value:100,
//   duration:2,
//   onUpdate:()=>box.innerText=Math.round(counter.value)

// })

// ?--------------------------

// gsap.to(".box",{
//   x:400,
//   rotate:720,
//   duration:3,
//   ease:"bounce.out"
// })


// gsap.from(".box",{
//   x:400,
//   rotate:720,
//   duration:3,
//   ease:"bounce.out"
// })




// gsap.fromTo(".box",{
//   x:0,
//   rotate:720,
//   duration:1,
//   opacity:0,
//   scale:0.5,
//   ease:"bounce.out"
// },{
//     x:400,

//     scale:1,
//       opacity:1,


// }
// )



// let score={value:0}

// gsap.to(score,{
//   value:500,
//   duration:3,
//    onUpdate:()=>box.innerText=Math.round(score.value)

// })



// document.querySelectorAll(".btn").forEach(btn => {
//   btn.addEventListener("mouseenter", (e) => {
//     if(e.target.classList.contains("btn--scale")){
//     gsap.to(btn, { scale: 1.08, duration: 0.3, ease: "back.out(2)" });

//     }
//     else if(e.target.classList.contains("btn--glow")){
//           gsap.to(btn, { scale: 1.08, duration: 0.3, ease: "back.out(2)" , color:"blue",backgroundColor:"pink",  boxShadow: "0 0 20px rgba(255, 0, 0, 0)",
// });

//     }
//     else{
//                 gsap.to(btn, { scale: 1.08, duration: 0.3, ease: "back.out(2)" , color:"white",backgroundColor:"yellow",yoyo:true,   boxShadow: "0 0 20px rgba(255, 0, 0, 0)",
// });
//     }
    
//   });

//   btn.addEventListener("mouseleave", () => {
//   gsap.to(btn, {
//     scale: 1,
//     ease: "power2.out",
//     color:"white",
//   backgroundColor:"transparent",
//     boxShadow: "0 0 20px rgba(0, 191, 255, 0.59)",
// duration:0.3
//   });
// });

//     });


// -- custom ease --


// gsap.to(".box",{
//   x:200,
//   y:400,
// duration:9,
// ease: CustomEase.create("custom", "M0,0 C0.083,0.294 -0.096,0.718 0.169,0.908 0.3,1.001 0.752,1 1,1 "),

// })



//? Simple: 0.1s between each element

// gsap.from(".box", { opacity: 0, y:30,
//    stagger:{
//     each:0.1,
// from:"random",
// grid:"auto"

//    } ,
// ease:"power3.out"
// });

// ?------------------Timelines----------------


// const tl = gsap.timeline({paused:true});

// tl.to(".box1", {
//   x: 400,
//   duration: 0.6,
//   ease: "power2.out",
// }).to(".box2", {
//   x: 400,
//   duration: 0.6,
//   ease: "power2.out",
// }).to(".box3", {
//   x: 400,
//   duration: 0.6,
//   ease: "power2.out",
// });
// tl.play()

// setTimeout(()=>{
//   tl.pause()
// },1000)

// setInterval(()=>{
//   tl.restart()
// },4000)

// tl.progress("0.5")



// gsap.to(".box1", {
//   x: 300,
//   delay:1.3,
//   repeat:1, // -1 infinite repeat 
//   duration:0.6,
//   ease:"power3.out",
//   yoyo:true,
//   onStart: () => console.log("started"),
//   onUpdate: () => console.log("every frame"),
//   onComplete: () => console.log("done"),
//   onRepeat: () => console.log("looped again")
// });


// let tl=gsap.timeline()

// tl.to(".box1",{
//   x:300,
//   duration:0.3,
//   ease:"power3.out"
// },"reveal")
// .to(".box2",{
//   x:300,
//   duration:0.3,
//   ease:"power3.out"
// })
// .to(".box3",{
//   x:300,
//   duration:0.3,
//   ease:"power3.out"
// },"reveal")




// gsap.from(".box",{
//   y:30,
//   duration:0.1,
//   opacity:0,
//   ease:"power2.out",
//  stagger:{
//   each:0.2,
//   // from:"center",
//   grid:"auto"

//  } 
// })



// gsap.to(".loader",{
//   rotate:360,
//   duration:0.6,
//   ease:"linear",
//   repeat:-1
// })


// let tl=gsap.timeline({paused:true})

// tl.to(".box1",{
//   x:300,
//   duration:0.4,
//   ease:"back.out"
// })


// document.querySelector("button").addEventListener("click",()=>{
//   console.log('hi')
//   tl.restart()
// })




let counter={value:0};
let loader=document.querySelector(".loader-screen h1")
let screen=document.querySelector(".loader-screen")

gsap.to(counter,{
  value:100,
  duration:1.5,
  ease:"linear",

  onUpdate:function(){loader.innerText=`${Math.round(counter.value)} %`},
  onComplete:()=>{
    gsap.to(loader,{
        opacity:0,

      duration:1.2,
      ease:"expo.out"
      ,
      onComplete:()=>{
        tl.play()
      }

    })
  }
})

// gsap.set([".hero-content h1",".hero-content p"],{
// yPercent:110
// })

let tl=gsap.timeline({paused:true})

tl.to(screen,{
   yPercent:100,
opacity:0,
  duration:0.5,

}).from("#app",{
  scale:1.5,
  duration:1.2,
  ease:"expo.out"
},"-=1.10")
.from(".hero-content h1",{
  opacity:0,
  duration:1.2,
  y:60,
  ease:"power3.out"
},"-=0.8")
.from(".hero-content p",{
  opacity:0,
  duration:1.2,
  y:60,
  ease:"power3.out"
},"-=0.7")