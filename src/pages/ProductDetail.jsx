import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { products } from "../data/products";

const formatadorMoeda = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const backLinkStyle = {
  display: "inline-block",
  marginBottom: "18px",
  color: "var(--cor-primaria)",
  fontWeight: "bold",
  textDecoration: "none",
  fontSize: "0.92rem",
};

const detailGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "24px",
  padding: "24px",
  alignItems: "start",
};

const imageBoxStyle = {
  width: "100%",
  minHeight: "260px",
  maxHeight: "340px",
  borderRadius: "8px",
  overflow: "hidden",
  background: "#f1f5f9",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const imageStyle = {
  width: "100%",
  height: "300px",
  objectFit: "cover",
};

const placeholderStyle = {
  color: "#64748b",
  fontWeight: 600,
  fontSize: "0.95rem",
  padding: "24px",
  textAlign: "center",
};

const categoryStyle = {
  display: "inline-block",
  color: "var(--cor-primaria)",
  fontWeight: "bold",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  fontSize: "0.78rem",
  marginBottom: "6px",
};

const unitBadgeStyle = {
  display: "inline-block",
  background: "#f1f5f9",
  color: "#334155",
  padding: "4px 10px",
  borderRadius: "6px",
  fontSize: "0.85rem",
  fontWeight: 600,
  marginBottom: "14px",
};

const descriptionStyle = {
  color: "#475569",
  lineHeight: 1.6,
  marginBottom: "18px",
};

const unitPriceStyle = {
  fontSize: "1.35rem",
  fontWeight: "bold",
  color: "var(--cor-escura)",
  marginBottom: "18px",
};

const quantityRowStyle = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "12px",
  marginBottom: "18px",
};

const quantityControlsStyle = {
  display: "inline-flex",
  alignItems: "center",
  border: "1px solid #cbd5e1",
  borderRadius: "6px",
  overflow: "hidden",
  background: "var(--cor-branco)",
};

const qtyButtonStyle = {
  width: "36px",
  height: "36px",
  border: "none",
  background: "#f8fafc",
  color: "var(--cor-escura)",
  fontWeight: "bold",
  fontSize: "1.05rem",
  cursor: "pointer",
};

const qtyInputStyle = {
  width: "56px",
  height: "36px",
  border: "none",
  borderLeft: "1px solid #cbd5e1",
  borderRight: "1px solid #cbd5e1",
  textAlign: "center",
  fontWeight: "bold",
  color: "var(--cor-escura)",
};

const subtotalBoxStyle = {
  background: "#f8fafc",
  border: "1px solid rgba(15, 23, 42, 0.08)",
  borderRadius: "8px",
  padding: "14px 16px",
  marginBottom: "18px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const quoteButtonStyle = {
  width: "100%",
  padding: "12px 20px",
  border: "none",
  borderRadius: "6px",
  fontWeight: "bold",
  fontSize: "0.98rem",
  cursor: "pointer",
};

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);

  const product = products.find((item) => String(item.id) === String(id));

  if (!product) {
    return (
      <div className="container" style={{ padding: "32px 16px" }}>
        <div
          className="card-elevado"
          style={{ padding: "28px", textAlign: "center" }}
        >
          <h1 style={{ marginBottom: "8px" }}>Material não encontrado</h1>
          <p style={{ color: "#475569", marginBottom: "18px" }}>
            O produto solicitado não existe ou foi removido do catálogo.
          </p>
          <Link
            to="/catalogo"
            className="btn-primario"
            style={{
              display: "inline-block",
              padding: "10px 18px",
              borderRadius: "6px",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Voltar ao catálogo
          </Link>
        </div>
      </div>
    );
  }

  const unitPrice = Number(product.price) || 0;
  const safeQuantity = Math.max(1, Number(quantity) || 1);
  const subtotal = unitPrice * safeQuantity;

  function handleDecrease() {
    setQuantity((prev) => Math.max(1, (Number(prev) || 1) - 1));
  }

  function handleIncrease() {
    setQuantity((prev) => (Number(prev) || 1) + 1);
  }

  function handleQuantityChange(event) {
    const rawValue = event.target.value;
    if (rawValue === "") {
      setQuantity("");
      return;
    }
    const parsed = parseInt(rawValue, 10);
    if (!Number.isNaN(parsed)) {
      setQuantity(Math.max(1, parsed));
    }
  }

  function handleQuantityBlur() {
    if (!quantity || Number(quantity) < 1) {
      setQuantity(1);
    }
  }

  function handleSendToContact() {
    navigate("/contato", {
      state: {
        selectedProduct: {
          id: product.id,
          name: product.name,
          unit: product.unit,
          price: unitPrice,
          quantity: safeQuantity,
          subtotal,
        },
      },
    });
  }

  return (
    <div className="container" style={{ padding: "28px 16px" }}>
      <Link to="/catalogo" style={backLinkStyle}>
        ← Voltar para o catálogo
      </Link>

      <article className="card-elevado" style={detailGridStyle}>
        <div style={imageBoxStyle}>
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              style={imageStyle}
            />
          ) : (
            <span style={placeholderStyle}>Imagem indisponível no momento</span>
          )}
        </div>

        <div>
          <span style={categoryStyle}>{product.category}</span>
          <h1 style={{ fontSize: "1.6rem", marginBottom: "10px" }}>
            {product.name}
          </h1>

          {product.unit && (
            <div style={unitBadgeStyle}>Unidade de venda: {product.unit}</div>
          )}

          <p style={descriptionStyle}>{product.description}</p>

          <p style={unitPriceStyle}>
            {formatadorMoeda.format(unitPrice)}{" "}
            <span
              style={{
                fontSize: "0.85rem",
                fontWeight: "normal",
                color: "#64748b",
              }}
            >
              / {product.unit || "unidade"}
            </span>
          </p>

          <div style={quantityRowStyle}>
            <label
              htmlFor="product-quantity"
              style={{ fontWeight: "bold", fontSize: "0.92rem" }}
            >
              Quantidade:
            </label>

            <div style={quantityControlsStyle}>
              <button
                type="button"
                aria-label="Diminuir quantidade"
                onClick={handleDecrease}
                style={qtyButtonStyle}
              >
                −
              </button>
              <input
                id="product-quantity"
                type="number"
                min="1"
                step="1"
                value={quantity}
                onChange={handleQuantityChange}
                onBlur={handleQuantityBlur}
                style={qtyInputStyle}
              />
              <button
                type="button"
                aria-label="Aumentar quantidade"
                onClick={handleIncrease}
                style={qtyButtonStyle}
              >
                +
              </button>
            </div>
          </div>

          <div style={subtotalBoxStyle}>
            <span style={{ fontWeight: 600, color: "#334155" }}>
              Subtotal estimado ({safeQuantity}{" "}
              {safeQuantity === 1 ? "unidade" : "unidades"})
            </span>
            <strong
              style={{ fontSize: "1.25rem", color: "var(--cor-primaria)" }}
            >
              {formatadorMoeda.format(subtotal)}
            </strong>
          </div>

          <button
            type="button"
            onClick={handleSendToContact}
            className="btn-primario"
            style={quoteButtonStyle}
          >
            Solicitar orçamento deste material
          </button>
        </div>
      </article>
    </div>
  );
}