// Traduce los códigos de error de Firebase Auth a mensajes claros
const MESSAGES = {
  'auth/invalid-email': 'El email no es válido.',
  'auth/missing-password': 'Ingresá la contraseña.',
  'auth/weak-password': 'La contraseña tiene que tener al menos 6 caracteres.',
  'auth/email-already-in-use': 'Ya existe una cuenta con ese email. Probá iniciar sesión.',
  'auth/invalid-credential': 'Email o contraseña incorrectos.',
  'auth/user-not-found': 'No existe una cuenta con ese email.',
  'auth/wrong-password': 'Email o contraseña incorrectos.',
  'auth/too-many-requests': 'Demasiados intentos. Esperá unos minutos y volvé a probar.',
  'auth/network-request-failed': 'No hay conexión. Revisá tu internet.',
}

const getAuthErrorMessage = (error) => MESSAGES[error?.code] ?? 'Ocurrió un error. Volvé a intentarlo.'

export default getAuthErrorMessage
