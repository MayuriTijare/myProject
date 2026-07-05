import Categories from "../components/Categories/Categories"
import Footer from "../components/Footer/Footer"
import HeroBanner from "../components/HeroBanner/HeroBanner"
import Navbar from "../components/Navbar/Navbar"
import Offers from "../components/Offers/Offers"

const FrontPage = () => {
  return (
    <div>
      <Navbar/>
      <HeroBanner/>
      <Offers/>
      <Categories/>
      <Footer/>
    </div>
  )
}

export default FrontPage
