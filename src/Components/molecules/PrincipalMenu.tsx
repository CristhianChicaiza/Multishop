import React, { useState, useEffect } from "react";
import Logo from "../atoms/Logo";
import Input from "../atoms/Input";
import search from "../../image/boxicons/search.svg";
import userIcon from "../../image/login.png"; 
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import CartWindow from "../../Components/molecules/BuyClothes";
import carrito from "../../image/boxicons/carrito.svg";
function Search() {}

const PrincipalMenu: React.FC = () => {
  const [loggedUser, setLoggedUser] = useState<any>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
   const { cart } = useCart();
     const [openCart, setOpenCart] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      setLoggedUser(JSON.parse(user));
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setLoggedUser(null);
    navigate("/enterlogin");
  };

  return (
    <nav className="w-full px-6 py-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        
        <div className="flex justify-center md:justify-start items-center">
          <Logo textA="MULTI" textB="SHOP" />
        </div>

        <div className="flex justify-center md:justify-center items-center gap-2">
          <Input placeholder="Buscar" inputType="Text" id="InText" onChange={(e) => setSearchTerm(e.target.value)}/>
<button onClick={() => navigate(`/shop?search=${searchTerm}`)}>
  <img src={search} alt="Buscar" className="w-10 h-10 hover:scale-105 transition-transform" />
</button>

        </div>

        <div className="flex justify-center md:justify-end items-center gap-4 relative">
          {!loggedUser ? (
            <>
              <Link
                to="/enterlogin"
                className="text-yellow-400 text-xl font-medium px-4 py-2 rounded border-2 border-transparent hover:border-yellow-400 hover:bg-gray-200 transition"
              >
                Sign in
              </Link>

              <Link
                to="/Register"
                className="text-yellow-400 text-xl font-medium px-4 py-2 rounded border-2 border-transparent hover:border-yellow-400 hover:bg-gray-200 transition"
              >
                Sign up
              </Link>
                       <div
  className="flex items-center text-white text-2xl cursor-pointer mr-4"
  onClick={() => setOpenCart(!openCart)}
>
  <span className="relative text-yellow-400">
    <img src={carrito} alt="carrito" className="w-7 h-7" />

    {cart.length > 0 && (
      <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
        {cart.length}
      </span>
    )}
  </span>
</div>

            </>
          ) : (
            <div className="relative">
              <button onClick={() => setMenuOpen(!menuOpen)}>
                <img
                  src={userIcon}
                  alt="User"
                  className="w-12 h-12 cursor-pointer hover:scale-105 transition"
                />
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 bg-white shadow-lg border rounded-lg w-40 text-gray-700 font-medium">
                  <div className="px-4 py-2 border-b">
                    👋 {loggedUser.firstName || "Usuario"}
                  </div>

                  <button
                    onClick={() => navigate("/profile")}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Perfil
                  </button>

                  <button
                    onClick={logout}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
                  >
                    Cerrar sesión
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
            {openCart && (
        <div className="absolute right-4 top-20 z-50">
          <CartWindow />
        </div>
      )}
    </nav>
  );
};

export default PrincipalMenu;
