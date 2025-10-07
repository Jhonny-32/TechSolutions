export async function registerService({ name, description, price, quantity, image }) {
  const response = await fetch('http://192.168.0.7:3000/api/service/createService', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, description, price, quantity, image }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Error al registrar servicio');
  }

  return data;
}