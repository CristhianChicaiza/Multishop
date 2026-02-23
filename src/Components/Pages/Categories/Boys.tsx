import Navmenu  from '../../molecules/Menu'
import PrincipalMenu from '../../molecules/PrincipalMenu'
import Footer from '../../Organims/Footer'
import FeatureBoys from '../../molecules/filters/FeatureBoys'
import Marca from "../../molecules/Marcas"
function Boys() {
  return (
    <>
      <div>
        <PrincipalMenu/>
       <Navmenu/>
       <FeatureBoys/>
            <Marca/>
      </div>

<br></br>


<br></br>

      <Footer />
   
    </>
  )
}
export default Boys;
