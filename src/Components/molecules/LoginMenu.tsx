import React from 'react';

const LoginMenu: React.FC = () => {
  const navLinks = [
    { label: "Clothes", href: "/shop" }
  ];

  return (
    <nav className="bg-yellow-400 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          <div className="flex-shrink-0 text-gray font-bold text-xl">
            INVENTORY CLOTHING
          </div>

          <div className="hidden md:flex md:items-center md:space-x-4">
            <ul className="flex gap-6 relative">
              {navLinks.map((link) => (
                <li key={link.label} className="relative group"> 
                  <a 
                    href={link.href} 
                    className="text-1xl text-gray hover:text-gray-100 font-medium"
                    aria-label={link.label}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default LoginMenu;
