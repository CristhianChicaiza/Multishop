const API_URL = "http://localhost:3000/prendas/upload";

export const upload = async (formData) => {
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      throw new Error(`Error en la subida: ${res.status} ${res.statusText}`);
    }

    const json = await res.json();
    return json;
  } catch (err) {
    console.error("Error al subir archivo:", err);
    throw err;
  }
};