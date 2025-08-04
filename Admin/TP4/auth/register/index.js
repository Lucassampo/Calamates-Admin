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
    return await register(nombre, pass);
  }
  return alert("Todos los campos son requeridos");

});


const validarDatos = (nombre, pass) => {
  if (nombre.trim() === '' || pass.trim() === '') return false;
  return true;
}


const register = async (nombre, pass) => {
  try {
    const res = await fetch('http://localhost:3000/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ nombre, pass })
    });

    if(res.status === 201){
      alert('Usuario registrado exitosamente');
      window.location.href = '/auth/login';
    }else if(res.status === 409){
      alert('Usuario duplicado. Cambiar nombre.');
    }else{
      alert('Error al registrar.');
    }
  } catch (error) {
    alert('Error al registrar');
  }
};
