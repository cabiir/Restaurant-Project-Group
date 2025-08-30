import { Route, Routes } from "react-router-dom"
import About from "./Pages/About"
import CartView from "./Pages/CardView"
import Contact from "./Pages/Contact"
import Home from "./Pages/Home"
import Menu from "./Pages/Menu"
import Service from "./Pages/Service"
function App(){
  return <>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/service" element={<Service/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/menu" element={<Menu/>}/>
      <Route path="/cartView" element={<CartView/>}/>
    </Routes>
  </>
}
export default App