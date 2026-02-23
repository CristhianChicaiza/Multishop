import { useEffect, useState } from "react";
import { getPrendasByCategory } from "../../../api/filters.js";
import Text from "../../atoms/FooterText.js";
import Buys from "../Buys.js";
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

const FeatureBoys = () => {
  const [prendas, setPrendas] = useState<Prenda[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPrenda, setSelectedPrenda] = useState<Prenda | null>(null);
  useEffect(() => {
    const fetchPrendas = async () => {
      try {
        // Filtramos por categoría Niños
        const data = await getPrendasByCategory("Niños");
        const formatted = data.map((p: any) => ({
          ...p,
          precio: Number(p.precio),
          cantidad: Number(p.cantidad),
        }));
        setPrendas(formatted);
      } catch (err) {
        setError("No se pudieron cargar las prendas.");
      } finally {
        setLoading(false);
      }
    };

    fetchPrendas();
  }, []);

  if (loading) return <p>Cargando prendas...</p>;
  if (error) return <p>{error}</p>;
  if (prendas.length === 0) return <p>No hay prendas registradas en Niños</p>;

  return (
    <>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {prendas.map((p) => (
        <div
          key={p.id}
          onClick={() => setSelectedPrenda(p)}
          className="flex flex-col items-center bg-white shadow-md rounded-lg p-4 hover:bg-yellow-100 transition"
        >
          <img
            className="w-[200px] h-[250px] object-cover rounded mb-4"
            alt={p.prenda}
            src={p.image}
          />
          <Text text={` ${p.prenda}`} variant="subtitle" />
          <Text text={`${p.marca}`} variant="subtitle" />
          <Text text={`${p.categoria}`} variant="subtitle" />
          <Text text={`$${p.precio}`} variant="title" />
        </div>
      ))}
    </div>
        <Buys
        prenda={selectedPrenda}
        onClose={() => setSelectedPrenda(null)}
      /> 
      </>
  );
};

export default FeatureBoys;
