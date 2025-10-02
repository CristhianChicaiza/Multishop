
const API_URL = "http://localhost:3000/product"; // Ajusta si usas otro puerto o ruta

export const getPrendas = async () => {
   const res = await fetch(API_URL);
   const json = await res.json();
      console.log("Datos recividos del backend: ", json);
   return json.data ?? json;
 }; 

 export const createPrenda = async (prenda) => {
   const res = await fetch(API_URL, {
     method: "POST",
     headers: { "Content-Type": "application/json" },
     body: JSON.stringify(prenda),
   });
   const json = await res.json();
   return json.data;
 };

export const deletePrenda = async (id) => {
   const res = await fetch(`${API_URL}/${id}`, {
     method: "DELETE",
   });
   const json = await res.json();
   return json.data;
 };
