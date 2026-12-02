import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

const LINKS_HEADER = [
  { to: "/", label: "Início" },
  { to: "/catalogo", label: "Catálogo" },
  { to: "/sobre", label: "Sobre" },
  { to: "/contato", label: "Contato" },
];

const headerStyle = {
  position: "sticky",
  top: 0,
  zIndex: 100,
  background: "var(--cor-escura)",
  color: "var(--cor-branco)",
  padding: "16px 0",
  borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
};

const containerStyle = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "12px",
};

const navStyle = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "20px",
};

const brandStyle = {
  color: "var(--cor-branco)",
  textDecoration: "none",
  fontSize: "1.15rem",
  letterSpacing: "0.02em",
};

const cartBadgeStyle = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: "20px",
  height: "20px",
  padding: "0 6px",
  marginLeft: "6px",
  borderRadius: "999px",
  background: "var(--cor-primaria)",
  color: "var(--cor-branco)",
  fontSize: "0.75rem",
  fontWeight: "bold",
};

const getNavLinkStyle = ({ isActive }) => ({
  display: "inline-flex",
  alignItems: "center",
  color: isActive ? "var(--cor-destaque, #f59e0b)" : "var(--cor-branco)",
  textDecoration: "none",
  fontWeight: isActive ? 700 : 500,
  borderBottom: isActive
    ? "2px solid var(--cor-destaque, #f59e0b)"
    : "2px solid transparent",
  paddingBottom: "4px",
});

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header style={headerStyle}>
      <div className="container" style={containerStyle}>
        <Link to="/" style={brandStyle}>
          <strong>Constrular Materiais</strong>
        </Link>

        <nav aria-label="Navegação principal" style={navStyle}>
          {LINKS_HEADER.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              style={getNavLinkStyle}
            >
              {label}
            </NavLink>
          ))}

          <NavLink to="/carrinho" style={getNavLinkStyle}>
            <span>Carrinho</span>
            <span style={cartBadgeStyle}>{totalItems}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}