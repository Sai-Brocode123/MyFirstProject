
import './App.css';
import Navbar from './Navbar';
import Home from './Home';
import Courses from './courses'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Login from'./login.js';
import Registration from './registration.js';
import Contact from './contact.js';
import Instructor from './instructor.js';

function App() {
  return (
    <div>
      <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path ="/" element={<Home/>}></Route>
      <Route path ="Courses" element={<Courses/>}></Route>
      <Route path ="Login" element={<Login/>}></Route>
      <Route path ="Registration" element={<Registration/>}></Route>
      <Route path ="Contact" element={<Contact/>}></Route>
      <Route path ="Instructor" element={<Instructor/>}></Route>
    </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;
