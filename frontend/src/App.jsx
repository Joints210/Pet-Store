import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage.jsx';
import OnboardingFlow from './pages/OnboardingFlow.jsx';
import StoreView from './pages/StoreView.jsx';
import ProductPage from './pages/ProductPage.jsx';
import CartPage from './pages/CartPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import OrderConfirmation from './pages/OrderConfirmation.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/create" element={<OnboardingFlow />} />
      <Route path="/store/:slug" element={<StoreView />} />
      <Route path="/store/:slug/product/:productId" element={<ProductPage />} />
      <Route path="/store/:slug/cart" element={<CartPage />} />
      <Route path="/store/:slug/checkout" element={<CheckoutPage />} />
      <Route path="/store/:slug/order-confirmed/:orderId" element={<OrderConfirmation />} />
    </Routes>
  );
}