import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
  abrirWhatsappOrcamento,
  formatarEnderecoCompleto,
  formatarResumoOrcamento,
} from "../utils/whatsapp";

const WHATSAPP_LOJA = "5511988887777";

const formatadorMoeda = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const CANAIS_ATENDIMENTO = [
  {
    titulo: "WhatsApp e Televendas",
    linhas: ["(11) 98888-7777"],
  },
  {
    titulo: "E-mail",
    linhas: ["orcamentos@constrular.com.br"],
  },
  {
    titulo: "Endereço da Loja",
    linhas: ["Av. das Obras, 1200 — Distrito Industrial"],
  },
  {
    titulo: "Horário de Funcionamento",
    linhas: ["Segunda a Sexta: 7h às 18h", "Sábado: 7h às 13h"],
  },
];

const INITIAL_FORM = {
  name: "",
  phone: "",
  zipCode: "",
  street: "",
  number: "",
  complement: "",
  neighborhood: "",
  city: "",
  message: "",
};

const cardStyle = {
  background: "var(--cor-branco)",
  padding: "24px",
  borderRadius: "8px",
  border: "1px solid rgba(15, 23, 42, 0.08)",
  boxShadow: "0 2px 6px rgba(15, 23, 42, 0.05)",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
  gap: "24px",
  alignItems: "start",
};

const twoColRowStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
  gap: "12px",
};

const inputStyle = {
  width: "100%",
  boxSizing: "border-box",
  padding: "10px 12px",
  borderRadius: "6px",
  border: "1px solid #cbd5e1",
  fontFamily: "inherit",
  fontSize: "0.95rem",
};

const labelStyle = {
  display: "block",
  fontWeight: "bold",
  marginBottom: "6px",
  fontSize: "0.9rem",
};

const submitButtonStyle = {
  background: "var(--cor-primaria)",
  color: "var(--cor-branco)",
  padding: "12px 18px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "0.95rem",
};

const whatsappButtonStyle = {
  background: "#16a34a",
  color: "var(--cor-branco)",
  padding: "11px 18px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "0.92rem",
};

const printButtonStyle = {
  background: "var(--cor-escura)",
  color: "var(--cor-branco)",
  padding: "11px 18px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "0.92rem",
};

const resetButtonStyle = {
  background: "transparent",
  color: "var(--cor-escura)",
  border: "1px solid var(--cor-escura)",
  padding: "10px 16px",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
};

function normalizarItensRecebidos(state) {
  if (state?.cartItems && state.cartItems.length > 0) {
    return {
      items: state.cartItems,
      total: Number(state.cartTotal) || 0,
    };
  }

  if (state?.selectedProduct) {
    const p = state.selectedProduct;
    const subtotal =
      Number(p.subtotal) || (Number(p.price) || 0) * (Number(p.quantity) || 1);
    return {
      items: [p],
      total: subtotal,
    };
  }

  return { items: [], total: 0 };
}

