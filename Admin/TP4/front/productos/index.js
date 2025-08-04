document.addEventListener("DOMContentLoaded", () => {
  getProductos();
  logout();
});

const getProductos = () => {
  const container = document.getElementById("productos-container");
  container.innerHTML = ""; // Limpiamos el contenedor antes de recargar

  fetch("http://localhost:3000/api/admin/productos")
    .then((res) => {
      if (!res.ok) throw new Error("Error al obtener productos");
      return res.json();
    })
    .then((productos) => {
      productos.forEach((producto) => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
          <img src="${producto.foto}" alt="${producto.nombre}" />
          <div class="card-content">
            <h2>${producto.nombre}</h2>
            <p>Categoría: ${producto.tipo}</p>
            <p>Precio: $${producto.precio.toLocaleString("es-AR")}</p>
          </div>
          <div class="card-footer">
            <button class="btn btn-edit" data-id="${producto._id}">Modificar</button>
            <button class="btn btn-delete" data-id="${producto._id}">Eliminar</button>
          </div>
        `;

        // Botón Eliminar
        const deleteBtn = card.querySelector(".btn-delete");
        deleteBtn.addEventListener("click", () => {
          eliminarProducto(producto._id);
        });

        // Botón Modificar
        const editBtn = card.querySelector(".btn-edit");
        editBtn.addEventListener("click", () => {
          window.location.href = `/admin/editar/index.html?id=${producto._id}`;
        });

        container.appendChild(card);
      });
    })
    .catch((error) => {
      console.error("Error:", error);
      container.innerHTML = "<p style='color: red'>No se pudieron cargar los productos.</p>";
    });
};

const eliminarProducto = (id) => {
  if (!confirm("¿Estás seguro de que querés eliminar este producto?")) return;

  fetch(`http://localhost:3000/api/admin/productos/${id}`, {
    method: "DELETE"
  })
    .then((res) => {
      if (!res.ok) throw new Error("Error al eliminar producto");
      return res.json();
    })
    .then(() => {
      alert("Producto eliminado exitosamente.");
      getProductos(); // Recargar productos
    })
    .catch((error) => {
      console.error("Error eliminando producto:", error);
      alert("Ocurrió un error al intentar eliminar el producto.");
    });
};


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