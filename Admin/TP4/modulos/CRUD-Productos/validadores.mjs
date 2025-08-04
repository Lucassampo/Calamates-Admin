
// Validaciones de: valores en todos los campos, que no vengan campos invalidos, que no vengan datos invalidos.
export const chequearCamposRequeridos = (body) => {
  const campos = ['tipo', 'nombre', 'precio', 'foto'];

  for (const campo of campos) {
    const valor = body[campo];
    if (!valor) return false; // null, undefined, 0, '', false
    if (typeof valor === 'string' && valor.trim() === '') return false;
  }

  return true;
}



export const chequearCamposValidos = (body) => {
  const camposPermitidos = new Set(['tipo', 'nombre', 'precio', 'foto']);
  const clavesBody = Object.keys(body);

  // Verifica si hay algún campo que no está en la lista permitida
  const tieneCamposInvalidos = clavesBody.some(clave => !camposPermitidos.has(clave));

  return !tieneCamposInvalidos;
};

export const chequearTipoDato = (body) => {
  const { tipo, nombre, precio, foto } = body;
  if (tipo !== 'yerba' && tipo !== 'mate' && tipo !== 'accesorio' ) return false;
  if (typeof nombre !== 'string') return false;
  if (isNaN(Number(precio))) return false;
  if (typeof foto !== 'string') return false;
  return true;
}