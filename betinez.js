
const nombre = prompt("Ingrese su nombre completo:");
const fecha = new Date(prompt("Ingrese su fecha de nacimiento (YYYY-MM-DD):"));
const sangre = prompt("Ingrese su tipo de sangre:");
const alturaPulg = parseFloat(prompt("Ingrese su altura en pulgadas:"));
const pesoKg = parseFloat(prompt("Ingrese su peso en kilogramos:"));
const sexo = prompt("Ingrese su sexo (masculino/femenino):");


const alturaCm = (alturaPulg * 2.54).toFixed(1);
const pesoLb = (pesoKg * 2.20462).toFixed(1);


const hoy = new Date();
let edad = hoy.getFullYear() - fecha.getFullYear();
if (hoy.getMonth() < fecha.getMonth() || 
   (hoy.getMonth() === fecha.getMonth() && hoy.getDate() < fecha.getDate())) {
    edad--;
}

const simbolo = sexo.toLowerCase() === "masculino" ? "♂" : "♀";

document.getElementById("resultado").innerHTML = `
    <p><b>Nombre:</b> ${nombre}</p>
    <p><b>Edad:</b> ${edad} años</p>
    <p><b>Tipo de sangre:</b> ${sangre}</p>
    <p><b>Altura:</b> ${alturaCm} cm</p>
    <p><b>Peso:</b> ${pesoLb} lb</p>
    <p><b>Sexo:</b> ${sexo} ${simbolo}</p>
`;
