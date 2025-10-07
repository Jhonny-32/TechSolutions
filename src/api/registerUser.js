export async function registerUser({ name, lastname, email, dni, password }) {
  const response = await fetch('http://192.168.0.7:3000/api/user/create', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, lastname, email, dni, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Error al registrar usuario');
  }

  return data;
}