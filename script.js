// ===============================
// ABRIR CARTA
// ===============================

function abrirCarta(){

    const carta =
    document.getElementById("carta");

    carta.style.display = "block";

    carta.scrollIntoView({

        behavior:"smooth"

    });

    reproducirMusica();

}

// ===============================
// SORPRESA
// ===============================

function mostrarSorpresa(){

    const mensaje =
    document.getElementById("mensajeFinal");

    mensaje.style.display = "block";

    lluviaCorazones();

}

// ===============================
// MUSICA
// ===============================

const musica =
document.getElementById("musica");

function reproducirMusica(){

    musica.play().catch(()=>{});

}

// ===============================
// FRASES
// ===============================

const frases=[

"El mejor regalo es compartir momentos contigo. ❤️",

"Cada día puede ser especial cuando hay cariño. 🌹",

"Las sonrisas sinceras iluminan cualquier día. ✨",

"Los pequeños detalles crean grandes recuerdos. 💖",

"Siempre hay motivos para sonreír. 😊",

"Gracias por hacer este momento especial. ❤️",

"La felicidad se encuentra en los pequeños instantes. 🌸",

"Contigo cualquier día se vuelve bonito. 💕"

];

let indice=0;

setInterval(()=>{

    indice++;

    if(indice>=frases.length){

        indice=0;

    }

    document.getElementById("frase")
    .innerHTML=frases[indice];

},5000);

// ===============================
// CUENTA REGRESIVA
// ===============================

// Cambia esta fecha por la que quieras

const fechaObjetivo =
new Date("2026-08-05 23:59:59").getTime();

setInterval(()=>{

const ahora =
new Date().getTime();

const diferencia =
fechaObjetivo-ahora;

if(diferencia<0){

document.getElementById("dias").innerHTML="00";
document.getElementById("horas").innerHTML="00";
document.getElementById("minutos").innerHTML="00";
document.getElementById("segundos").innerHTML="00";

return;

}

const dias =
Math.floor(
diferencia/(1000*60*60*24)
);

const horas =
Math.floor(
(diferencia%(1000*60*60*24))
/
(1000*60*60)
);

const minutos =
Math.floor(
(diferencia%(1000*60*60))
/
(1000*60)
);

const segundos =
Math.floor(
(diferencia%(1000*60))
/
1000
);

document.getElementById("dias").innerHTML=dias;
document.getElementById("horas").innerHTML=horas;
document.getElementById("minutos").innerHTML=minutos;
document.getElementById("segundos").innerHTML=segundos;

},1000);

// ===============================
// BOTONES
// ===============================

document
.getElementById("si")
.onclick=function(){

alert("💖 Me alegra mucho saberlo.");

lluviaCorazones();

}

document
.getElementById("mucho")
.onclick=function(){

alert("❤️ Gracias por este bonito detalle.");

lluviaCorazones();

}

// ===============================
// CORAZONES
// ===============================

function crearCorazon(){

const corazon =
document.createElement("div");

corazon.className="corazon";

corazon.innerHTML="❤️";

corazon.style.left=
Math.random()*100+"vw";

corazon.style.fontSize=
Math.random()*25+20+"px";

corazon.style.animationDuration=
Math.random()*4+4+"s";

document.body.appendChild(
corazon
);

setTimeout(()=>{

corazon.remove();

},8000);

}

setInterval(

crearCorazon,

400

);

// ===============================
// LLUVIA DE CORAZONES
// ===============================

function lluviaCorazones(){

for(let i=0;i<40;i++){

setTimeout(()=>{

crearCorazon();

},i*100);

}

}

// ===============================
// EFECTO EN GALERIA
// ===============================

const imagenes=
document.querySelectorAll(".imagenes img");

imagenes.forEach(img=>{

img.onclick=function(){

this.style.transform="scale(1.15)";

setTimeout(()=>{

this.style.transform="scale(1)";

},500);

}

});

// ===============================
// MENSAJE DE BIENVENIDA
// ===============================

setTimeout(()=>{

console.log(

"Bienvenido ❤️"

);

},1000);

// ===============================
// EFECTO ESCRITURA
// ===============================

const titulo =
document.querySelector(".contenidoHero h1");

titulo.style.opacity="1";

// ===============================
// FIN
// ===============================
document.addEventListener("click", function(){

    const musica = document.getElementById("musica");

    musica.play();

},{
    once:true
});
// ===========================
// ENTRAR A LA PAGINA
// ===========================

function entrarPagina(){

    const pantalla =
    document.getElementById("bienvenida");

    pantalla.style.opacity="0";

    setTimeout(()=>{

        pantalla.style.display="none";

    },1200);

    reproducirMusica();

    lluviaCorazones();

}
//=========================
// CAMBIO DEL MENU
//=========================

window.addEventListener("scroll",()=>{

const menu=document.getElementById("menu");

if(window.scrollY>80){

menu.style.background="rgba(255,255,255,.9)";

menu.style.boxShadow="0 5px 20px rgba(0,0,0,.15)";

menu.querySelectorAll("a").forEach(link=>{

link.style.color="#ff2168";

});

document.querySelector(".logoMenu").style.color="#ff2168";

}else{

menu.style.background="rgba(255,255,255,.15)";

menu.style.boxShadow="none";

menu.querySelectorAll("a").forEach(link=>{

link.style.color="white";

});

document.querySelector(".logoMenu").style.color="white";

}

});