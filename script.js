let menu = document.querySelector(".menu-p");
let overlay = document.querySelector(".overlay") ;
flag = 1 ;
menu.addEventListener("click", ()=>{
  if(flag){
    overlay.style.top = "0%" ;
    overlay.style.transform = "rotate(20deg)" ;
    menu.textContent= "CLOSE" ;
    flag = 0 ;
  }else{
    overlay.style.top = "-200%" ;
    overlay.style.transform = "rotate(0deg)" ;
    menu.textContent= "MENU" ;
    flag = 1 ;
  }

}) ;