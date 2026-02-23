import { useState } from "react";
import { createPrenda } from "../api/prendasApi.js";
import ButtonURL from "../Components/atoms/ButtonURL.js";

interface Props {
  onPrendaCreated: () => void; // Callback para actualizar la tabla
}

const CreatePrendaForm: React.FC<Props> = ({ onPrendaCreated }) => {
  const [form, setForm] = useState({
    codigo: "",
    image: "",
    prenda: "",
    marca: "",
    categoria: "",
    precio: "",
    cantidad: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      ...form,
      precio: Number(form.precio),
      cantidad: Number(form.cantidad),
    };

    try {
      await createPrenda(payload);
      console.log("Prenda created:", payload);
      setForm({ codigo:"", image:"", prenda: "", marca: "", categoria:"", precio: "", cantidad: "" });
      
      // 🔹 Actualiza la tabla automáticamente
      onPrendaCreated();
    } catch (err) {
      console.error("Error al crear prenda:", err);
    }
  };

  return (
  <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
    <div className="flex flex-col gap-4 p-6 border border-gray-300 rounded-lg shadow-md bg-white">
      
      <label className="flex flex-col text-sm font-medium text-gray-700">
        Código
        <input
          className="mt-1 border border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          name="codigo"
          value={form.codigo}
          onChange={handleChange}
          placeholder="Ingrese código"
        />
      </label>

      <label className="flex flex-col text-sm font-medium text-gray-700">
        Imagen (URL)
        <input
          className="mt-1 border border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          name="image"
          value={form.image}
          onChange={handleChange}
          placeholder="Ingrese URL de imagen"
        />
      </label>

      <label className="flex flex-col text-sm font-medium text-gray-700">
        Tipo de prenda
        <input
          className="mt-1 border border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          name="prenda"
          value={form.prenda}
          onChange={handleChange}
          placeholder="Ingrese tipo de prenda"
        />
      </label>

      <label className="flex flex-col text-sm font-medium text-gray-700">
        Marca
        <input
          className="mt-1 border border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          name="marca"
          value={form.marca}
          onChange={handleChange}
          placeholder="Ingrese marca"
        />
      </label>

      <label className="flex flex-col text-sm font-medium text-gray-700">
        Categoría
        <select
          name="categoria"
          value={form.categoria}
          onChange={handleChange}
          className="mt-1 border border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Seleccione categoría</option>
          <option value="Damas">Damas</option>
          <option value="Caballeros">Caballeros</option>
          <option value="Niños">Niños</option>
          <option value="Niñas">Niñas</option>
        </select>
      </label>

      <label className="flex flex-col text-sm font-medium text-gray-700">
        Precio
        <input
          type="number"
          className="mt-1 border border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          name="precio"
          value={form.precio}
          onChange={handleChange}
          placeholder="Ingrese precio"
        />
      </label>

      <label className="flex flex-col text-sm font-medium text-gray-700">
        Cantidad
        <input
          type="number"
          className="mt-1 border border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          name="cantidad"
          value={form.cantidad}
          onChange={handleChange}
          placeholder="Ingrese cantidad"
        />
      </label>
      <div className="flex justify-center items-center mt-4">
      <ButtonURL label="Crear prenda" type="submit" />
</div>
    </div>
    
  </form>
);

};

export default CreatePrendaForm;