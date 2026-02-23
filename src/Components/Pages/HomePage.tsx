import Navmenu  from '../molecules/Menu'
import PrincipalMenu from '../molecules/PrincipalMenu'
import Footer from '../Organims/Footer'
import PrincipalPage from '../Organims/PrincipalPage'
import Marca from "../molecules/Marcas";
import LoginMenu from '../molecules/LoginMenu';
import { useEffect, useState } from 'react';
function HomePage() {
  const [role, setRole] = useState<string | null>(null);
  useEffect(() => {
    const userRole = localStorage.getItem("role");
    setRole(userRole);
  }, []);
  return (
    <>
      <div className="bg-gray-100">
        <PrincipalMenu/>
       <Navmenu/>
        {role === "admin" && <LoginMenu />}
       <PrincipalPage/>   
      </div>
              <div>
            <Marca></Marca>
        </div>
      <Footer />  
    </>
  )
}
export default HomePage;
