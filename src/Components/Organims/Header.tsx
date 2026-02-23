import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <div className="flex justify-end items-center gap-4 p-4">
      {user ? (
        <>
          <img src={user.avatar || "/default-avatar.png"} alt="User" className="w-10 h-10 rounded-full" />
          <span>{user.name}</span>
          <button onClick={logout}>Cerrar sesión</button>
        </>
      ) : (
        <>
          <Link to="/Login">Sign In</Link>
          <Link to="/Register">Sign Up</Link>
        </>
      )}
    </div>
  );
};