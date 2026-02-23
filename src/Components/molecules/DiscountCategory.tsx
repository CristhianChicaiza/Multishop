import React from "react";

interface DiscountCategorySelectProps {
  value: string;
  onChange: (category: string) => void;
}

const DiscountCategory: React.FC<DiscountCategorySelectProps> = ({
  value,
  onChange,
}) => {
  return (
    <div className="mb-6 max-w-md">
      <label className="block mb-2 font-semibold text-gray-700">
        Categoría en descuento
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
      >
        <option value="">-- Seleccione una categoría --</option>
        <option value="Caballeros">Caballeros</option>
        <option value="Damas">Damas</option>
        <option value="Niños">Niños</option>
        <option value="Accesorios">Accesorios</option>
      </select>

      {value && (
        <p className="mt-2 text-green-600 font-semibold">
          ✅ Categoría en descuento: {value}
        </p>
      )}
    </div>
  );
};

export default DiscountCategory;
