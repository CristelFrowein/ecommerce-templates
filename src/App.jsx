import { Routes, Route } from "react-router-dom";
import MainLayout from "./core/layout/MainLayout.jsx";

import Home from "./core/pages/Home.jsx";
import Products from "./core/pages/Products.jsx";
import ProductDetail from "./core/pages/ProductDetail.jsx";
import Contact from "./core/pages/Contact.jsx";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}

export default App;
