// const char=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz`
// const h2=document.querySelector(`h2`)
// const text=h2.innerText


// let iteration=0;
//   function randomtext(){
//  const str =text.split('').map((c,i)=>{

//   if (i<iteration){
//     return c;
//   }
//   return char.split('')[Math.floor(Math.random()*53)]
//  }).join(``)

// h2.innerText=str;
// iteration+=0.25
//   }

// setInterval(randomtext,30)




const char=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz`
const h2=document.querySelector(`h2`)
let text=h2.innerText;

let iteration=0;

function animatetext(){


  const str= text.split(``).map(function(value,index){


    if (iteration>index){
      return value;}
      else{

        return char.split(``)[Math.floor(Math.random()*53)]


      }


  }).join(``)

h2.innerText=str;

iteration+=0.25}

setInterval(animatetext,30)