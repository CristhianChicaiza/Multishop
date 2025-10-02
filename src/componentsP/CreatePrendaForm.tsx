import { useState } from "react";
import { createPrenda } from "../api/prendasApi.js";
import ButtonURL from "../Components/atoms/ButtonURL.js";

interface Props {
  onPrendaCreated: () => void; // Callback para actualizar la tabla
}

const CreatePrendaForm: React.FC<Props> = ({ onPrendaCreated }) => {
  const [form, setForm] = useState({
    codigo: "",
    prenda: "",
    marca: "",
    genero: "",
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
      setForm({ codigo:"", prenda: "", marca: "", genero:"", precio: "", cantidad: "" });
      
      // 🔹 Actualiza la tabla automáticamente
      onPrendaCreated();
    } catch (err) {
      console.error("Error al crear prenda:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col items-center justify-center gap-4 py-4">
        <input name="codigo" value={form.codigo} onChange={handleChange} placeholder="Codigo" />
        <input name="prenda" value={form.prenda} onChange={handleChange} placeholder="Prenda" />
        <input name="marca" value={form.marca} onChange={handleChange} placeholder="Marca" />
        <input name="genero" value={form.genero} onChange={handleChange} placeholder="Genero" />
        <input name="precio" value={form.precio} onChange={handleChange} placeholder="Precio" />
        <input name="cantidad" value={form.cantidad} onChange={handleChange} placeholder="Cantidad" />
        <ButtonURL label="Create" type="submit"></ButtonURL>
      </div>
    </form>
  );
};

export default CreatePrendaForm;
