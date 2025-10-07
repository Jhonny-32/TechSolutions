export async function loginUser(email, password) {
  // Reemplaza esta URL con el endpoint de tu API para login
  const response = await fetch('http://192.168.0.7:3000/api/user/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Error al iniciar sesión');
  }

  return data; // Devuelve los datos (incluyendo el token)
}