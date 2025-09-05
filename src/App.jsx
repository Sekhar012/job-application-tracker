import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Addjob from './pages/AddJob';
import Applications from './pages/Applications';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom';

const App = () => {
  return (
 <>
   <Navbar/>
     <Routes>
       
          <Route path="/AddJob" element={<Addjob />} />
          <Route path="/Applications" element={<Applications />} />
          <Route path="/Dashboard" element={<Dashboard />} />
          <Route path="/Home" element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="Signup" element={<Signup/>} />
         <Route path="/" element={<Footer />} />
     </Routes>
 </>
 
  );
};

export default App;
