import Navmenu from "../molecules/Menu.js";
import PrincipalMenu from "../molecules/PrincipalMenu.js";
import Footer from "../Organims/Footer.js";
import LoginMenu from "../molecules/LoginMenu.js";
function Shop() {
  return (
    <>
      <div>
        <PrincipalMenu />
        <Navmenu />
        <LoginMenu />
      </div>
      <br></br>
      <div>
      <Footer />
      </div>
    </>
  );
}
export default Shop;
