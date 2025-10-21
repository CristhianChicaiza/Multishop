import { useEffect, useState } from "react";
import { getPrendas } from "../../api/prendasApi.js";
import Text from "../atoms/FooterText";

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

const Feature = () => {
  const [prendas, setPrendas] = useState<Prenda[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPrendas = async () => {
      try {
        const data = await getPrendas();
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
  if (prendas.length === 0) return <p>No hay prendas registradas</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {prendas.map((p) => (
        <div
          key={p.id}
          className="flex flex-col items-center bg-white shadow-md rounded-lg p-4 hover:bg-yellow-100 transition"
        >
          <img
            className="w-[200px] h-[250px] object-cover rounded mb-4"
            alt={p.prenda}
            src={p.image}
          />
          {/* <Text text={`Código: ${p.codigo}`} variant="title" /> */}
          <Text text={` ${p.prenda}`} variant="subtitle" />
          <Text text={`${p.marca}`} variant="subtitle" />
          <Text text={`${p.genero}`} variant="subtitle" />
          {/* <Text text={`Cantidad: ${p.cantidad}`} variant="subtitle" /> */}
          <Text text={`$${p.precio}`} variant="title" />
        </div>
      ))}
    </div>
  );
};

export default Feature;