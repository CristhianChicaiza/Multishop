import React, { useState } from 'react';
import Items from "../atoms/Items";

const HamburgerIcon: React.FC = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
  </svg>
);

const CloseIcon: React.FC = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
  </svg>
);

const NavMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/homepage" },
    { label: "Gentlemen", href: "/gentlemen" },
    { label: "Woman", href: "/woman" },
    { label: "Boys", href: "/boys" },
    { label: "Girls", href: "/girls" },
    { label: "Discount", href: "/discount" },
    {
      label: "Clothes",
      href: "#",
      subItems: [
        { label: "Tshirt", href: "/registro" },
        { label: "Jeans", href: "/Jeans" },
        { label: "Sweater", href: "/Sweater" },
        { label: "Accesories", href: "/Accesories" }
      ]
    },
    { label: "Contact", href: "/contact" }
  ];

  const handleLinkClick = () => setIsOpen(false);

  return (
    <nav className="bg-gray-700 shadow-md relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 text-white font-bold text-xl">
            MULTISHOP
          </div>

          <div className="hidden md:flex md:items-center md:space-x-4">
            <ul className="flex gap-6 relative">
              {navLinks.map((link) => (
                <li key={link.label} className="relative group">
                  <Items label={link.label} href={link.href} />

                  {link.subItems && (
                    <div className="absolute top-full left-0 mt-1 w-max hidden group-hover:block bg-yellow-400 shadow-lg rounded-md z-20">
                      {link.subItems.map((sub) => (
                        <div key={sub.href} className="px-4 py-2 hover:bg-gray-100 text-black font-bold whitespace-nowrap">
                          <Items label={sub.label} href={sub.href} />
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-white hover:text-gray-200 hover:bg-gray-700 focus:outline-none"
            >
              {isOpen ? <CloseIcon /> : <HamburgerIcon />}
            </button>
          </div>
        </div>
      </div>

      {/* MENÚ MÓVIL */}
      <div
        className={`${isOpen ? "block" : "hidden"} md:hidden w-full bg-gray-600`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <React.Fragment key={link.label}>
              <Items
                label={link.label}
                href={link.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-gray-700"
                onClick={handleLinkClick}
              />

              {link.subItems && (
                <div className="ml-4 space-y-1">
                  {link.subItems.map((sub) => (
                    <Items
                      key={sub.href}
                      label={sub.label}
                      href={sub.href}
                      className="block px-3 py-2 rounded-md text-sm font-medium text-gray-200 hover:bg-gray-700"
                      onClick={handleLinkClick}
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
