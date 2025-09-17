// Valida los datos mínimos para crear un usuario
// Retorna un objeto { valid: boolean, error: string|null }

function validateUser(user) {
  if (!user) return { valid: false, error: "No se recibió usuario" };
  if (!user.nombre || user.nombre.length < 3) return { valid: false, error: "El nombre es obligatorio y debe tener al menos 3 caracteres" };
  if (!user.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(user.email)) return { valid: false, error: "Email inválido" };
  if (!user.dni || user.dni.length < 6) return { valid: false, error: "DNI obligatorio y debe tener al menos 6 dígitos" };
  if (!user.username || user.username.length < 4) return { valid: false, error: "El nombre de usuario es obligatorio y debe tener al menos 4 caracteres" };
  if (!user.password || user.password.length < 7) return { valid: false, error: "La contraseña debe tener al menos 7 caracteres" };
  if (!/[A-Z]/.test(user.password)) return { valid: false, error: "La contraseña debe tener al menos una letra mayúscula" };
  return { valid: true, error: null };
}

export default validateUser;
