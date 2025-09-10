export function validaLista(lista, referencia) {
  if (new Set(lista).size !== lista.length) {
    return false;
  }

  return lista.every((item) => {
    if (referencia instanceof Set) {
      return referencia.has(item);
    } else {
      return item in referencia;
    }
  });
}
