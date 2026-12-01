/* localStorage seguro: si el navegador lo bloquea (modo privado, iframes), no rompe nada */

export function leer(clave, porDefecto) {
  try {
    const v = window.localStorage.getItem(clave)
    return v == null ? porDefecto : JSON.parse(v)
  } catch {
    return porDefecto
  }
}

export function guardar(clave, valor) {
  try {
    window.localStorage.setItem(clave, JSON.stringify(valor))
  } catch {
    /* sin almacenamiento disponible */
  }
}

export function leerSesion(clave) {
  try {
    return window.sessionStorage.getItem(clave)
  } catch {
    return null
  }
}

export function guardarSesion(clave, valor) {
  try {
    window.sessionStorage.setItem(clave, valor)
  } catch {
    /* sin almacenamiento disponible */
  }
}
