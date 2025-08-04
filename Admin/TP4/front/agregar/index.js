const form = document.getElementById("formProducto");
const mensaje = document.getElementById("mensaje");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const producto = {
    nombre: form.nombre.value.trim(),
    tipo: form.tipo.value,
    precio: parseFloat(form.precio.value),
    foto: form.foto.value.trim()
  };

  fetch("http://localhost:3000/api/admin/productos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(producto)
  })
    .then(res => {
      if (!res.ok) throw new Error("No se pudo guardar el producto");
      return res.json();
    })
    .then(() => {
      mensaje.className = "success-message";
      mensaje.textContent = "Producto cargado exitosamente.";
      form.reset();
      form.tipo.selectedIndex = 0; // Reinicia el select
    })
    .catch(error => {
      console.error("Error:", error);
      mensaje.className = "error-message";
      mensaje.textContent = "Ocurrió un error al cargar el producto.";
    });
});


const btnLogout = document.getElementById("btn-logout")

btnLogout.addEventListener("click", (e) => {

  fetch("http://localhost:3000/api/auth/logout", {
    method: "GET",
    credentials: "include" // Importante si usás cookies
  })
    .then(res => {
      if (!res.ok) throw new Error("Error al cerrar sesión");
      // Redirige al login u otra ruta pública
      if (res.status === 200)
        return window.location.href = "/auth/login";
    })
    .catch(err => {
      console.error("Error cerrando sesión:", err);
      alert("No se pudo cerrar la sesión.");
    });
});