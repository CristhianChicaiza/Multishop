import { useState } from "react";
import { upload } from "../api/upload.js";
import ButtonURL from "../Components/atoms/ButtonURL.js";

interface Props {
  onPrendaCreated: () => void; // Callback para actualizar la tabla
}

const CreateInventoryForm: React.FC<Props> = ({ onPrendaCreated }) => {
  const [form, setForm] = useState<{
    file: File | null;
  }>({
    file: null,
  });
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.file) {
      alert("Por favor, seleccione un archivo CSV.");
      return;
    }
    const formData = new FormData();
    formData.append("file", form.file);
    try {
      await upload(formData);
      console.log("Archivo de inventario subido:", form.file.name);
      setForm({ file: null });
      onPrendaCreated();
    } catch (err) {
      console.error("Error al subir archivo de inventario:", err);
    }
  };
  return (
  <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
    <div className="flex flex-col gap-4 p-6 border border-gray-300 rounded-lg shadow-md bg-white">
      
<label className="flex flex-col text-sm font-medium text-gray-700">
        Ingrese archivo de inventario (CSV)
        <input
          type="file"
          accept=".csv"
          className="mt-1 border border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          name="file"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              setForm({ ...form, file });
            }
          }}
        />
      </label>

      <div className="flex justify-center items-center mt-4">
      <ButtonURL label="Crear prenda" type="submit" />
</div>
    </div>
    
  </form>
);
};
export default CreateInventoryForm;