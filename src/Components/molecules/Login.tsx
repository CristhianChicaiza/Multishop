import { useState } from "react";
import ButtonURL from "../atoms/ButtonURL";
import { Link, useNavigate } from "react-router-dom";
import Image from "../atoms/Img";
import loginimg from "../../image/login.png";
import Text from "../atoms/Text";
import { loginUser } from "../../api/userApi.js";
import { useAuth } from "../context/AuthContext";

interface Props {
  onUserCreated?: () => void;
}

interface UserForm {
  email: string;
  password: string;
}

const UserLogin: React.FC<Props> = ({ onUserCreated }) => {
  const [formState, setFormState] = useState<UserForm>({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const onInputChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = ev.target;
    setFormState({ ...formState, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formState.email || !formState.password) {
      alert("Todos los campos son obligatorios");
      return;
    }

    setLoading(true);

    try {
      const result = await loginUser(formState.email, formState.password);

      if (result.success) {
        localStorage.setItem("token", result.token);
        localStorage.setItem("role", result.user.role);
 localStorage.setItem("user", JSON.stringify(result.user));
        // Guardar en contexto
        login(result.user, result.token);

        console.log("Bienvenido", result.user.firstName);

        // Navegar al Home
        navigate("/HomePage");

        // Ejecutar callback si existe
        onUserCreated?.();

        // Limpiar formulario
        setFormState({ email: "", password: "" });
      } else {
        alert(result.message || "Credenciales inválidas");
      }
    } catch (error) {
      console.error("Error al ingresar:", error);
      alert("Error interno al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col items-center justify-center gap-4 border-black border-2 p-4 rounded-lg">
          <Image src={loginimg} alt="Login" />

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formState.email}
            onChange={onInputChange}
            className="border p-2 rounded"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={formState.password}
            onChange={onInputChange}
            className="border p-2 rounded"
          />

          <ButtonURL label={loading ? "Ingresando..." : "Ingresar"} type="submit" />
        </div>
      </form>

      <Link to="/Register">
        <Text text="Register user" />
      </Link>
    </div>
  );
};

export default UserLogin;
