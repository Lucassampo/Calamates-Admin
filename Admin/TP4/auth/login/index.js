const formulario = document.getElementById('loginForm');

formulario.addEventListener('submit', async function (e) {
  e.preventDefault(); // Evita que se recargue la página

  const formData = new FormData(formulario);

  // Si querés obtener los datos como objeto:
  const datos = {};
  formData.forEach((valor, clave) => {
    datos[clave] = valor;
  });

  const { nombre, pass } = datos;
  if (validarDatos(nombre, pass)) {
    return await login(nombre, pass);
  }
  return alert("Todos los campos son requeridos");

});


const validarDatos = (nombre, pass) => {
  if (nombre.trim() === '' || pass.trim() === '') return false;
  return true;
}


const login = async (nombre, pass) => {
  try {
    const res = await fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ nombre, pass })
    });

    if(res.status === 200){
      window.location.href = '/admin/productos';
    }else if(res.status === 401){
      alert('Credenciales inválidas.');
    }else{
      alert('Error al iniciar sesion.');
    }
  } catch (error) {
    alert('Error al iniciar sesion.');
  }
};
