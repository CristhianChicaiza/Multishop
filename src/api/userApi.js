
const API_URL = "http://localhost:3000/users"; // Ajusta si usas otro puerto o ruta

 export const createUser = async (user) => {
   const res = await fetch(API_URL, {
     method: "POST",
     headers: { "Content-Type": "application/json" },
     body: JSON.stringify(user),
   });
   const json = await res.json();
   return json.data;
 };

const API_URL1 = "http://localhost:3000/auth/login";
export const loginUser = async (email, password) => {
  const response = await fetch(API_URL1, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Error en el servidor");
  }

  return response.json(); // si todo sale bien
};

