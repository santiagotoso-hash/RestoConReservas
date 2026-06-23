//Zona donde conectamos al DOM
const root = document.getElementById("root");


// Zona de logica JS
const num1 = 5;
const num2 = 10;



//Zona de HTML inyectado
const newCode = `<h1>Las suma de los num es ${num1 + num2}, Hello World</h1>`;

root.innerHTML = newCode;
