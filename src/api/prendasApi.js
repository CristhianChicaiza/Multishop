
const API_URL = "http://localhost:3000/product";
const API_URLU = "http://localhost:3000/api/product";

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

export const updatePrenda = async (id, prenda) => {
  console.log("Enviando datos al backend:", prenda);

  const res = await fetch(`http://localhost:3000/product/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...prenda,
      id,
      precio: Number(prenda.precio),
      cantidad: Number(prenda.cantidad),
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Error HTTP ${res.status}: ${text}`);
  }

  const json = await res.json();
  console.log("Respuesta del backend al actualizar:", json);
  return json.data ?? json;
};
