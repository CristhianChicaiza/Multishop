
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

