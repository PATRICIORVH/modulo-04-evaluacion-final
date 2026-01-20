// main.js
const manager = new UsersManager();
const output = document.getElementById('output');

// Esperar a que los datos carguen (XMLHttpRequest es asincrónico)
setTimeout(() => {

  // Botón 1: Listar todos los usuarios
  document.getElementById('btn1').addEventListener('click', () => {
    const resultado = manager.listarTodos();
    console.clear();
    console.log(resultado);
    output.textContent = resultado.join('\n');
  });

  // Botón 2: Info de usuario (username y email)
  document.getElementById('btn2').addEventListener('click', () => {
    const nombre = prompt('Ingrese el nombre del usuario:');
    if (nombre) {
      const resultado = manager.buscarInfoBasica(nombre);
      console.clear();
      console.log(resultado);
      output.textContent = resultado;
    }
  });

  // Botón 3: Dirección de usuario
  document.getElementById('btn3').addEventListener('click', () => {
    const nombre = prompt('Ingrese el nombre del usuario:');
    if (nombre) {
      const resultado = manager.buscarDireccion(nombre);
      console.clear();
      console.log(resultado);
      output.textContent = resultado;
    }
  });

  // Botón 4: Info avanzada (teléfono, web, compañía)
  document.getElementById('btn4').addEventListener('click', () => {
    const nombre = prompt('Ingrese el nombre del usuario:');
    if (nombre) {
      const resultado = manager.buscarInfoAvanzada(nombre);
      console.clear();
      console.log(resultado);
      output.textContent = resultado;
    }
  });

  // Botón 5: Listar compañías y catchphrase
  document.getElementById('btn5').addEventListener('click', () => {
    const resultado = manager.listarCompanias();
    console.clear();
    console.log(resultado);
    output.textContent = resultado.join('\n');
  });

  // Botón 6: Usuarios ordenados alfabéticamente
  document.getElementById('btn6').addEventListener('click', () => {
    const resultado = manager.listarOrdenados();
    console.clear();
    console.log(resultado);
    output.textContent = resultado.join('\n');
  });

}, 1000);
