import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";
import "./styles/global.css";

const ROTAS = [
  { path: "/", element: <Home /> },
  { path: "/catalogo", element: <Catalog /> },
  { path: "/produto/:id", element: <ProductDetail /> },
  { path: "/carrinho", element: <Cart /> },
  { path: "/sobre", element: <About /> },
  { path: "/contato", element: <Contact /> },
];

const layoutStyle = {
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
};

const mainStyle = {
  flex: 1,
};

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <CartProvider>
        <ScrollToTop />
        <div style={layoutStyle}>
          <Header />

          <main style={mainStyle}>
            <Routes>
              {ROTAS.map(({ path, element }) => (
                <Route key={path} path={path} element={element} />
              ))}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </CartProvider>
    </BrowserRouter>
  );
}