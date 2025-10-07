export async function fetchServices() {
  const response = await fetch("http://192.168.0.7:3000/api/service/getServices");
  return response.json();
}