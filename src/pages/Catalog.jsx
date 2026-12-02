
import { useState } from "react";
import { products, categories as productCategories } from "../data/products";
import ProductCard from "../components/ProductCard";

const CATEGORIES = ["Todos", ...productCategories];

const headerRowStyle = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "12px",
  marginBottom: "18px",
};

const searchInputStyle = {
  padding: "9px 14px",
  borderRadius: "6px",
  border: "1px solid rgba(15, 23, 42, 0.2)",
  background: "var(--cor-branco)",
  minWidth: "240px",
  fontSize: "0.95rem",
};

const filterBarStyle = {
  display: "flex",
  flexWrap: "wrap",
  gap: "8px",
  marginBottom: "14px",
};

const countStyle = {
  fontSize: "0.9rem",
  color: "#475569",
  margin: "0 0 20px",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
  gap: "16px",
};

const emptyStateStyle = {
  background: "var(--cor-branco)",
  padding: "28px",
  borderRadius: "8px",
  border: "1px solid rgba(15, 23, 42, 0.08)",
  textAlign: "center",
};

const resetButtonStyle = {
  marginTop: "12px",
  padding: "8px 16px",
  borderRadius: "6px",
  border: "none",
  background: "var(--cor-primaria)",
  color: "var(--cor-branco)",
  fontWeight: "bold",
  cursor: "pointer",
};

function getFilterButtonStyle(active) {
  return {
    padding: "8px 14px",
    borderRadius: "6px",
    border: "1px solid var(--cor-primaria)",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "0.9rem",
    background: active ? "var(--cor-primaria)" : "var(--cor-branco)",
    color: active ? "var(--cor-branco)" : "var(--cor-primaria)",
  };
}

export default function Catalog() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [searchTerm, setSearchTerm] = useState("");

  const normalizedQuery = searchTerm.trim().toLowerCase();

  const filteredProducts = products.filter((item) => {
    const matchesCategory =
      selectedCategory === "Todos" || item.category === selectedCategory;

    const matchesSearch =
      !normalizedQuery ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesSearch;
  });

  const handleResetFilters = () => {
    setSelectedCategory("Todos");
    setSearchTerm("");
  };

  return (
    <div className="container" style={{ padding: "32px 16px" }}>
      <div style={headerRowStyle}>
        <h1 style={{ margin: 0 }}>Catálogo de Materiais</h1>

        <input
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Buscar material (ex.: cimento, PVC)..."
          aria-label="Buscar material no catálogo"
          style={searchInputStyle}
        />
      </div>

      <div
        role="group"
        aria-label="Filtrar por categoria"
        style={filterBarStyle}
      >
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedCategory(category)}
              style={getFilterButtonStyle(active)}
            >
              {category}
            </button>
          );
        })}
      </div>

      <p style={countStyle}>
        {filteredProducts.length}{" "}
        {filteredProducts.length === 1 ? "material encontrado" : "materiais encontrados"}
      </p>

      {filteredProducts.length > 0 ? (
        <div style={gridStyle}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div style={emptyStateStyle}>
          <p style={{ margin: 0, fontWeight: "bold" }}>
            Nenhum material encontrado com esses filtros.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            style={resetButtonStyle}
          >
            Limpar filtros
          </button>
        </div>
      )}
    </div>
  );
}