import Subtitle from "../atoms/Subtitle";
import AutomaticCarrousel from "../molecules/PrincipalWindow/Carousel";
import Characteristic from "../molecules/PrincipalWindow/Characteristic";
import Categories1 from "../../image/Categories/Categories1.jpg";
import Categories2 from "../../image/Categories/Categories2.jpg";
import Discount from "../../image/Categories/discount.png";
import Categories4 from "../../image/Categories/Categories4.jpg";

import Tshirt from '../../image/camiseta.png'
import Jeans from '../../image/jeans.png'
import Sweater from '../../image/sweater.png'
import BaseballCup from '../../image/baseballCup.png'


import ProductCategories from "../molecules/PrincipalWindow/Product";
import phone from "../../image/boxicons/phone.svg";
import repeat from "../../image/boxicons/repeat.svg";
import check from "../../image/boxicons/check.svg";
import truck from "../../image/boxicons/truck.svg";
import FeaturedProduct from "../molecules/PrincipalWindow/Featuredproducts";
import { Link } from "react-router-dom";
import ButtonC from "../atoms/ButtonC";

function PrincipalPage() {
 return (
  <div>
    <AutomaticCarrousel />

    <div className="px-4 sm:px-6 lg:px-12">
      {/* Características */}
      <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
        <Characteristic text="Quality Product" alt="" src={check} />
        <Characteristic text="Free Shipping" alt="icon Free Shipping" src={truck} />
        <Characteristic text="14-Day Return" alt="14-Day Return" src={repeat} />
        <Characteristic text="24/7 Support" alt="24/7 Support" src={phone} />
      </div>

      {/* CATEGORÍAS grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 */}
      <Subtitle text="CATEGORIES" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
        <Link to="/woman">
          <ProductCategories textA="Woman" alt="Woman" src={Categories1} textB="Stock 40%" />
        </Link>
        <Link to="/gentlemen">
          <ProductCategories textA="Men" alt="Woman" src={Categories2} textB="Stock 40%" />
        </Link>
        <Link to="/boys">
          <ProductCategories textA="Kids" alt="Woman" src={Categories4} textB="Stock 40%" />
        </Link>
        <Link to="/discounts">
          <ProductCategories textA="Discount" alt="Woman" src={Discount} textB="Stock 40%" />
        </Link>
      </div>

      {/* PRODUCTS */}
      <div className="mt-8">
        <Subtitle text="PRODUCTS"  /> 
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
          <Link to="/tshirt">
            <ProductCategories textA="Tshirt" alt="Tshirt" src={Tshirt} textB="Stock 40%" />
          </Link>
          <Link to="/jeans">
            <ProductCategories textA="Jeans" alt="Jeans" src={Jeans} textB="Stock 40%" />
          </Link>
          <Link to="/sweater">
            <ProductCategories textA="Sweater" alt="Sweater" src={Sweater} textB="Stock 40%" />
          </Link>

          <Link to="/sweater">
            <ProductCategories textA="Accesories" alt="Sweater" src={BaseballCup} textB="Stock 40%" />
          </Link>

        </div>
      </div>
    </div>
    <ButtonC label='HOLA' variant='primary'/>
  </div>
);
}
export default PrincipalPage;
