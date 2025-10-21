import { useEffect, useState } from "react";
import { getPrendas, deletePrenda } from "../api/prendasApi.js";
interface Prenda {
  id: string;
  codigo: string;
  image: string;
  prenda: string;
  marca: string;
  genero: string;
  precio: number;
  cantidad: number;
}

const PrendaList = () => {
  const [prendas, setPrendas] = useState<Prenda[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

    const fetchPrendas = async () => {
      try {
        setLoading(true);
        const data = await getPrendas();
        console.log("Datos recibidos:", data);
        const formattedData = data.map((p: any) => ({
          ...p,
          precio: Number(p.precio),
          cantidad: Number(p.cantidad),
        }));

        setPrendas(formattedData);
      } catch (err) {
        console.error("Error al obtener prendas:", err);
        setError("No se pudieron cargar las prendas.");
      } finally {
        setLoading(false);
      }
    };
  useEffect(() => {
    fetchPrendas();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await deletePrenda(id);
      setPrendas(prendas.filter((p) => p.id !== id));
      console.log("Prenda eliminada:", id);
    } catch (err) {
      console.error("Error al eliminar prenda:", err);
      alert("No se pudo eliminar la prenda");
    }
  };

  if (loading) return <p>Cargando prendas...</p>;
  if (error) return <p>{error}</p>;

  if (prendas.length === 0) return <p>No hay prendas registradas</p>;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300 rounded-md shadow-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">Codigo</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">Prenda</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">URL Imagen</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">Marca</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">Genero</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">Precio</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">Cantidad</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {prendas.map((p) => (
            <tr key={p.id} className="border-t border-gray-200 hover:bg-gray-50">
              <td className="px-4 py-2">{p.codigo}</td>
              <td className="px-4 py-2">{p.prenda}</td>
              <td className="px-4 py-2">  <a href={p.image} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Ver imagen</a></td>
              <td className="px-4 py-2">{p.marca}</td>
              <td className="px-4 py-2">{p.genero}</td>
              <td className="px-4 py-2">${p.precio}</td>
              <td className="px-4 py-2">{p.cantidad}</td>
              <td>
                <button className="w-auto px-2 py-1 text-sm bg-red-300 " onClick={() => handleDelete(p.id)}>Delete</button> 
                <button className="w-auto px-2 py-1 text-sm bg-blue-300 " onClick={() => handleDelete(p.id)}>Edit</button>  
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default PrendaList;
