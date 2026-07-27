import { Navigate, Route, Routes } from 'react-router-dom';

import RootLayout from './layouts/RootLayout';

import Home from './pages/Home';
import Shop from './pages/Shop';
import Lifestyle from './pages/Lifestyle';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<Home />} />

        <Route path="shop" element={<Shop />} />

        <Route path="lifestyle" element={<Lifestyle />} />

        <Route path="contact" element={<Contact />} />

        <Route path="cart" element={<Cart />} />

        <Route path="checkout" element={<Checkout />} />

        <Route path="home" element={<Navigate to="/" replace />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;