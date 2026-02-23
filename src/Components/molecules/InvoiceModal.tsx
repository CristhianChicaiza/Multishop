import React from "react";

const InvoiceModal = ({ cart, onClose }) => {
  const total = cart.reduce(
    (sum, item) => sum + item.precio * item.quantity,
    0
  );
const message = encodeURIComponent(
  `🧾 *FACTURA DE COMPRA*\n\n` +
    cart
      .map(
        (item) =>
          `🔸 *${item.prenda}*\n   Marca: ${item.marca}\n   Categoría: ${item.categoria}\n   Cantidad: ${item.quantity}\n   Precio c/u: $${item.precio}\n   Subtotal: $${item.precio * item.quantity}\n`
      )
      .join("\n") +
    `\n🟩 *TOTAL A PAGAR:* $${total}`
);


  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white w-[350px] p-5 rounded-lg shadow-lg">
        <h2 className="text-xl font-bold mb-4">Factura</h2>

        {cart.map((item) => (
          <div key={item.id} className="flex justify-between border-b py-2">
            <span>
              {item.prenda} (x{item.quantity})
            </span>
            <span>${item.precio * item.quantity}</span>
          </div>
        ))}

        <h3 className="text-lg font-bold mt-3">Total: ${total}</h3>

        {/* Botón WhatsApp */}
        <a
          href={`https://wa.me/5930960761913?text=${message}`}
          target="_blank"
          className="mt-4 block w-full text-center bg-green-500 text-white py-2 rounded"
        >
          Enviar por WhatsApp
        </a>

        <button
          className="mt-3 w-full bg-gray-400 text-white py-2 rounded"
          onClick={onClose}
        >
          Cerrar
        </button>
      </div>
    </div>
  );
};

export default InvoiceModal;
