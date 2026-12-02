import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const formatadorMoeda = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const imageStyle = {
  width: "100%",
  height: "150px",
  objectFit: "cover",
  borderRadius: "6px",
  marginBottom: "10px",
  display: "block",
};

const placeholderStyle = {
  ...imageStyle,
  background: "#f1f5f9",
  color: "#64748b",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "0.85rem",
  fontWeight: 500,
};

const cardStyle = {
  background: "var(--cor-branco)",
  padding: "16px",
  borderRadius: "8px",
  border: "1px solid rgba(0, 0, 0, 0.08)",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  gap: "14px",
  boxShadow: "0 2px 6px rgba(0, 0, 0, 0.05)",
};

const categoryStyle = {
  color: "var(--cor-primaria)",
  fontWeight: "bold",
  textTransform: "uppercase",
  letterSpacing: "0.04em",
  fontSize: "0.75rem",
};

const titleStyle = {
  margin: "6px 0 4px",
  fontSize: "1.05rem",
  lineHeight: 1.3,
};

const unitStyle = {
  fontSize: "0.85rem",
  color: "#64748b",
  margin: 0,
};

const priceStyle = {
  fontSize: "1.2rem",
  fontWeight: "bold",
  color: "var(--cor-escura)",
  margin: "0 0 12px",
};

const actionsStyle = {
  display: "grid",
  gap: "8px",
};

const addButtonStyle = {
  width: "100%",
  padding: "9px 14px",
  border: "none",
  borderRadius: "6px",
  fontSize: "0.9rem",
  fontWeight: "bold",
  cursor: "pointer",
};

const detailLinkStyle = {
  display: "block",
  textAlign: "center",
  background: "var(--cor-escura)",
  color: "var(--cor-branco)",
  padding: "8px 14px",
  borderRadius: "6px",
  textDecoration: "none",
  fontSize: "0.88rem",
  fontWeight: 600,
};

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const precoFormatado = formatadorMoeda.format(Number(product.price) || 0);

  function handleAddToCart() {
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <article className="card-elevado" style={cardStyle}>
      <div>
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            style={imageStyle}
          />
        ) : (
          <div style={placeholderStyle} aria-hidden="true">
            Sem imagem
          </div>
        )}

        <span style={categoryStyle}>{product.category}</span>
        <h3 style={titleStyle}>{product.name}</h3>
        {product.unit && <p style={unitStyle}>Unidade: {product.unit}</p>}
      </div>

      <div>
        <p style={priceStyle}>{precoFormatado}</p>

        <div style={actionsStyle}>
          <button
            type="button"
            onClick={handleAddToCart}
            className="btn-primario"
            style={addButtonStyle}
          >
            {added ? "Adicionado!" : "Adicionar ao carrinho"}
          </button>

          <Link to={`/produto/${product.id}`} style={detailLinkStyle}>
            Ver detalhes
          </Link>
        </div>
      </div>
    </article>
  );
}