import React from 'react';

// Se asume que la interfaz CardProps está en el mismo archivo o importada
export interface CardProps {
  imageUrl: string;
  imageAlt: string;
  price: number;
  discountPercentage?: number;
  productName?: string;
  showBuyButton?: boolean;
  onBuyClick?: () => void;
}

const Card: React.FC<CardProps> = ({
  imageUrl,
  imageAlt,
  price,
  discountPercentage,
  productName = 'Producto', // Valor por defecto para el nombre
  showBuyButton = true, // Se muestra por defecto si no se especifica
  onBuyClick,
}) => {
  // 💡 Lógica para calcular y formatear el precio
  const hasDiscount = discountPercentage && discountPercentage > 0;
  const discountedPrice = hasDiscount
    ? price * (1 - discountPercentage / 100)
    : price;

  const formatPrice = (p: number) => {
    return `$${p.toFixed(2)}`; // Formato de precio simple
  };

  return (
    // Contenedor principal de la tarjeta con sombra, bordes redondeados y un ancho fijo
    <div className="max-w-xs bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden transition-transform duration-300 hover:scale-[1.02]">

      {/* 🖼️ Contenedor de la Imagen */}
      <div className="relative h-48">
        <img
          className="w-full h-full object-cover"
          src={imageUrl}
          alt={imageAlt}
        />
        {/* 🏷️ Etiqueta de Descuento (Flotante) */}
        {hasDiscount && (
          <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md z-10">
            {discountPercentage}% OFF
          </div>
        )}
      </div>

      {/* 📋 Cuerpo de la Tarjeta (Información) */}
      <div className="p-4">
        {/* Nombre del Producto */}
        <h3 className="text-lg font-semibold text-gray-800 mb-2 truncate" title={productName}>
          {productName}
        </h3>

        {/* 💰 Sección de Precios */}
        <div className="flex items-baseline mb-4">
          <p className="text-2xl font-bold text-gray-900 mr-2">
            {formatPrice(discountedPrice)}
          </p>
          {hasDiscount && (
            <p className="text-sm text-gray-500 line-through">
              {formatPrice(price)}
            </p>
          )}
        </div>

        {/* 🛒 Botón de Comprar (Opcional) */}
        {showBuyButton && (
          <button
            onClick={onBuyClick}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition duration-150 ease-in-out disabled:opacity-50"
            // Deshabilitar si no hay función onBuyClick para evitar errores (opcional)
            disabled={!onBuyClick}
          >
            Comprar
          </button>
        )}
      </div>
    </div>
  );
};

export default Card;