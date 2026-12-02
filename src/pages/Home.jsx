import { Link } from "react-router-dom";
import { products, categories } from "../data/products";
import ProductCard from "../components/ProductCard";

const DIFERENCIAIS = [
  {
    titulo: "Entrega na obra",
    descricao: "Agendamento prático para não atrasar o ritmo do seu projeto.",
  },
  {
    titulo: "Estoque pronto",
    descricao: "Itens essenciais para fundação, instalações, pintura e acabamento.",
  },
  {
    titulo: "Orçamento ágil",
    descricao: "Envie sua relação de materiais e receba atendimento direto.",
  },
];

const heroStyle = {
  background: "var(--cor-escura)",
  color: "var(--cor-branco)",
  padding: "36px 28px",
  borderRadius: "10px",
  borderBottom: "4px solid var(--cor-primaria)",
  marginBottom: "24px",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: "24px",
  alignItems: "center",
};

const heroBadgeStyle = {
  display: "inline-block",
  background: "rgba(217, 119, 6, 0.2)",
  border: "1px solid rgba(251, 191, 36, 0.35)",
  color: "#fbbf24",
  padding: "8px 18px",
  borderRadius: "999px",
  fontSize: "1.15rem",
  fontWeight: 800,
  letterSpacing: "0.08em",
  textAlign: "center",
  marginBottom: "18px",
};

const heroActionsStyle = {
  display: "flex",
  flexWrap: "wrap",
  gap: "12px",
  marginTop: "20px",
};

const secondaryButtonStyle = {
  display: "inline-block",
  background: "transparent",
  color: "var(--cor-branco)",
  border: "1px solid rgba(255, 255, 255, 0.35)",
  padding: "10px 18px",
  borderRadius: "6px",
  textDecoration: "none",
  fontWeight: "bold",
};

const heroAsideStyle = {
  background: "rgba(255, 255, 255, 0.06)",
  border: "1px solid rgba(255, 255, 255, 0.12)",
  borderRadius: "8px",
  padding: "20px",
  display: "grid",
  gap: "10px",
};

const sectionStyle = {
  marginBottom: "32px",
};

const sectionHeaderStyle = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  alignItems: "baseline",
  gap: "8px",
  marginBottom: "16px",
};

const featuresGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "16px",
  marginBottom: "32px",
};

const categoriesGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
  gap: "14px",
};

const categoryCardStyle = {
  padding: "20px 16px",
  textAlign: "center",
  color: "inherit",
  textDecoration: "none",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "6px",
};

const featuredGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
  gap: "16px",
};

const quoteBannerStyle = {
  padding: "24px 28px",
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "16px",
  borderLeft: "4px solid var(--cor-primaria)",
};

export default function Home() {
  const featuredProducts = products.filter((item) => item.featured);

  return (
    <div className="container" style={{ padding: "28px 16px" }}>
      <section style={heroStyle}>
        <div>
          <span style={heroBadgeStyle}>CONSTRULAR MATERIAIS</span>
          <h1 style={{ fontSize: "1.85rem", marginBottom: "10px" }}>
            Tudo para sua obra, do alicerce ao acabamento
          </h1>
          <p style={{ color: "#cbd5e1", lineHeight: 1.6 }}>
            Materiais básicos, hidráulica, elétrica, tintas e ferramentas com
            preço transparente e atendimento rápido para obras e reformas.
          </p>

          <div style={heroActionsStyle}>
            <Link
              to="/catalogo"
              className="btn-primario"
              style={{
                padding: "11px 20px",
                borderRadius: "6px",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              Explorar catálogo
            </Link>
            <Link to="/contato" style={secondaryButtonStyle}>
              Pedir orçamento
            </Link>
          </div>
        </div>

        <aside style={heroAsideStyle}>
          <strong style={{ fontSize: "1rem", color: "#fbbf24" }}>
            Atendimento da Loja
          </strong>
          <p style={{ fontSize: "0.9rem", color: "#e2e8f0" }}>
            Seg. a Sex.: 7h às 18h
            <br />
            Sábado: 7h às 13h
          </p>
          <p style={{ fontSize: "0.88rem", color: "#cbd5e1" }}>
            WhatsApp: (11) 98888-7777
            <br />
            Av. das Obras, 1200 — Distrito Industrial
          </p>
        </aside>
      </section>

      <section aria-label="Diferenciais" style={featuresGridStyle}>
        {DIFERENCIAIS.map(({ titulo, descricao }) => (
          <article
            key={titulo}
            className="card-elevado"
            style={{ padding: "18px 20px" }}
          >
            <h2 style={{ fontSize: "1.02rem", marginBottom: "6px" }}>
              {titulo}
            </h2>
            <p style={{ fontSize: "0.9rem", color: "#475569" }}>
              {descricao}
            </p>
          </article>
        ))}
      </section>

      <section style={sectionStyle}>
        <div style={sectionHeaderStyle}>
          <h2 style={{ fontSize: "1.25rem" }}>Categorias principais</h2>
          <Link
            to="/catalogo"
            style={{
              color: "var(--cor-primaria)",
              fontWeight: "bold",
              textDecoration: "none",
              fontSize: "0.92rem",
            }}
          >
            Ver todos os {products.length} itens →
          </Link>
        </div>

        <div style={categoriesGridStyle}>
          {categories.map((cat) => {
            const totalItens = products.filter(
              (item) => item.category === cat
            ).length;

            return (
              <Link
                key={cat}
                to="/catalogo"
                state={{ category: cat }}
                className="card-elevado"
                style={categoryCardStyle}
              >
                <span style={{ fontWeight: "bold" }}>{cat}</span>
                <span style={{ fontSize: "0.82rem", color: "#64748b" }}>
                  {totalItens} {totalItens === 1 ? "item" : "itens"}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {featuredProducts.length > 0 && (
        <section style={sectionStyle}>
          <div style={sectionHeaderStyle}>
            <h2 style={{ fontSize: "1.25rem" }}>Destaques da loja</h2>
            <span style={{ fontSize: "0.88rem", color: "#64748b" }}>
              Selecionados para o dia a dia da obra
            </span>
          </div>

          <div style={featuredGridStyle}>
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      <section className="card-elevado" style={quoteBannerStyle}>
        <div>
          <h2 style={{ fontSize: "1.15rem", marginBottom: "4px" }}>
            Montando a lista de materiais da obra?
          </h2>
          <p style={{ fontSize: "0.92rem", color: "#475569" }}>
            Envie as quantidades e consulte condições de entrega para a sua
            região.
          </p>
        </div>
        <Link
          to="/contato"
          className="btn-primario"
          style={{
            padding: "11px 20px",
            borderRadius: "6px",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          Solicitar orçamento
        </Link>
      </section>
    </div>
  );
}