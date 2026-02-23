import React from "react";
import { useCart } from "../../context/CartContext";
interface Prenda {
  id: string;
  codigo?: string;
  image?: string;
  prenda: string;
  marca: string;
  categoria: string;
  precio: number;
  cantidad: number;
}

// Imagen fallback para cuando no exista una imagen real
const FALLBACK_IMAGE = "/mnt/data/acd6ea05-a450-4772-9cf6-8ddd185c0bb5.png";

interface Props {
  prenda: Prenda | null;
  onClose: () => void;
}

const ModalPrenda: React.FC<Props> = ({ prenda, onClose }) => {
  const { addToCart } = useCart();
  if (!prenda) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">

      {/* FONDO OSCURO */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* VENTANA */}
      <div className="relative bg-white rounded-xl shadow-xl w-[90%] max-w-3xl mx-auto z-10 overflow-hidden animate-[fadeIn_0.2s_ease]">

        {/* HEADER */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-semibold">{prenda.prenda}</h2>
          <button
            onClick={onClose}
            className="text-gray-700 hover:text-black text-xl"
          >
            ✕
          </button>
        </div>
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex justify-center items-center">
            <img
              src={prenda.image || FALLBACK_IMAGE}
              alt={prenda.prenda}
              className="max-h-[420px] object-contain rounded"
            />
          </div>

          <div className="space-y-3">
            <p><strong>Marca:</strong> {prenda.marca}</p>
            <p><strong>Categoría:</strong> {prenda.categoria}</p>
            <p><strong>Código:</strong> {prenda.codigo ?? "—"}</p>
            <p><strong>Stock:</strong> {prenda.cantidad}</p>
            <p className="text-2xl font-bold">${prenda.precio}</p>

            <div className="pt-4 flex gap-3">
      <button
        className="px-4 py-2 bg-yellow-400 rounded-lg font-medium hover:bg-yellow-500 transition"
        onClick={() => {
          addToCart(prenda);  // <-- Añadir al carrito
          alert("Producto añadido al carrito");
          onClose();
        }}
      >
        Añadir al carrito
      </button>

              <button
                onClick={onClose}
                className="px-4 py-2 border rounded-lg hover:bg-gray-100 transition"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalPrenda;
