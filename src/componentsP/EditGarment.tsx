import { useState } from "react";
import { updatePrenda } from "../api/prendasApi.js";

const EditPrendaForm = ({ prenda, onClose, onUpdated }) => {
  const [formData, setFormData] = useState({
    codigo: prenda.codigo,
    prenda: prenda.prenda,
    image: prenda.image,
    marca: prenda.marca,
    categoria: prenda.categoria,
    precio: prenda.precio,
    cantidad: prenda.cantidad,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updatePrenda(prenda.id, formData);
    //   alert("Prenda actualizada correctamente");
      onUpdated();
    } catch (error) {
      console.error("Error al actualizar prenda:", error);
      alert("No se pudo actualizar la prenda");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-md flex justify-center items-center z-50">
      <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg w-full max-w-md border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">
          ✏️ Editar Prenda
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Código</label>
            <input
              type="text"
              name="codigo"
              value={formData.codigo}
              onChange={handleChange}
              className="w-full p-2 border rounded-md bg-white/80"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Prenda</label>
            <input
              type="text"
              name="prenda"
              value={formData.prenda}
              onChange={handleChange}
              className="w-full p-2 border rounded-md bg-white/80"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">URL Imagen</label>
            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              className="w-full p-2 border rounded-md bg-white/80"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Marca</label>
            <input
              type="text"
              name="marca"
              value={formData.marca}
              onChange={handleChange}
              className="w-full p-2 border rounded-md bg-white/80"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Categoria</label>
 <select
              name="categoria"
              value={formData.categoria}
              onChange={handleChange}
              className="w-full p-2 border rounded-md bg-white/80"
            >
              <option value="">Seleccione categoria</option>
              <option value="Damas">Damas</option>
              <option value="Caballeros">Caballeros</option>
              <option value="Niños">Niños</option>
              <option value="Niñas">Niñas</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700">Precio ($)</label>
              <input
                type="number"
                name="precio"
                value={formData.precio}
                onChange={handleChange}
                className="w-full p-2 border rounded-md bg-white/80"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Cantidad (u)</label>
              <input
                type="number"
                name="cantidad"
                value={formData.cantidad}
                onChange={handleChange}
                className="w-full p-2 border rounded-md bg-white/80"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-md bg-gray-300 hover:bg-gray-400 transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-blue-500 hover:bg-blue-600 text-white transition">
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPrendaForm;
