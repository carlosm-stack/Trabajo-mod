const botones =
document.querySelectorAll(
".acordeon"
);

botones.forEach((boton)=>{

boton.addEventListener(
"click",

()=>{

const contenido =
boton.nextElementSibling;

if(
contenido.style.display==="block"
){

contenido.style.display="none";

}else{

contenido.style.display="block";

}

}

);

});