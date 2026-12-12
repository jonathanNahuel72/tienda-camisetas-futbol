import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

// Datos de la app web de Firebase (Configuración del proyecto → Tus apps).
// No son una contraseña: son públicos y los usa el front para conectarse.
const firebaseConfig = {
  apiKey: 'AIzaSyAyqwtXrwDDyavb32RHmJlKr4iWKVYz43k',
  authDomain: 'tienda-camisetas-9529c.firebaseapp.com',
  projectId: 'tienda-camisetas-9529c',
  storageBucket: 'tienda-camisetas-9529c.firebasestorage.app',
  messagingSenderId: '215488054549',
  appId: '1:215488054549:web:cc9d39474a6f13ae26d51c',
}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)
