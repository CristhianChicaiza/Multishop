import { useState } from "react";
import ButtonURL from "../atoms/ButtonURL";
import { createUser } from "../../api/userApi.js";

interface Props {
  onUserCreated?: () => void;
}
interface UserForm {
  email: string;
  firstName: string;
  surName: string;
  password: string;
}

const CreateUserForm: React.FC<Props> = ({ onUserCreated }) => {
  const [form, setForm] = useState<UserForm>({
    email: "",
    firstName: "",
    surName: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.email || !form.firstName || !form.surName || !form.password) {
      alert("Todos los campos son obligatorios");
      return;
    }

    setLoading(true);

    try {
      await createUser(form);
      onUserCreated?.();
      setForm({ email: "", firstName: "", surName: "", password: "" });
    } catch (error) {
      console.error("Error al crear usuario:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex justify-center py-8">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg p-8 rounded-2xl w-full max-w-md flex flex-col gap-5"
      >
        <h2 className="text-2xl font-semibold text-center text-gray-800">
          Registrar Usuario
        </h2>

        <input
          name="firstName"
          value={form.firstName}
          onChange={handleChange}
          placeholder="Ingrese su nombre"
          className="border border-gray-300 rounded-xl px-4 py-2 shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
        />

        <input
          name="surName"
          value={form.surName}
          onChange={handleChange}
          placeholder="Ingrese su apellido"
          className="border border-gray-300 rounded-xl px-4 py-2 shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
        />

        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Ingrese su correo"
          className="border border-gray-300 rounded-xl px-4 py-2 shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
        />

        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Ingrese password"
          className="border border-gray-300 rounded-xl px-4 py-2 shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
        />

        <ButtonURL
          label={loading ? "Creando..." : "Crear usuario"}
          type="submit"
        />
      </form>
    </div>
  );
};

export default CreateUserForm;
