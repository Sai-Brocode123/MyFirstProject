import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./navbar";
import Home from './home.js';
// import Men from "./men.js";  
import Login from "./login.js";
import Tshirts from "./tshirts.js";
import Shirts from "./shirts.js";
import Jeans from "./jeans.js";
import Category from "./category.js";
import Subcategory from "./subcategory.js";
import Seller from "./seller.js";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home/>}/>

        {/* Main MEN page */}
        {/* <Route path="/men" element={<Men/>} /> */}

        {/* Sub-routes under MEN */}
        <Route path="men/t-shirts" element={<Tshirts/>} />
        <Route path="/men/shirts" element={<Shirts/>} />
        <Route path="/men/jeans" element={<Jeans/>} />

        {/* Login */}
        <Route path="/login"  element={<Login/>}/>
       {/* master */}
        <Route path="master/category"  element={<Category/>}/>
        <Route path="master/sub-category"  element={<Subcategory/>}/>
        {/* seller */}
        <Route path="/seller"  element={<Seller/>}/>
      </Routes>
    </Router>
  );
}
