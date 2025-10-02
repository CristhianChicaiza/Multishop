import { useState } from "react";
import ButtonURL from "../atoms/ButtonURL";
import {createUser} from "../../api/userApi.js";

interface Props {
  onUserCreated?: () => void; // Callback para actualizar la tabla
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
  }finally {
      setLoading(false);
    }

};

  return (

    <>
        <form onSubmit={handleSubmit}>
      <div className="flex flex-col items-center justify-center gap-4 py-4">
        <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="Ingrese su nombre" />
        <input name="surName" value={form.surName} onChange={handleChange} placeholder="Ingrese su apellido" />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Ingrese su correo" />
        <input name="password" value={form.password} onChange={handleChange} placeholder="Ingrese password" />
        <ButtonURL label="Create" type="submit"></ButtonURL>
      </div>
    </form>
    </>

 )
};
export default CreateUserForm;