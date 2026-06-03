// ==========================
// SCIENCEPLAY
// VARIABLES GLOBALES
// ==========================

let puntos = 0;

let insignias = [];

// ==========================
// PROFESOR VIRTUAL
// ==========================

function hablar(texto){

const mensaje =
document.getElementById("mensajeProfesor");

if(mensaje){

mensaje.innerHTML = texto;

}

}

// ==========================
// ACTUALIZAR SISTEMA
// ==========================

function actualizarSistema(){

const score =
document.getElementById("score");

if(score){

score.innerHTML =
puntos + " puntos";

}

actualizarNivel();
actualizarBarra();
actualizarInsignias();

}

// ==========================
// NIVELES
// ==========================

function actualizarNivel(){

const nivelElemento =
document.getElementById("nivel");

if(!nivelElemento) return;

let nivel = "";

if(puntos < 20){

nivel =
"🌱 Explorador Científico";

}
else if(puntos < 40){

nivel =
"🌿 Investigador Ambiental";

}
else if(puntos < 60){

nivel =
"🌳 Científico Natural";

}
else if(puntos < 100){

nivel =
"🧪 Experto SciencePlay";

}
else{

nivel =
"👑 Maestro SciencePlay";

}

nivelElemento.innerHTML =
nivel;

}

// ==========================
// BARRA PROGRESO
// ==========================

function actualizarBarra(){

const barra =
document.getElementById("barra");

if(!barra) return;

let progreso =
Math.min((puntos / 100) * 100,100);

barra.style.width =
progreso + "%";

}

// ==========================
// SONIDO
// ==========================

function reproducirSonido(){

const sonido =
document.getElementById("sonidoPuntos");

if(sonido){

sonido.currentTime = 0;

sonido.play();

}

}

// ==========================
// INSIGNIAS
// ==========================

function actualizarInsignias(){

if(
puntos >= 10 &&
!insignias.includes("fotosintesis")
){

insignias.push("fotosintesis");

}

if(
puntos >= 20 &&
!insignias.includes("ecosistema")
){

insignias.push("ecosistema");

}

if(
puntos >= 40 &&
!insignias.includes("sistemaSolar")
){

insignias.push("sistemaSolar");

}

if(
puntos >= 60 &&
!insignias.includes("cuerpoHumano")
){

insignias.push("cuerpoHumano");

}

if(
puntos >= 80 &&
!insignias.includes("ambiental")
){

insignias.push("ambiental");

}

let html = "";

if(insignias.includes("fotosintesis")){
html += "🌱 Experto en Fotosíntesis<br>";
}

if(insignias.includes("ecosistema")){
html += "🌎 Guardián de Ecosistemas<br>";
}

if(insignias.includes("sistemaSolar")){
html += "🚀 Explorador del Sistema Solar<br>";
}

if(insignias.includes("cuerpoHumano")){
html += "🫀 Especialista del Cuerpo Humano<br>";
}

if(insignias.includes("ambiental")){
html += "♻️ Protector Ambiental<br>";
}

if(html === ""){
html =
"Aún no has obtenido insignias.";
}

const contenedor =
document.getElementById("insignias");

if(contenedor){

contenedor.innerHTML =
html;

}

}

// ==========================
// QUIZ CIENTÍFICO
// ==========================

function quizCorrecto(){

document.getElementById(
"quizResultado"
).innerHTML =
"<span class='success'>✅ Correcto. Las plantas producen alimento mediante la fotosíntesis.</span>";

puntos += 10;

reproducirSonido();

hablar(
"🌱 Excelente trabajo. La fotosíntesis permite que las plantas fabriquen su propio alimento."
);

actualizarSistema();

}

function incorrecto(id){

document.getElementById(id).innerHTML =
"<span class='error'>❌ Respuesta incorrecta. Inténtalo nuevamente.</span>";

hablar(
"🤔 No te preocupes. Intenta analizar mejor la pregunta."
);

}

// ==========================
// VERDADERO O FALSO
// ==========================

