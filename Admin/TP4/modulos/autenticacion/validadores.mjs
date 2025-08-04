
// Validaciones de: valores en todos los campos, que no vengan campos invalidos, que no vengan datos invalidos.
export const chequearCamposRequeridos = (body) => {
  const campos = [ 'nombre', 'pass'];

  for (const campo of campos) {
    const valor = body[campo];
    if (!valor) return false; // null, undefined, 0, '', false
    if (typeof valor === 'string' && valor.trim() === '') return false;
  }

  return true;
}


export const chequearCamposValidos = (body) => {
  const camposPermitidos = new Set(['nombre', 'pass']);
  const clavesBody = Object.keys(body);

  // Verifica si hay algún campo que no está en la lista permitida
  const tieneCamposInvalidos = clavesBody.some(clave => !camposPermitidos.has(clave));

  return !tieneCamposInvalidos;
};

export const chequearTipoDato = (body) => {
  const { nombre, pass } = body;
  if (typeof nombre !== 'string') return false;
  if (typeof pass !== 'string') return false;
  return true;
}