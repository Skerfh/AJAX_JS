// JavaScript

function mostrarResultado(texto) {
  document.getElementById("resultado").innerText = texto;
}

// 1. Verificar palíndromo
function ejercicio1() {
  let t = document.getElementById("texto").value;

  if (t.trim() === "") {
    mostrarResultado("Por favor ingresa una palabra o frase.");
    return;
  }

  let limpio = t.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");

  let inv = limpio.split("").reverse().join("");

  if (limpio === inv) {
    mostrarResultado('"' + t + '" es palíndromo');
  } else {
    mostrarResultado('"' + t + '" no es palíndromo');
  }
}

// 2. Comparar números
function ejercicio2() {
  let n1 = document.getElementById("num1").value;
  let n2 = document.getElementById("num2").value;

  if (n1 === "" || n2 === "") {
    mostrarResultado("Por favor ingresa ambos números.");
    return;
  }

  n1 = parseFloat(n1);
  n2 = parseFloat(n2);

  if (n1 > n2) {
    mostrarResultado("El número mayor es: " + n1);
  } else if (n2 > n1) {
    mostrarResultado("El número mayor es: " + n2);
  } else {
    mostrarResultado("Los números son iguales.");
  }
}

// 3. Encontrar vocales

function ejercicio3() {
  let f = document.getElementById("texto").value;

  if (f.trim() === "") {
    mostrarResultado("Por favor ingresa una frase.");
    return;
  }

  let a = false, e = false, i = false, o = false, u = false;

  for (let l of f.toLowerCase()) {
    l = l.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    if (l === "a") a = true;
    if (l === "e") e = true;
    if (l === "i") i = true;
    if (l === "o") o = true;
    if (l === "u") u = true;
  }

  let resultado = "";

  if (a) resultado += "a ";
  if (e) resultado += "e ";
  if (i) resultado += "i ";
  if (o) resultado += "o ";
  if (u) resultado += "u ";

  if (resultado === "") {
    mostrarResultado("No se encontraron vocales.");
  } else {
    mostrarResultado("Vocales encontradas: " + resultado);
  }
}


// 4. Contar vocales
function ejercicio4() {
  let f = document.getElementById("texto").value;

  if (f.trim() === "") {
    mostrarResultado("Por favor ingresa una frase.");
    return;
  }

  let a = 0, e = 0, i = 0, o = 0, u = 0;

  for (let l of f.toLowerCase()) {
    l = l.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    if (l === "a") a++;
    if (l === "e") e++;
    if (l === "i") i++;
    if (l === "o") o++;
    if (l === "u") u++;
  }

  let total = a + e + i + o + u;

  if (total === 0) {
    mostrarResultado("No se encontraron vocales.");
  } else {
    mostrarResultado("a: " + a + " e: " + e + " i: " + i + " o: " + o + " u: " + u);
  }
}

// AJAX
window.onload = function() {
  let url = document.getElementById("url");

  if (url) {
    url.value = window.location.href;
  }
};

function cargarContenido() {
  let url = document.getElementById("url").value;

  if (url.trim() === "") {
    document.getElementById("contenido").innerText = "Por favor ingresa una URL.";
    return;
  }

  let xhr = new XMLHttpRequest();

  xhr.onreadystatechange = function() {
    document.getElementById("estado").innerText = xhr.readyState;

    if (xhr.readyState == 4) {
      document.getElementById("contenido").innerText = xhr.responseText;
      document.getElementById("cabeceras").innerText = xhr.getAllResponseHeaders();
      document.getElementById("codigo").innerText = xhr.status + " " + xhr.statusText;
    }
  };

  xhr.open("GET", url, true);
  xhr.send();
}