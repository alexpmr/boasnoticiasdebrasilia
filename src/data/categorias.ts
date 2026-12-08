// Categorias da coletânea; o slug forma o endereço /category/<slug>/.
// Os slugs vêm do WordPress (ecologia, urbanismo…) para manter os endereços.
export const categorias: Record<string, string> = {
  saude: 'Saúde',
  educacao: 'Educação e ciência',
  economia: 'Economia e trabalho',
  'qualidade-de-vida': 'Qualidade de vida',
  cultura: 'Cultura',
  ecologia: 'Meio ambiente',
  urbanismo: 'Cidade e infraestrutura',
  seguranca: 'Segurança',
  cidadania: 'Cidadania e sociedade',
  tecnologia: 'Tecnologia e comunicação',
  gastronomia: 'Gastronomia',
  agricultura: 'Agricultura',
  esporte: 'Esporte e lazer',
};

export const nomeCategoria = (slug: string) => categorias[slug] ?? slug;
