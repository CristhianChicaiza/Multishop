import React from 'react';

interface ButtonCProps {
    label: string;
    className?: string;
    onClick?: () => void;
    variant?: 'primary' | 'secondary';
    disabled?: boolean;
}

const ButtonC : React.FC<ButtonCProps> = ({ label, className, onClick, variant, disabled}) =>{

    const baseStyles =
    'px-4 py-2 rounded font-semibold transition duration-200 ease-in-out';

  const variants = {
    primary: 'bg-gray-300 text-white hover:bg-yellow-400',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className} ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      }`}
    >
      {label}
    </button>
  );

}

export default ButtonC;




