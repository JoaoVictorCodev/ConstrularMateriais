import { Link } from "react-router-dom";

const LINKS_FOOTER = [
  { to: "/catalogo", label: "Catálogo" },
  { to: "/sobre", label: "Sobre" },
  { to: "/contato", label: "Contato" },
];

const REDES_SOCIAIS = [
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/5511988887777",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
];

const footerStyle = {
  background: "var(--cor-escura)",
  color: "var(--cor-branco)",
  padding: "28px 0",
  marginTop: "40px",
  borderTop: "3px solid var(--cor-primaria)",
};

const containerStyle = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "20px",
  fontSize: "0.9rem",
};

const navStyle = {
  display: "flex",
  flexWrap: "wrap",
  gap: "20px",
};

const linkStyle = {
  color: "var(--cor-branco)",
  textDecoration: "none",
  fontWeight: 500,
};

const socialGroupStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
};

const socialButtonStyle = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: "38px",
  height: "38px",
  borderRadius: "50%",
  background: "rgba(255, 255, 255, 0.08)",
  border: "1px solid rgba(255, 255, 255, 0.14)",
  color: "var(--cor-branco)",
  textDecoration: "none",
};

export default function Footer() {
  return (
    <footer style={footerStyle}>
      <div className="container" style={containerStyle}>
        <div>
          <strong>Constrular Materiais</strong>
          <span style={{ opacity: 0.85, marginLeft: "8px" }}>
            — Seg. a Sáb., 7h às 18h
          </span>
        </div>

        <nav aria-label="Links do rodapé" style={navStyle}>
          {LINKS_FOOTER.map(({ to, label }) => (
            <Link key={to} to={to} style={linkStyle}>
              {label}
            </Link>
          ))}
        </nav>

        <div aria-label="Redes sociais" style={socialGroupStyle}>
          {REDES_SOCIAIS.map(({ name, href, icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              title={name}
              style={socialButtonStyle}
            >
              {icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}