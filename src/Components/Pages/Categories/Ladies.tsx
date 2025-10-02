import Navmenu  from '../../molecules/Menu'
import PrincipalMenu from '../../molecules/PrincipalMenu'
import ProductCategory from '../../molecules/ProductCategory/ProductCategory'
import Footer from '../../Organims/Footer'

function Ladies() {
  return (
    <>
      <div>
        <PrincipalMenu/>
       <Navmenu/>
            
      </div>

<br></br>
<ProductCategory textA={'d'} textB={'dd'} alt={'ddd'} src={'ff'} textC={''}/>

<br></br>

      <Footer />
   
    </>
  )
}
export default Ladies;
