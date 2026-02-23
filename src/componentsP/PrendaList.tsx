import { useEffect, useState } from "react";
import { getPrendas, deletePrenda } from "../api/prendasApi.js";
import EditPrendaForm from "./EditGarment";

interface Prenda {
  id: string;
  codigo: string;
  image: string;
  prenda: string;
  marca: string;
  categoria: string;
  precio: number;
  cantidad: number;
}

const PrendaList = () => {
  const [prendas, setPrendas] = useState<Prenda[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingPrenda, setEditingPrenda] = useState<Prenda | null>(null);
  const [confirmingDelete, setConfirmingDelete] = useState<Prenda | null>(null);

  const fetchPrendas = async () => {
    try {
      setLoading(true);
      const data = await getPrendas();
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

  const handleDeleteConfirmed = async () => {
    if (!confirmingDelete) return;
    try {
      await deletePrenda(confirmingDelete.id);
      setConfirmingDelete(null);
      await fetchPrendas();
      // alert("🗑️ Prenda eliminada correctamente");
    } catch (err) {
      console.error("Error al eliminar prenda:", err);
      alert("❌ No se pudo eliminar la prenda");
    }
  };

  if (loading) return <p>Cargando prendas...</p>;
  if (error) return <p>{error}</p>;
  if (prendas.length === 0) return <p>No hay prendas registradas</p>;

  return (
    <div className="overflow-x-auto relative">
      <table className="min-w-full border border-gray-300 rounded-md shadow-sm">
        <thead className="bg-gray-100">
          <tr>
             <th className="px-4 py-2 text-left font-semibold text-gray-700">N°</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">Código</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">Prenda</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">URL Imagen</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">Marca</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">Categoria</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">Precio ($)</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">Cantidad (u)</th>
            <th className="px-4 py-2 text-left font-semibold text-gray-700">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {prendas.map((p, index) => (
            <tr key={p.id} className="border-t border-gray-200 hover:bg-gray-50">
              <td className="px-4 py-2 font-medium text-gray-600">{index + 1}</td>
              <td className="px-4 py-2">{p.codigo}</td>
              <td className="px-4 py-2">{p.prenda}</td>
              <td className="px-4 py-2">¿
                <a href={p.image} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Ver imagen
                </a>
              </td>
              <td className="px-4 py-2">{p.marca}</td>
              <td className="px-4 py-2">{p.categoria}</td>
              <td className="px-4 py-2">{p.precio}</td>
              <td className="px-4 py-2">{p.cantidad}</td>
              <td className="px-4 py-2 space-x-2">
                <button
                  className="w-auto rounded-md px-4 py-1 text-sm bg-blue-300 hover:bg-blue-400"
                  onClick={() => setEditingPrenda(p)}
                >
                  Edit
                </button>
                <button
                  className="w-auto rounded-md px-3 py-1 text-sm bg-red-300 hover:bg-red-400"
                  onClick={() => setConfirmingDelete(p)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editingPrenda && (
        <EditPrendaForm
          prenda={editingPrenda}
          onClose={() => setEditingPrenda(null)}
          onUpdated={() => {
            setEditingPrenda(null);
            fetchPrendas();
          }}
        />
      )}

      {confirmingDelete && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white/90 p-6 rounded-2xl shadow-lg w-full max-w-sm border border-gray-200 text-center">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">
              ¿Eliminar esta prenda?
            </h2>
            <p className="text-gray-600 mb-5">
              <strong>{confirmingDelete.prenda}</strong> — {confirmingDelete.marca}
            </p>
            <div className="flex justify-center gap-4">
              <button
                className="px-4 py-2 rounded-md bg-gray-300 hover:bg-gray-400 transition"
                onClick={() => setConfirmingDelete(null)}
              >
                Cancelar
              </button>
              <button
                className="px-3 py-2 rounded-md bg-red-500 hover:bg-red-600 text-white transition"
                onClick={handleDeleteConfirmed}
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PrendaList;