function verdadero(){

document.getElementById(
"vfResultado"
).innerHTML =
"<span class='success'>✅ Correcto.</span>";

puntos += 10;

reproducirSonido();

hablar(
"🌎 Muy bien. La Tierra gira alrededor del Sol."
);

actualizarSistema();

}

function falso(){

document.getElementById(
"vfResultado"
).innerHTML =
"<span class='error'>❌ Incorrecto.</span>";

hablar(
"☀️ Recuerda que la Tierra gira alrededor del Sol."
);

}

// ==========================
// ADIVINA EL ANIMAL
// ==========================

function animal(){

let respuesta =
document.getElementById("animal")
.value
.toLowerCase()
.trim();

if(
respuesta === "pez" ||
respuesta === "el pez"
){

document.getElementById(
"animalResultado"
).innerHTML =
"<span class='success'>✅ Excelente respuesta.</span>";

puntos += 10;

reproducirSonido();

hablar(
"🐟 Correcto. Los peces viven en ambientes acuáticos."
);

actualizarSistema();

}
else{

document.getElementById(
"animalResultado"
).innerHTML =
"<span class='error'>❌ Inténtalo nuevamente.</span>";

hablar(
"🧐 Observa mejor la pista y vuelve a intentarlo."
);

}

}

// ==========================
// MENSAJE DE BIENVENIDA
// ==========================

window.onload = function(){

actualizarSistema();

setTimeout(() => {

hablar(
"👋 Bienvenido a SciencePlay. Estoy listo para ayudarte a aprender Ciencias Naturales."
);

},1500);

};

// ==========================
// MEMORAMA CIENTÍFICO
// ==========================

let primeraCarta = null;
let segundaCarta = null;
let bloqueo = false;

document.addEventListener("DOMContentLoaded", () => {

const cartas =
document.querySelectorAll(".memory-card");

cartas.forEach(carta => {

carta.addEventListener("click", () => {

if(
bloqueo ||
carta === primeraCarta
){
return;
}

carta.textContent =
carta.dataset.animal;

carta.classList.add("open");

if(!primeraCarta){

primeraCarta = carta;
return;

}

segundaCarta = carta;

if(
primeraCarta.dataset.animal ===
segundaCarta.dataset.animal
){

puntos += 10;

reproducirSonido();

hablar(
"🧠 ¡Excelente memoria! Has encontrado una pareja."
);

actualizarSistema();

document.getElementById(
"memoryResult"
).innerHTML =
"✅ ¡Pareja encontrada!";

primeraCarta = null;
segundaCarta = null;

}
else{

bloqueo = true;

setTimeout(() => {

primeraCarta.textContent = "?";
segundaCarta.textContent = "?";

primeraCarta.classList.remove("open");
segundaCarta.classList.remove("open");

primeraCarta = null;
segundaCarta = null;

bloqueo = false;

},1000);

}

});

});

});

// ==========================
// SOPA DE LETRAS
// ==========================

function resolverSopa(){

document.getElementById(
"sopaResultado"
).innerHTML =
"<span class='success'>✅ ¡Has encontrado todas las palabras!</span>";

puntos += 20;

reproducirSonido();

hablar(
"🔍 Excelente trabajo. Has completado la sopa de letras científica."
);

actualizarSistema();

}

// ==========================
// RULETA CIENTÍFICA
// ==========================

function girarRuleta(){

const categorias = [

"🌎 Ecosistemas",
"🚀 Sistema Solar",
"🫀 Cuerpo Humano",
"♻️ Educación Ambiental",
"🔬 Ciencia General",
"🌱 Fotosíntesis",
"🐾 Seres Vivos"

];

const resultado =

categorias[
Math.floor(
Math.random() *
categorias.length
)
];

document.getElementById(
"resultadoRuleta"
).innerHTML =
resultado;

document.getElementById(
"mensajeRuleta"
).innerHTML =
"🎉 Te ha tocado: " + resultado;

puntos += 15;

reproducirSonido();

hablar(
"🎡 Muy bien. Tu reto científico es: " + resultado
);

actualizarSistema();

}