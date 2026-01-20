// UsersManager.js
class UsersManager {
  constructor() {
    this.users = [];
    this.loadData();
  }

  // Cargar datos mediante XMLHttpRequest
  loadData() {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', 'https://jsonplaceholder.typicode.com/users', true);
    
    xhr.onload = () => {
      if (xhr.status === 200) {
        this.users = JSON.parse(xhr.responseText);
        console.log('Usuarios cargados:', this.users);
      } else {
        console.error('Error al cargar datos:', xhr.status);
      }
    };
    
    xhr.onerror = () => {
      console.error('Error de conexión');
    };
    
    xhr.send();
  }

  // 1) Listar nombres de todos los usuarios
  listarTodos() {
    return this.users.map(u => u.name);
  }

  // 2) Buscar usuario por nombre y mostrar username y email
  buscarInfoBasica(nombre) {
    const usuario = this.users.find(u => u.name.toLowerCase() === nombre.toLowerCase());
    if (!usuario) return `Usuario "${nombre}" no encontrado`;
    return `Nombre: ${usuario.name}\nUsername: ${usuario.username}\nEmail: ${usuario.email}`;
  }

  // 3) Buscar usuario por nombre y mostrar dirección completa
  buscarDireccion(nombre) {
    const usuario = this.users.find(u => u.name.toLowerCase() === nombre.toLowerCase());
    if (!usuario) return `Usuario "${nombre}" no encontrado`;
    
    const dir = usuario.address;
    return `Dirección de ${usuario.name}:\nCalle: ${dir.street}\nSuite: ${dir.suite}\nCiudad: ${dir.city}\nCódigo Postal: ${dir.zipcode}\nCoordenadas: ${dir.geo.lat}, ${dir.geo.lng}`;
  }

  // 4) Buscar usuario y mostrar info avanzada (teléfono, web, compañía)
  buscarInfoAvanzada(nombre) {
    const usuario = this.users.find(u => u.name.toLowerCase() === nombre.toLowerCase());
    if (!usuario) return `Usuario "${nombre}" no encontrado`;
    
    return `Información avanzada de ${usuario.name}:\nTeléfono: ${usuario.phone}\nSitio web: ${usuario.website}\nCompañía: ${usuario.company.name}`;
  }

  // 5) Listar compañías y catchphrase
  listarCompanias() {
    return this.users.map(u => `${u.company.name} - "${u.company.catchPhrase}"`);
  }

  // 6) Listar usuarios ordenados alfabéticamente
  listarOrdenados() {
    return this.users
      .map(u => u.name)
      .sort((a, b) => a.localeCompare(b));
  }
}
