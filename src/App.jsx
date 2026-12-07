import React from "react";
import {
  createBrowserRouter,
  ScrollRestoration,
  RouterProvider,
  Outlet,
} from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Navbar from "./common/Navbar";
import Footer from "./common/Footer";
import Home from "./pages/Home/Home";
import ContactPage from "./pages/contact/Contact";
import AboutUs from "./pages/about/AboutUs";
import BlogPage from "./pages/blog/Blog";
import BlogDetail from "./pages/blog/Blogdetails";
import Careers from "./pages/career/Career";
import ProductList from "./pages/product/Productmain";
import ProductDetail from "./pages/product/ProductDetail";
import Gallery from "./pages/gallery/Gallery";
import { QuoteProvider } from "./components/QuoteModal";
import FloatingSocialBar from "./components/FloatingSocialBar";

const Layout = () => {
  return (
    <MotionConfig reducedMotion="user">
      <QuoteProvider>
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
          <ScrollRestoration />
          <Navbar />
          <main className="flex-1">
            <Outlet />
          </main>
          <Footer />
          <FloatingSocialBar />
        </div>
      </QuoteProvider>
    </MotionConfig>
  );
};

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/contact", element: <ContactPage /> },
      { path: "/about", element: <AboutUs /> },
      { path: "/blog", element: <BlogPage /> },
      { path: "/blog/:id", element: <BlogDetail /> },
      { path: "/career", element: <Careers /> },
      { path: "/productmain", element: <ProductList /> },
      { path: "/products", element: <ProductList /> },
      { path: "/product/:id", element: <ProductDetail /> },
      { path: "/gallery", element: <Gallery /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
