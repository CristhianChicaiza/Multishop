import { useCart } from "../../context/CartContext";
import { useState } from "react";
import InvoiceModal from "./InvoiceModal";
const CartWindow = () => {
  const { cart, removeFromCart, clearCart } = useCart();
const [openInvoice, setOpenInvoice] = useState(false);
  if (cart.length === 0) return <p>Carrito vacío</p>;

  return (
    <div className="p-4 bg-white rounded shadow-lg">
            {openInvoice && <InvoiceModal cart={cart} onClose={() => setOpenInvoice(false)} />}
      <h2 className="text-xl font-bold mb-3">Carrito de compra</h2>

      {cart.map((item) => (
        <div key={item.id} className="flex justify-between border-b py-2">
          <span>{item.prenda} (x{item.quantity})</span>
          <span>${item.precio * item.quantity}</span>

          <button
            className="text-red-500"
            onClick={() => removeFromCart(item.id)}
          >
            Quitar
          </button>
        </div>
      ))}
      <button
        className="mt-4 px-3 py-2 bg-yellow-500 text-white rounded"
        onClick={() => setOpenInvoice(true)}
      >
        Realizar compra
      </button>
    </div>
  );
};

export default CartWindow;
