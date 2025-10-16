import Navmenu  from '../../molecules/Menu'
import PrincipalMenu from '../../molecules/PrincipalMenu'
//import ProductCategory from '../../molecules/ProductCategory/ProductCategory'
import Footer from '../../Organims/Footer'
import ProductCategories from '../../molecules/PrincipalWindow/Product'

//import BaseballCup from '../../image/baseballCup.png'

function WomanPage() {
  return (
    <>
      <div>
        <PrincipalMenu/>
       <Navmenu/>
            
      </div>

<br></br>
<ProductCategories textA={'desde back'} textB={'desde back'} alt='hola' src={""} textC={''}/>

<br></br>

      <Footer />
   
    </>
  )
}
export default WomanPage;
