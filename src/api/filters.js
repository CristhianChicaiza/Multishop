const API_URL = "http://localhost:3000/product/by-category";


export const getPrendasByCategory = async (categoria) => {
    const res = await fetch(`${API_URL}?categoria=${encodeURIComponent(categoria)}`);
    const json = await res.json();
    console.log("Datos recibidos del backend por categoría: ", json);
    return json.data ?? json;
};
