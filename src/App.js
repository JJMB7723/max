import Footer from "./Components/Footer/Footer";
import Headerx from "./Components/Header/Header";
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from "./Menu/Home/Home";
import Service from "./Menu/Service/Service";
import About from "./Menu/About/About";
import Contact from "./Menu/Contact/Contact";
import { Routes,Route } from "react-router-dom";




function App(){
  return( 
    <>
    <Headerx/>
    <Routes>
      <Route path="/Home" element={<Home/>}/>
      <Route path="/Service" element={<Service/>}/>
      <Route path="/About" element={<About/>}/>
      <Route path="/Contact" element={<Contact/>} />
    </Routes>
    <Footer/>
    </>
    
  
  )
};
export default App;
