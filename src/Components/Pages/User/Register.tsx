import ButtonURL from "../../atoms/ButtonURL";
import { Link } from "react-router-dom";
import UserRegister from "../../molecules/UserRegister";
import Footer from "../../Organims/Footer";
import PrincipalMenu from "../../molecules/PrincipalMenu";
import Navmenu from "../../molecules/Menu";
import Subtitle from "../../atoms/Subtitle";

function Register() {
  return (
    <>
          <div>
        <PrincipalMenu />
        <Navmenu />
      </div>
      <div>
      <Subtitle text="Register User" />
<div className="border-2 border-gray-300 rounded-lg p-4 max-w-md mx-auto mt-13">
<UserRegister/>
</div>
<div className="flex justify-center items-center mt-4">
      <Link to="/HomePage">
        <ButtonURL label="Home"/>
      </Link>
</div>
      </div>
      <br></br>
      <div>
      <Footer />
      </div>


    </>
  );
}
export default Register;
