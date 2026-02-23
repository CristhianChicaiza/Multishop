import Navmenu from "../molecules/Menu";
import PrincipalMenu from "../molecules/PrincipalMenu";
import Footer from "../Organims/Footer";
import CreatePrendaForm from "../../componentsP/CreatePrendaForm.js";
import PrendaList from "../../componentsP/PrendaList.js";
import CreateInventory from  "../../componentsP/CreateInventory.js";
import Subtitle from "../atoms/Subtitle.js";
import { useState } from "react"; 
import LoginMenu from "../molecules/LoginMenu.js";
import DiscountCategory from "../molecules/DiscountCategory.js";
import FeatureDiscount from "../molecules/filters/FeatureDiscount.js";

function Shop() {
  const [reloadKey, setReloadKey] = useState(0);
  const [discountCategory, setDiscountCategory] = useState("Caballeros");

  const handlePrendaCreated = () => {
    setReloadKey(prev => prev + 1);
  };

  // ✅ AQUÍ va la función
  const handleDiscountCategoryChange = (category: string) => {
    setDiscountCategory(category);
    localStorage.setItem("discountCategory", category);
  };

  return (
    <>
      <PrincipalMenu />
      <Navmenu />
      <LoginMenu />

      <Subtitle text="Ingreso y actualización de prendas de vestir" />
      <CreatePrendaForm onPrendaCreated={handlePrendaCreated} />

      <Subtitle text="Ingreso de prendas de inventario actual" />
      <CreateInventory />

      {/* ✅ SELECT DE DESCUENTO */}
      <Subtitle text="Categoría en descuento" />
      <DiscountCategory
        value={discountCategory}
        onChange={handleDiscountCategoryChange}
      />

      <Subtitle text="Lista de prendas de vestir" />
      <PrendaList key={reloadKey} />

      <Footer />
    </>
  );
}

export default Shop;
