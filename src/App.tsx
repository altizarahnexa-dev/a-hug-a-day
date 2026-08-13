import { Routes, Route } from "react-router-dom";
import { useLenis } from "@/hooks/useLenis";
import { lazy, Suspense } from "react";
import ScrollToTop from "@/components/system/ScrollToTop";
import Layout from "@/components/layout/Layout";
import Home from "@/pages/Home";
import ComingSoon from "@/pages/ComingSoon";
import Collection from "@/pages/Collection";
import Product from "@/pages/Product";
import NotFound from "@/pages/NotFound";
import Bag from "@/pages/Bag";
import Checkout from "@/pages/Checkout";
import OrderSuccess from "@/pages/OrderSuccess";
import OrderTracking from "@/pages/OrderTracking";
import Search from "@/pages/Search";
import Contact from "@/pages/Contact";
import About from "@/pages/About";
import Journal from "@/pages/Journal";
import JournalDetail from "@/pages/JournalDetail";
import FAQ from "@/pages/FAQ";
import Shipping from "@/pages/Shipping";
import Returns from "@/pages/Returns";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import KnowUs from "@/pages/KnowUs";
import GelWaxArtistry from "@/pages/GelWaxArtistry";
import Login from "@/pages/account/Login";
import Register from "@/pages/account/Register";
import ForgotPassword from "@/pages/account/ForgotPassword";
import AccountLayout from "@/components/account/AccountLayout";
import Dashboard from "@/pages/account/Dashboard";
import Orders from "@/pages/account/Orders";
import OrderDetails from "@/pages/account/OrderDetails";
import SavedRituals from "@/pages/account/SavedRituals";
import Settings from "@/pages/account/Settings";
import Addresses from "@/pages/account/Addresses";
import PaymentMethods from "@/pages/account/PaymentMethods";

// Admin Pages
const AdminLayout = lazy(() => import("./pages/admin/AdminLayout"));
const AdminLogin = lazy(() => import("./pages/admin/Login"));
const AdminDashboard = lazy(() => import("./pages/admin/Dashboard"));
const AdminProducts = lazy(() => import("./pages/admin/Products"));
const AdminInquiries = lazy(() => import("./pages/admin/Inquiries"));
const AdminProductEdit = lazy(() => import("./pages/admin/ProductEdit"));

export default function App() {
  useLenis();
  return (
    <>
    <ScrollToTop />
    <Suspense fallback={null}>
    <Routes>
      <Route path="/know_us" element={<KnowUs />} />
      <Route path="/gel-wax-artistry" element={<GelWaxArtistry />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
          <Route path="/h" element={<Home />} />
          
          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="products/new" element={<AdminProductEdit />} />
            <Route path="products/:id" element={<AdminProductEdit />} />
            <Route path="orders" element={<AdminInquiries />} />
            <Route path="media" element={<div>Media Library Coming Soon</div>} />
            <Route path="settings" element={<div>Settings Coming Soon</div>} />
          </Route>
        <Route path="/coming-soon" element={<ComingSoon />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/product/:slug?" element={<Product />} />
        <Route path="/search" element={<Search />} />

        <Route path="/bag" element={<Bag />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/order-tracking" element={<OrderTracking />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route path="/account" element={<AccountLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="orders" element={<Orders />} />
          <Route path="orders/:id" element={<OrderDetails />} />
          <Route path="saved" element={<SavedRituals />} />
          <Route path="addresses" element={<Addresses />} />
          <Route path="payment" element={<PaymentMethods />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/journal/:id" element={<JournalDetail />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/shipping" element={<Shipping />} />
        <Route path="/returns" element={<Returns />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
    </Suspense>
    </>
  );
}
