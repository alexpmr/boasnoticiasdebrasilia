// Categorias herdadas do WordPress; o slug forma o endereço /category/<slug>/.
export const categorias: Record<string, string> = {
  cidadania: 'Cidadania',
  comunicacao: 'Comunicação',
  cultura: 'Cultura',
  ecologia: 'Ecologia',
  economia: 'Economia',
  educacao: 'Educação',
  emprego: 'Emprego',
  esporte: 'Esporte',
  gastronomia: 'Gastronomia',
  moradia: 'Moradia',
  'qualidade-de-vida': 'Qualidade de vida',
  religiao: 'Religião',
  saude: 'Saúde',
  seguranca: 'Segurança',
  tecnologia: 'Tecnologia',
  transporte: 'Transporte',
  urbanismo: 'Urbanismo',
  uncategorized: 'Diversos',
};

export const nomeCategoria = (slug: string) => categorias[slug] ?? slug;
