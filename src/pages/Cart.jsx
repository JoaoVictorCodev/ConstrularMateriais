import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const formatadorMoeda = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const itemCardStyle = {
  padding: "16px",
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "16px",
};

const qtyControlsStyle = {
  display: "inline-flex",
  alignItems: "center",
  border: "1px solid #cbd5e1",
  borderRadius: "6px",
  overflow: "hidden",
  background: "var(--cor-branco)",
};

const qtyButtonStyle = {
  width: "32px",
  height: "32px",
  border: "none",
  background: "#f8fafc",
  fontWeight: "bold",
  cursor: "pointer",
};

const summaryBoxStyle = {
  padding: "24px",
  marginTop: "24px",
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "16px",
  borderLeft: "4px solid var(--cor-primaria)",
};

export default function Cart() {
  const { items, updateQuantity, removeItem, clearCart, totalAmount } = useCart();
  const navigate = useNavigate();

  function handleRequestQuote() {
    navigate("/contato", {
      state: {
        cartItems: items,
        cartTotal: totalAmount,
      },
    });
  }

  if (items.length === 0) {
    return (
      <div className="container" style={{ padding: "32px 16px" }}>
        <div
          className="card-elevado"
          style={{ padding: "36px 24px", textAlign: "center" }}
        >
          <h1 style={{ marginBottom: "8px" }}>Sua lista está vazia</h1>
          <p style={{ color: "#475569", marginBottom: "20px" }}>
            Adicione materiais do catálogo para montar seu pedido ou orçamento.
          </p>
          <Link
            to="/catalogo"
            className="btn-primario"
            style={{
              display: "inline-block",
              padding: "11px 22px",
              borderRadius: "6px",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Ir para o catálogo
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: "32px 16px" }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        <h1>Lista de Materiais ({items.length})</h1>
        <button
          type="button"
          onClick={clearCart}
          style={{
            background: "transparent",
            border: "1px solid #cbd5e1",
            padding: "8px 14px",
            borderRadius: "6px",
            cursor: "pointer",
            color: "#475569",
            fontWeight: 600,
          }}
        >
          Limpar lista
        </button>
      </div>

      <div style={{ display: "grid", gap: "12px" }}>
        {items.map((item) => (
          <article
            key={item.id}
            className="card-elevado"
            style={itemCardStyle}
          >
            <div style={{ flex: "1 1 220px" }}>
              <h2 style={{ fontSize: "1.05rem", marginBottom: "4px" }}>
                {item.name}
              </h2>
              <p style={{ fontSize: "0.88rem", color: "#64748b" }}>
                {formatadorMoeda.format(item.price)} / {item.unit}
              </p>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div style={qtyControlsStyle}>
                <button
                  type="button"
                  aria-label="Diminuir quantidade"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  style={qtyButtonStyle}
                >
                  −
                </button>
                <span style={{ padding: "0 12px", fontWeight: "bold" }}>
                  {item.quantity}
                </span>
                <button
                  type="button"
                  aria-label="Aumentar quantidade"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  style={qtyButtonStyle}
                >
                  +
                </button>
              </div>

              <strong style={{ minWidth: "96px", textAlign: "right" }}>
                {formatadorMoeda.format(item.price * item.quantity)}
              </strong>

              <button
                type="button"
                onClick={() => removeItem(item.id)}
                style={{
                  background: "none",
                  border: "none",
                  color: "#dc2626",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Remover
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="card-elevado" style={summaryBoxStyle}>
        <div>
          <span style={{ fontSize: "0.9rem", color: "#475569" }}>
            Total estimado da lista
          </span>
          <p
            style={{
              fontSize: "1.45rem",
              fontWeight: "bold",
              color: "var(--cor-escura)",
            }}
          >
            {formatadorMoeda.format(totalAmount)}
          </p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <Link
            to="/catalogo"
            style={{
              padding: "11px 18px",
              borderRadius: "6px",
              border: "1px solid var(--cor-escura)",
              color: "var(--cor-escura)",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Continuar adicionando
          </Link>

          <button
            type="button"
            onClick={handleRequestQuote}
            className="btn-primario"
            style={{
              padding: "11px 22px",
              border: "none",
              borderRadius: "6px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Fechar orçamento no contato
          </button>
        </div>
      </div>
    </div>
  );
}