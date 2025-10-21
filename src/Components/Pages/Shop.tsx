import Navmenu from "../molecules/Menu";
import PrincipalMenu from "../molecules/PrincipalMenu";
import Footer from "../Organims/Footer";

import CreatePrendaForm from "../../componentsP/CreatePrendaForm.js";
import PrendaList from "../../componentsP/PrendaList.js";

function Shop() {
  function fetchPrendas(): void {
    throw new Error("Function not implemented.");
  }

  return (
    <>
      <div>
        <PrincipalMenu />
        <Navmenu />
      </div>
      <div>
        <h1>Ingreso y actualizaciòn de prendas de vestir</h1>
        <CreatePrendaForm onPrendaCreated={fetchPrendas} />
        <PrendaList />
      </div>
      <br></br>
      <div>
      <Footer />
      </div>
    </>
  );
}
export default Shop;
