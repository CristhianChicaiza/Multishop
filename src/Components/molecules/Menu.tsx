import React, { useState } from 'react';
import Items from "../atoms/Items";

// Componente del Icono de Hamburguesa (para mantener limpio NavMenu)
// Podrías reemplazar esto con un SVG de una librería como Heroicons, etc.
const HamburgerIcon: React.FC = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
  </svg>
);

// Componente del Icono de Cerrar (para mantener limpio NavMenu)
const CloseIcon: React.FC = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
  </svg>
);

const NavMenu: React.FC = () => {
  // 1. Usar useState para controlar si el menú móvil está abierto o cerrado.
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/homepage" },
    { label: "Shop", href: "/shop" },
    { label: "Shop Detail", href: "/shopdetail" },
    {
      label: "Pages",
      href: "#",
      subItems: [
        { label: "Registro", href: "#registro" },
        { label: "Perfil", href: "/profile" },
        { label: "FAQ", href: "/faq" }
      ]
    },
    { label: "Contact", href: "/contact" }
  ];
  
  // Función para cerrar el menú, útil al hacer clic en un enlace en móvil
  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className="bg-gray-700 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          <div className="flex-shrink-0 text-white font-bold text-xl">
            MULTISHOP
          </div>

          {/* 2. Menú para pantallas grandes (lg:flex) */}
          <div className="hidden md:flex md:items-center md:space-x-4">
            <ul className="flex gap-6 relative">
              {navLinks.map((link) => (
                // En pantallas grandes, usamos 'group' para el hover del submenú
                <li key={link.label} className="relative group"> 
                  <Items 
                    label={link.label} 
                    href={link.href} 
                    className="text-white hover:text-yellow-300 font-medium" // Clases para el Item principal
                  />

                  {link.subItems && (
                    <div className="absolute top-full left-0 mt-1 w-max hidden group-hover:block bg-yellow-400 shadow-lg rounded-md z-20">
                      {link.subItems.map((sub) => (
                        <div
                          key={sub.href}
                          className="px-4 py-2 hover:bg-gray-100 text-black font-bold whitespace-nowrap"
                        >
                          {/* Submenú item */}
                          <Items label={sub.label} href={sub.href} />
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Botón de Hamburguesa para pantallas pequeñas y medianas (md:hidden) */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-gray-200 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Abrir menú principal</span>
              {/* Icono condicional */}
              {isOpen ? <CloseIcon /> : <HamburgerIcon />}
            </button>
          </div>
        </div>
      </div>

      {/* 4. Menú móvil: Se muestra condicionalmente si 'isOpen' es true */}
      {/* Usamos clases condicionales para mostrar/ocultar y una transición opcional */}
      <div 
        className={`${
          isOpen ? 'block' : 'hidden'
        } md:hidden absolute w-full bg-gray-600 z-10 transition-all duration-300 ease-in-out`}
        id="mobile-menu"
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <React.Fragment key={link.label}>
              {/* Ítems principales para móvil */}
              <Items 
                label={link.label} 
                href={link.href} 
                className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-gray-700" 
                onClick={handleLinkClick} // Cerrar al hacer click
              />

              {/* Submenú para móvil (si existe) */}
              {link.subItems && (
                <div className="ml-4 space-y-1">
                  {link.subItems.map((sub) => (
                    <Items
                      key={sub.href}
                      label={sub.label}
                      href={sub.href}
                      className="block px-3 py-2 rounded-md text-sm font-medium text-gray-200 hover:bg-gray-700"
                      onClick={handleLinkClick} // Cerrar al hacer click
                    />
                  ))}
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default NavMenu;