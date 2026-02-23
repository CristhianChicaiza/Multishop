import Navmenu  from '../../molecules/Menu'
import PrincipalMenu from '../../molecules/PrincipalMenu'
import Footer from '../../Organims/Footer'
import ProductCategories from '../../molecules/PrincipalWindow/Product'
import Marca from "../../molecules/Marcas"

function AccesoriesPage() {
  return (
    <>
      <div>
        <PrincipalMenu/>
       <Navmenu/>
            <Marca/>
      </div>

<br></br>
<ProductCategories textA={'desde back'} textB={'desde back'} alt='hola' src={""} textC={''}/>

<br></br>

      <Footer />
   
    </>
  )
}
export default AccesoriesPage;
