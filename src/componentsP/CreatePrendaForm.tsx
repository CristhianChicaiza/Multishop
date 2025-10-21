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
      setForm({ codigo:"", image:"", prenda: "", marca: "", genero:"", precio: "", cantidad: "" });
      
      // 🔹 Actualiza la tabla automáticamente
      onPrendaCreated();
    } catch (err) {
      console.error("Error al crear prenda:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col items-center justify-center gap-4 py-4">
        <input name="codigo" value={form.codigo} onChange={handleChange} placeholder="Ingrese codigo" />
        <input name="image" value={form.image} onChange={handleChange} placeholder="Ingrese URL de imagen" />
        <input name="prenda" value={form.prenda} onChange={handleChange} placeholder="INgrese tipo de prenda" />
        <input name="marca" value={form.marca} onChange={handleChange} placeholder="Ingrese la marca" />
        <input name="genero" value={form.genero} onChange={handleChange} placeholder="Ingrese genero" />
        <input name="precio" value={form.precio} onChange={handleChange} placeholder="Ingrese precio" />
        <input name="cantidad" value={form.cantidad} onChange={handleChange} placeholder="Ingrese cantidad" />
        <ButtonURL label="Create" type="submit"></ButtonURL>
      </div>
    </form>
  );
};

export default CreatePrendaForm;
