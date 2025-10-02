import React from "react";
import Logo from "../atoms/Logo";
import Input from "../atoms/Input";
import search from "../../image/boxicons/search.svg";

import { Link } from "react-router-dom";

function Search() { }

const PrincipalMenu: React.FC = () => {
  return (
    <nav className="w-full px-6 py-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex justify-center md:justify-start items-center">
          <Logo textA="MULTI" textB="SHOP" />
        </div>

        <div className="flex justify-center md:justify-center items-center gap-2">
          <Input placeholder="Buscar" inputType="Text" id="InText" />
          <button onClick={Search}>
            <img
              src={search}
              alt="Buscar"
              className="w-10 h-10 hover:scale-105 transition-transform"
            />
          </button>
        </div>

        <div className="flex justify-center md:justify-end items-center gap-2">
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
        </div>
      </div>
    </nav>
  );
};

export default PrincipalMenu;
