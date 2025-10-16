import { useState } from "react";
import ButtonURL from "../atoms/ButtonURL";

import { Link, useNavigate} from "react-router-dom";
import Image from "../atoms/Img";
import login from "../../image/login.png";
import Text from "../atoms/Text";
import { loginUser } from "../../api/userApi.js";

interface Props {
  onUserCreated?: () => void; // Callback para actualizar la tabla
}
interface UserForm {
  email: string;
  password: string;
}
const UserLogin: React.FC<Props> = ({ onUserCreated }) => {
  const [formState, setFormState] = useState<UserForm>({
    email: "",
    password: ""
  }); 
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();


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
      
      console.log("Bienvenido", result.user.name);

      navigate("/HomePage"); 

      onUserCreated?.();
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
    <div>
    <form onSubmit={handleSubmit} >
    <div className="flex flex-col items-center justify-center gap-4 border-black-100 border-2 p-4 rounded-lg">
<Image src={login} alt="Login" />
<input name="email" type="email" placeholder="Email" onChange={onInputChange} />
<input name="password" type="password" placeholder="Password" onChange={onInputChange} />
      <ButtonURL  label="Ingresar" type="submit"/>
    </div>
    </form>
          <Link to="/Register">
        <Text text="Register user" />
      </Link>
      </div>
  );
}

export default UserLogin;
