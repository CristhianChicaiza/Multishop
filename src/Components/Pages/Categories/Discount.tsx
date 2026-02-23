import Navmenu  from '../../molecules/Menu'
import PrincipalMenu from '../../molecules/PrincipalMenu'
import Footer from '../../Organims/Footer'
import Marca from "../../molecules/Marcas";
import FeatureDiscount from '../../molecules/filters/FeatureDiscount';
import { useEffect, useState } from "react";

function DiscountPage() {
  const [discountCategory, setDiscountCategory] = useState("Caballeros");

  useEffect(() => {
    const saved = localStorage.getItem("discountCategory");
    if (saved) setDiscountCategory(saved);
  }, []);

  return (
    <>
      <PrincipalMenu />
      <Navmenu />
      <FeatureDiscount discountCategory={discountCategory} />
      <Marca />
      <Footer />
    </>
  );
}

export default DiscountPage;
