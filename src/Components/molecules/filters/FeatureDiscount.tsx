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

interface FeatureDiscountProps {
  discountCategory: string;
}

const DISCOUNT = 0.05;

const FeatureDiscount: React.FC<FeatureDiscountProps> = ({ discountCategory }) => {
  const [prendas, setPrendas] = useState<Prenda[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPrenda, setSelectedPrenda] = useState<Prenda | null>(null);

  useEffect(() => {
    if (!discountCategory) return;

    const fetchPrendas = async () => {
      try {
        setLoading(true);
        const data = await getPrendasByCategory(discountCategory);
        const formatted = data.map((p: any) => ({
          ...p,
          precio: Number(p.precio),
          cantidad: Number(p.cantidad),
        }));
        setPrendas(formatted);
      } catch {
        setError("No se pudieron cargar las prendas.");
      } finally {
        setLoading(false);
      }
    };

    fetchPrendas();
  }, [discountCategory]);

  if (!discountCategory)
    return <p className="text-center mt-4">Seleccione una categoría en descuento</p>;

  if (loading) return <p>Cargando prendas...</p>;
  if (error) return <p>{error}</p>;
  if (prendas.length === 0)
    return <p>No hay prendas registradas en {discountCategory}</p>;

  return (
    <>
      <div className="text-center my-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
          {discountCategory}
        </h2>
        <p className="text-yellow-600 font-semibold mt-1">
        Descuento especial para {discountCategory}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
        {prendas.map((p) => {
          const discountedPrice = Number(
            (p.precio * (1 - DISCOUNT)).toFixed(2)
          );

          return (
            <div
              key={p.id}
              onClick={() => setSelectedPrenda(p)}
              className="flex flex-col items-center bg-white shadow-md rounded-lg p-4 hover:bg-yellow-100 transition cursor-pointer"
            >
              <img
                className="w-[200px] h-[250px] object-cover rounded mb-4"
                alt={p.prenda}
                src={p.image}
              />

              <Text text={p.prenda} variant="subtitle" />
              <Text text={p.marca} variant="subtitle" />

              <p className="text-gray-500 line-through text-sm">
                ${p.precio.toFixed(2)}
              </p>

              <p className="text-green-600 font-bold text-lg">
                ${discountedPrice}
              </p>

              <span className="mt-1 text-xs bg-red-500 text-white px-2 py-1 rounded">
                -5% OFF
              </span>
            </div>
          );
        })}
      </div>

      <Buys
        prenda={
          selectedPrenda
            ? {
                ...selectedPrenda,
                precio: Number(
                  (selectedPrenda.precio * (1 - DISCOUNT)).toFixed(2)
                ),
              }
            : null
        }
        onClose={() => setSelectedPrenda(null)}
      />
    </>
  );
};

export default FeatureDiscount;