export default function Contact() {
  const { state } = useLocation();
  const {
    items: contextCartItems,
    totalAmount: contextCartTotal,
    clearCart,
  } = useCart();

  const recebidos = normalizarItensRecebidos(state);
  const activeItems =
    recebidos.items.length > 0 ? recebidos.items : contextCartItems;
  const activeTotal =
    recebidos.items.length > 0 ? recebidos.total : contextCartTotal;

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [savedOrder, setSavedOrder] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function buildOrderSnapshot() {
    if (savedOrder) return savedOrder;

    return {
      createdAt: new Date().toLocaleString("pt-BR"),
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      address: {
        zipCode: formData.zipCode.trim(),
        street: formData.street.trim(),
        number: formData.number.trim(),
        complement: formData.complement.trim(),
        neighborhood: formData.neighborhood.trim(),
        city: formData.city.trim(),
      },
      message: formData.message.trim(),
      items: activeItems,
      total: Number(activeTotal) || 0,
    };
  }

  function handleOpenWhatsapp() {
    const snapshot = buildOrderSnapshot();
    const texto = formatarResumoOrcamento(snapshot);
    abrirWhatsappOrcamento(WHATSAPP_LOJA, texto);
  }

  function handlePrintOrder() {
    window.print();
  }

  function handleSubmit(event) {
    event.preventDefault();
    const snapshot = buildOrderSnapshot();
    setSavedOrder(snapshot);

    if (contextCartItems.length > 0) {
      clearCart();
    }
    setSubmitted(true);
  }

  function handleReset() {
    setFormData(INITIAL_FORM);
    setSavedOrder(null);
    setSubmitted(false);
  }

  const orderToDisplay = buildOrderSnapshot();

  return (
    <>
      <div className="container no-print" style={{ padding: "32px 16px" }}>
        <h1 style={{ margin: "0 0 8px" }}>Contato e Orçamento</h1>
        <p style={{ color: "#475569", margin: "0 0 24px" }}>
          Confira os itens do carrinho, informe o endereço de entrega e imprima
          ou envie o resumo do pedido.
        </p>

        <div style={gridStyle}>
          <section style={cardStyle}>
            {submitted ? (
              <div style={{ display: "grid", gap: "16px" }}>
                <div>
                  <h2 style={{ color: "var(--cor-primaria)", margin: "0 0 6px" }}>
                    Resumo do pedido pronto para impressão
                  </h2>
                  <p style={{ lineHeight: 1.55, margin: 0, color: "#334155" }}>
                    Cliente: <strong>{orderToDisplay.name}</strong> | Telefone:{" "}
                    <strong>{orderToDisplay.phone}</strong>
                    <br />
                    Endereço de entrega:{" "}
                    <strong>
                      {formatarEnderecoCompleto(orderToDisplay.address) ||
                        "Não informado"}
                    </strong>
                  </p>
                </div>

                {/* Itens visíveis na tela após fechar o pedido */}
                <div
                  style={{
                    background: "#f8fafc",
                    border: "1px solid rgba(15, 23, 42, 0.1)",
                    borderRadius: "6px",
                    padding: "14px",
                  }}
                >
                  <strong style={{ fontSize: "0.92rem" }}>
                    Itens incluídos ({orderToDisplay.items.length}):
                  </strong>
                  {orderToDisplay.items.length > 0 ? (
                    <ul
                      style={{
                        margin: "8px 0 10px 18px",
                        fontSize: "0.9rem",
                        color: "#1e293b",
                        lineHeight: 1.5,
                      }}
                    >
                      {orderToDisplay.items.map((item) => (
                        <li key={item.id}>
                          <strong>{item.quantity}x</strong> {item.name} (
                          {item.unit}) —{" "}
                          {formatadorMoeda.format(item.price * item.quantity)}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p style={{ fontSize: "0.88rem", color: "#64748b" }}>
                      Nenhum item do carrinho selecionado.
                    </p>
                  )}
                  <div style={{ fontSize: "1rem" }}>
                    Total estimado:{" "}
                    <strong style={{ color: "var(--cor-primaria)" }}>
                      {formatadorMoeda.format(orderToDisplay.total)}
                    </strong>
                  </div>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  <button
                    type="button"
                    onClick={handlePrintOrder}
                    style={printButtonStyle}
                  >
                    Imprimir itens na tela
                  </button>

                  <button
                    type="button"
                    onClick={handleOpenWhatsapp}
                    style={whatsappButtonStyle}
                  >
                    Enviar no WhatsApp
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    style={resetButtonStyle}
                  >
                    Novo orçamento
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: "grid", gap: "14px" }}
              >
                {activeItems.length > 0 && (
                  <div
                    style={{
                      background: "#f8fafc",
                      border: "1px solid rgba(15, 23, 42, 0.1)",
                      borderRadius: "6px",
                      padding: "12px",
                    }}
                  >
                    <strong style={{ fontSize: "0.92rem" }}>
                      Itens do carrinho ({activeItems.length}):
                    </strong>
                    <ul
                      style={{
                        margin: "8px 0 8px 18px",
                        fontSize: "0.88rem",
                        color: "#334155",
                        lineHeight: 1.5,
                      }}
                    >
                      {activeItems.map((item) => (
                        <li key={item.id}>
                          {item.quantity}x {item.name} ({item.unit}) —{" "}
                          {formatadorMoeda.format(item.price * item.quantity)}
                        </li>
                      ))}
                    </ul>
                    <div style={{ fontSize: "0.95rem" }}>
                      Total estimado:{" "}
                      <strong style={{ color: "var(--cor-primaria)" }}>
                        {formatadorMoeda.format(activeTotal)}
                      </strong>
                    </div>
                  </div>
                )}

                <div style={twoColRowStyle}>
                  <div>
                    <label htmlFor="name" style={labelStyle}>
                      Nome completo
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Ex.: João Silva"
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" style={labelStyle}>
                      Telefone / WhatsApp
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(11) 99999-9999"
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div style={twoColRowStyle}>
                  <div>
                    <label htmlFor="street" style={labelStyle}>
                      Rua / Avenida
                    </label>
                    <input
                      id="street"
                      name="street"
                      type="text"
                      required
                      value={formData.street}
                      onChange={handleChange}
                      placeholder="Ex.: Rua das Acácias"
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label htmlFor="number" style={labelStyle}>
                      Número
                    </label>
                    <input
                      id="number"
                      name="number"
                      type="text"
                      required
                      value={formData.number}
                      onChange={handleChange}
                      placeholder="Ex.: 245"
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div style={twoColRowStyle}>
                  <div>
                    <label htmlFor="neighborhood" style={labelStyle}>
                      Bairro
                    </label>
                    <input
                      id="neighborhood"
                      name="neighborhood"
                      type="text"
                      required
                      value={formData.neighborhood}
                      onChange={handleChange}
                      placeholder="Ex.: Centro"
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label htmlFor="city" style={labelStyle}>
                      Cidade
                    </label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      required
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="Ex.: Manaus - AM"
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div style={twoColRowStyle}>
                  <div>
                    <label htmlFor="zipCode" style={labelStyle}>
                      CEP
                    </label>
                    <input
                      id="zipCode"
                      name="zipCode"
                      type="text"
                      value={formData.zipCode}
                      onChange={handleChange}
                      placeholder="00000-000"
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label htmlFor="complement" style={labelStyle}>
                      Complemento / Referência
                    </label>
                    <input
                      id="complement"
                      name="complement"
                      type="text"
                      value={formData.complement}
                      onChange={handleChange}
                      placeholder="Ex.: Próximo à praça / Obra 2"
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" style={labelStyle}>
                    Observações ou itens adicionais
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Ex.: Horário preferido para entrega, acesso para caminhão..."
                    style={{ ...inputStyle, resize: "vertical" }}
                  />
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  <button type="submit" style={submitButtonStyle}>
                    Gerar resumo e imprimir
                  </button>

                  <button
                    type="button"
                    onClick={handlePrintOrder}
                    style={printButtonStyle}
                  >
                    Imprimir itens na tela
                  </button>

                  <button
                    type="button"
                    onClick={handleOpenWhatsapp}
                    style={whatsappButtonStyle}
                  >
                    WhatsApp
                  </button>
                </div>
              </form>
            )}
          </section>

          <aside style={{ ...cardStyle, display: "grid", gap: "16px" }}>
            <h2 style={{ fontSize: "1.15rem", margin: 0 }}>
              Canais de Atendimento
            </h2>

            {CANAIS_ATENDIMENTO.map(({ titulo, linhas }) => (
              <div key={titulo}>
                <strong>{titulo}</strong>
                <p
                  style={{
                    color: "#475569",
                    margin: "4px 0 0",
                    lineHeight: 1.5,
                  }}
                >
                  {linhas.map((linha, index) => (
                    <span key={linha}>
                      {index > 0 && <br />}
                      {linha}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </aside>
        </div>
      </div>

      {/* Folha exibida na impressão (Ctrl+P / botão Imprimir itens na tela) */}
      <section className="print-only-sheet" aria-label="Comprovante para impressão">
        <div
          style={{
            borderBottom: "2px solid #000",
            paddingBottom: "12px",
            marginBottom: "16px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div>
            <h1 style={{ fontSize: "1.4rem", margin: 0 }}>
              CONSTRULAR MATERIAIS
            </h1>
            <p style={{ fontSize: "0.88rem", margin: "4px 0 0" }}>
              Av. das Obras, 1200 — Distrito Industrial | Tel.: (11) 98888-7777
            </p>
          </div>
          <div style={{ textAlign: "right", fontSize: "0.85rem" }}>
            <strong>LISTA DE MATERIAIS / ENTREGA</strong>
            <p style={{ margin: "4px 0 0" }}>Data: {orderToDisplay.createdAt}</p>
          </div>
        </div>

        <div
          style={{
            border: "1px solid #333",
            padding: "12px",
            marginBottom: "16px",
            fontSize: "0.92rem",
            lineHeight: 1.6,
          }}
        >
          <div>
            <strong>Cliente:</strong> {orderToDisplay.name || "—"} |{" "}
            <strong>Telefone:</strong> {orderToDisplay.phone || "—"}
          </div>
          <div>
            <strong>Endereço de Entrega:</strong>{" "}
            {formatarEnderecoCompleto(orderToDisplay.address) || "Não informado"}
          </div>
        </div>

        {orderToDisplay.items.length > 0 ? (
          <table className="print-table">
            <thead>
              <tr>
                <th>Item / Material</th>
                <th>Unidade</th>
                <th>Qtd.</th>
                <th>Valor Unit.</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {orderToDisplay.items.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.unit}</td>
                  <td>{item.quantity}</td>
                  <td>{formatadorMoeda.format(item.price)}</td>
                  <td>
                    {formatadorMoeda.format(item.price * item.quantity)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan="4" style={{ textAlign: "right" }}>
                  <strong>TOTAL ESTIMADO:</strong>
                </td>
                <td>
                  <strong>{formatadorMoeda.format(orderToDisplay.total)}</strong>
                </td>
              </tr>
            </tfoot>
          </table>
        ) : (
          <p style={{ margin: "12px 0" }}>Nenhum item do carrinho anexado.</p>
        )}

        {orderToDisplay.message && (
          <div
            style={{
              border: "1px solid #333",
              padding: "10px 12px",
              marginTop: "12px",
              fontSize: "0.9rem",
            }}
          >
            <strong>Observações / Itens adicionais:</strong>
            <p style={{ margin: "4px 0 0", whiteSpace: "pre-line" }}>
              {orderToDisplay.message}
            </p>
          </div>
        )}

        <div
          style={{
            marginTop: "36px",
            display: "flex",
            justifyContent: "space-between",
            gap: "24px",
            fontSize: "0.85rem",
          }}
        >
          <div
            style={{
              flex: 1,
              borderTop: "1px solid #000",
              paddingTop: "6px",
              textAlign: "center",
            }}
          >
            Conferência / Separação Loja
          </div>
          <div
            style={{
              flex: 1,
              borderTop: "1px solid #000",
              paddingTop: "6px",
              textAlign: "center",
            }}
          >
            Assinatura do Cliente / Recebedor
          </div>
        </div>
      </section>
    </>
  );
}