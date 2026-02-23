import Navmenu  from '../../molecules/Menu'
import PrincipalMenu from '../../molecules/PrincipalMenu'
import Footer from '../../Organims/Footer'
import FeatureWoman from '../../molecules/filters/FeatureWoman'
import Marca from "../../molecules/Marcas"
function WomanPage() {
  return (
    <>
      <div>
        <PrincipalMenu/>
       <Navmenu/>
       <FeatureWoman/>
            <Marca/>
      </div>

<br></br>

<br></br>

      <Footer />
   
    </>
  )
}
export default WomanPage;
