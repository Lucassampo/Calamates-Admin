const form = document.getElementById("formEditar");
const mensaje = document.getElementById("mensaje");

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

if (!id) {
  mensaje.textContent = "ID de producto no especificado.";
  form.style.display = "none";
} else {
  fetch(`http://localhost:3000/api/admin/productos/${id}`)
    .then(res => {
      if (!res.ok) throw new Error("Producto no encontrado");
      return res.json();
    })
    .then(producto => {
      console.log(producto);
      form.nombre.value = producto[0].nombre;
      form.tipo.value = producto[0].tipo;
      form.precio.value = producto[0].precio;
      form.foto.value = producto[0].foto;
    })
    .catch(error => {
      console.error(error);
      mensaje.textContent = "No se pudo cargar el producto.";
      form.style.display = "none";
    });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const productoActualizado = {
    nombre: form.nombre.value.trim(),
    tipo: form.tipo.value,
    precio: parseFloat(form.precio.value),
    foto: form.foto.value.trim()
  };

  fetch(`http://localhost:3000/api/admin/productos/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(productoActualizado)
  })
    .then(res => {
      if (!res.ok) throw new Error("Error al actualizar producto");
      return res.json();
    })
    .then(() => {
      window.location.href = "../productos/index.html";
    })
    .catch(error => {
      console.error("Error:", error);
      mensaje.textContent = "Ocurrió un error al actualizar el producto.";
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