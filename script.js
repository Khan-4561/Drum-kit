var btn1=document.getElementById("btn1");
var btn2=document.getElementById("btn2")
var btn3=document.getElementById("btn3")
var btn4=document.getElementById("btn4")
var btn5=document.getElementById("btn5")
var btn6=document.getElementById("btn6")

btn1.addEventListener("click",()=>{

 let sound=new
    Audio("drum1.mp3");
    sound.play();

});

btn2.addEventListener("click",()=>{
 let sound=new
    Audio("drum2.mp3");
      sound.play();

});


btn3.addEventListener("click",()=>{
 let sound=new
    Audio("drum3.mp3");
      sound.play();
});

btn4.addEventListener("click",()=>{


    let sound=new
    Audio("drum4.mp3");
      sound.play();

});
btn5.addEventListener("click",()=>{

let sound=new
    Audio("drum.mp3");
      sound.play();

});

btn6.addEventListener("click",()=>{

let sound=new
    Audio("tone.mp3");
      sound.play();

});

