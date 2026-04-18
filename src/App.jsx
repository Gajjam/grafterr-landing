import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/sections/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import Solutions from './pages/Solutions';

const App = () => {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/contact" element={<Solutions />} /> {/* Fallback for contact link */}
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
