const formatadorMoeda = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatarEnderecoCompleto(address = {}) {
  const { street, number, neighborhood, city, zipCode, complement } = address;
  const linha1 = [street, number ? `nº ${number}` : null, complement]
    .filter(Boolean)
    .join(", ");
  const linha2 = [neighborhood, city, zipCode ? `CEP: ${zipCode}` : null]
    .filter(Boolean)
    .join(" — ");

  return [linha1, linha2].filter(Boolean).join(" | ");
}

export function formatarResumoOrcamento({
  name,
  phone,
  address,
  message,
  items = [],
  total = 0,
}) {
  const enderecoTexto = formatarEnderecoCompleto(address);

  const linhasItens = items.map(
    (item) =>
      `• ${item.quantity}x ${item.name} (${item.unit || "un."}) — ${formatadorMoeda.format(
        (Number(item.price) || 0) * (Number(item.quantity) || 1)
      )}`
  );

  const partes = [
    "*Novo Pedido de Orçamento — Constrular Materiais*",
    name ? `Cliente: ${name}` : null,
    phone ? `Telefone/WhatsApp: ${phone}` : null,
    enderecoTexto ? `Endereço de entrega: ${enderecoTexto}` : null,
    linhasItens.length > 0 ? "\n*Itens do carrinho:*" : null,
    ...linhasItens,
    items.length > 0
      ? `\n*Total estimado:* ${formatadorMoeda.format(Number(total) || 0)}`
      : null,
    message ? `\n*Observações / Itens extras:*\n${message}` : null,
  ].filter(Boolean);

  return partes.join("\n");
}

export function abrirWhatsappOrcamento(phoneLoja, texto) {
  const numeroLimpo = String(phoneLoja || "5511988887777").replace(/\D/g, "");
  const url = `https://wa.me/${numeroLimpo}?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}