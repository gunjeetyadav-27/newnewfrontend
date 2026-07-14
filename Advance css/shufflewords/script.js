 const char=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz`
 const p=document.querySelector(`p`)
 let text=p.innerText
 let iteration=0;
 function shuffle(){
  const str=text.split(``).map((c,i)=>{

    if(i<iteration){
      return c;
    }

    else{
      return char.split(``)[Math.floor(Math.random()*53)]
    }

   

  }).join(``);
  
  p.innerText=str;
  iteration+=0.25

 }

 setInterval(shuffle,30)