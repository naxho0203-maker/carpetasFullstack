// Solicitar datos del alumno
var nombre = prompt("Ingrese su nombre:");
var carrera = prompt("Ingrese su Curso:");

// Asignar los datos del alumno al HTML
document.getElementById("nombre-estudiante").innerText = nombre;
document.getElementById("carrera-estudiante").innerText = carrera;

// Solicitar notas de HTML
var nota1Html = parseFloat(prompt("Ingrese nota 1 [HTML]:"));
var nota2Html = parseFloat(prompt("Ingrese nota 2 [HTML]:"));
var nota3Html = parseFloat(prompt("Ingrese nota 3 [HTML]:"));

// Calcular promedio de HTML
var promHtml = (nota1Html + nota2Html + nota3Html) / 3;

// Solicitar notas de CSS
var nota1Css = parseFloat(prompt("Ingrese nota 1 [CSS]:"));
var nota2Css = parseFloat(prompt("Ingrese nota 2 [CSS]:"));
var nota3Css = parseFloat(prompt("Ingrese nota 3 [CSS]:"));

// Calcular promedio de CSS
var promCss = (nota1Css + nota2Css + nota3Css) / 3;

// Solicitar notas de JavaScript
var nota1Js = parseFloat(prompt("Ingrese nota 1 [JavaScript]:"));
var nota2Js = parseFloat(prompt("Ingrese nota 2 [JavaScript]:"));
var nota3Js = parseFloat(prompt("Ingrese nota 3 [JavaScript]:"));

// Calcular promedio de JS//
var promJs = (nota1Js + nota2Js + nota3Js) / 3;

document.getElementById("html1").innerText = nota1Html;
document.getElementById("html2").innerText = nota2Html;
document.getElementById("html3").innerText = nota3Html;
document.getElementById("htmlPromedio").innerText = promHtml.toFixed(2);

// CSS
document.getElementById("css1").innerText = nota1Css;
document.getElementById("css2").innerText = nota2Css;
document.getElementById("css3").innerText = nota3Css;
document.getElementById("cssPromedio").innerText = promCss.toFixed(2);

// JavaScript
document.getElementById("js1").innerText = nota1Js;
document.getElementById("js2").innerText = nota2Js;
document.getElementById("js3").innerText = nota3Js;
document.getElementById("jsPromedio").innerText = promJs.toFixed(2);