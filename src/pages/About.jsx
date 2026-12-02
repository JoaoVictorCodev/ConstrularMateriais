import { Link } from "react-router-dom";

const HIGHLIGHTS = [
  {
    title: "Entrega programada",
    text: "Agendamento de descarga para evitar parada na obra e facilitar a organização no canteiro.",
  },
  {
    title: "Materiais certificados",
    text: "Trabalhamos com marcas de procedência para estrutura, instalações e acabamento.",
  },
  {
    title: "Orçamento direto",
    text: "Atendimento rápido para listas de materiais de reforma ou construção completa.",
  },
];

const cardStyle = {
  background: "var(--cor-branco)",
  borderRadius: "8px",
  border: "1px solid rgba(15, 23, 42, 0.08)",
  boxShadow: "0 2px 6px rgba(15, 23, 42, 0.05)",
};

const eyebrowStyle = {
  display: "inline-block",
  color: "var(--cor-primaria)",
  fontWeight: "bold",
  fontSize: "0.75rem",
  letterSpacing: "0.06em",
  textTransform: "uppercase",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "16px",
};

const highlightCardStyle = {
  ...cardStyle,
  padding: "20px",
  borderTop: "3px solid var(--cor-primaria)",
};

const ctaStyle = {
  ...cardStyle,
  padding: "24px",
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "16px",
  background: "var(--cor-branco)",
};

const buttonStyle = {
  display: "inline-block",
  background: "var(--cor-primaria)",
  color: "var(--cor-branco)",
  padding: "10px 18px",
  borderRadius: "6px",
  textDecoration: "none",
  fontWeight: "bold",
  whiteSpace: "nowrap",
};

export default function About() {
  return (
    <div className="container" style={{ padding: "32px 16px" }}>
      <section style={{ ...cardStyle, padding: "28px", marginBottom: "28px" }}>
        <span style={eyebrowStyle}>Sobre a loja</span>
        <h1 style={{ margin: "8px 0 12px", fontSize: "1.65rem", lineHeight: 1.25 }}>
          Constrular Materiais
        </h1>
        <p style={{ lineHeight: 1.65, margin: "0 0 12px", color: "#334155" }}>
          Atendemos pedreiros, engenheiros, arquitetos e clientes finais com foco em
          disponibilidade de estoque, preço justo e clareza nas unidades de venda.
        </p>
        <p style={{ lineHeight: 1.65, margin: 0, color: "#334155" }}>
          Nossa operação cobre desde itens básicos de fundação e alvenaria até soluções
          hidráulicas, elétricas, tintas e ferramentas manuais.
        </p>
      </section>

      <section style={{ marginBottom: "28px" }}>
        <h2 style={{ margin: "0 0 16px", fontSize: "1.25rem" }}>
          Diferenciais e entregas
        </h2>
        <div style={gridStyle}>
          {HIGHLIGHTS.map(({ title, text }) => (
            <article key={title} style={highlightCardStyle}>
              <h3 style={{ margin: "0 0 8px", fontSize: "1.05rem" }}>
                {title}
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.92rem",
                  lineHeight: 1.55,
                  color: "#475569",
                }}
              >
                {text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section style={ctaStyle}>
        <div>
          <h2 style={{ fontSize: "1.15rem", margin: "0 0 4px" }}>
            Precisa confirmar prazo ou frete para sua obra?
          </h2>
          <p style={{ margin: 0, color: "#475569", fontSize: "0.92rem" }}>
            Envie a relação de itens ou fale com nossa equipe.
          </p>
        </div>
        <Link to="/contato" style={buttonStyle}>
          Ir para contato
        </Link>
      </section>
    </div>
  );
}