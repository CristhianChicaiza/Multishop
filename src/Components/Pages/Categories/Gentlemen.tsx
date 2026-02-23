import FeatureGentlemen from '../../molecules/filters/FeatureGentlemen';
import Navmenu  from '../../molecules/Menu'
import PrincipalMenu from '../../molecules/PrincipalMenu'
import Footer from '../../Organims/Footer'
import Marca from "../../molecules/Marcas"
function Gentlemen() {
  return (
    <>
      <div>
        <PrincipalMenu/>
       <Navmenu/>
        <FeatureGentlemen/>
            <Marca/>
            
      </div>

<br></br>


<br></br>

      <Footer />
   
    </>
  )
}
export default Gentlemen;
