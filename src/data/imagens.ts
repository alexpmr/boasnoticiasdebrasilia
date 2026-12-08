// Reaproveita a imagem editorial já existente no início do Markdown,
// exclusivamente quando local e acompanhada de crédito explícito.
export function imagemDoMarkdown(body = '') {
  const match = body.match(/^\s*!\[([^\]\n]+)\]\((\/media\/noticias\/[a-zA-Z0-9][a-zA-Z0-9._-]*\.(?:webp|jpg|jpeg|png|avif|svg))\)\s*\r?\n[ _*]*(Foto|Ilustração):\s*([^\r\n]+?)[ _*]*(?:\r?\n|$)/i);
  if (!match) return undefined;
  return { alt: match[1], src: match[2], tipo: match[3], credito: match[4] };
}
