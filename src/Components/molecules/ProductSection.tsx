// src/components/molecules/ProductSection.tsx

import React from 'react';
import Card from '../atoms/Card';
import type { CardProps } from '../atoms/Card';
import Subtitle from '../atoms/Subtitle'; // Asumiendo que Subtitle es un átomo que usas para los títulos de sección

interface ProductSectionProps {
  title: string;
  products: CardProps[];
}

const ProductSection: React.FC<ProductSectionProps> = ({ title, products }) => {
  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8">
      {/* Título de la Categoría */}
      <div className="mb-6">
        {/* Aquí uso el componente Subtitle que ya tienes */}
        <Subtitle text={title} className="text-3xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2 mb-4" />
      </div>

      {/* Lista de Productos (Grid Responsivo) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {products.map((product, index) => (
          // Usamos el átomo Card que creaste
          <Card key={index} {...product} />
        ))}
      </div>
    </section>
  );
};

export default ProductSection;