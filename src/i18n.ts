// Idiomas do site. O português fica na raiz (/), os demais em /en/, /es/…
export const IDIOMAS = ['pt', 'en', 'es', 'fr', 'it', 'de'] as const;
export type Idioma = (typeof IDIOMAS)[number];
export const TRADUZIDOS = IDIOMAS.filter((l) => l !== 'pt') as Exclude<Idioma, 'pt'>[];

/** Prefixo do idioma nos endereços: '' para português, '/en' para inglês… */
export const prefixo = (lang: Idioma) => (lang === 'pt' ? '' : `/${lang}`);

/** Endereço de uma página no idioma: rota('en', '/indice/') → '/en/indice/'. */
export const rota = (lang: Idioma, caminho = '/') => `${prefixo(lang)}${caminho}`;

/** Separa o idioma do endereço: '/en/indice/' → ['en', '/indice/']. */
export function semIdioma(caminho: string): [Idioma, string] {
  const m = caminho.match(/^\/(en|es|fr|it|de)(\/.*)?$/);
  return m ? [m[1] as Idioma, m[2] || '/'] : ['pt', caminho];
}

type Textos = {
  nomeIdioma: string;
  htmlLang: string;
  ogLocale: string;
  descricao: string;
  pular: string;
  paginaInicial: string;
  menu: { principal: string; acervo: string; videos: string; site: string; contato: string };
  idiomas: string;
  capaTitulo: string;
  capaResumo: string;
  buscarNasNoticias: string;
  buscar: string;
  categorias: string;
  ultimas: string;
  verTodas: (n: number) => string;
  maisNoticias: (n: number) => string;
  rodapeSobre: string;
  rodapeEnvie: string;
  sobreColetanea: string;
  rss: string;
  indice: string;
  indiceDescricao: string;
  indiceSub: (n: number) => string;
  categoriaDescricao: (nome: string) => string;
  categoriaSub: (n: number) => string;
  buscaRotulo: string;
  buscaExemplo: string;
  todas: string;
  encontradas: (n: number) => string;
  nenhuma: string;
  tenteOutra: string;
  limpe: string;
  maisDe: (cat: string) => string;
  verTodasDe: (cat: string) => string;
  traducaoAviso: string;
  original: string;
  siteTitulo: string;
  siteDescricao: string;
  contatoTitulo: string;
  contatoH1: string;
  contatoDescricao: string;
  contatoTexto: string;
  contatoSugestoes: string;
  contatoAssunto: string;
  videosTitulo: string;
  videosH1: string;
  videosDescricao: string;
  videosSub: string;
  videosFonte: string;
  videosLegenda: string;
  capaChapeu: string;
  buscarColetanea: string;
  noAcervo: string;
  categoriasMin: string;
  creditosImagens: string;
  montagem: string;
  descubra: string;
  nNoticias: (n: number) => string;
  daColetanea: string;
  explorarAcervo: string;
  lerNoticia: string;
  memoriaChapeu: string;
  memoriaTitulo: string;
  memoriaTexto: string;
  publicadoEm: string;
  foto: string;
  ilustracao: string;
  fotoIlustrativa: string;
  enquadramento: string;
  ilustracaoEditorial: string;
  ilustracaoTematica: string;
  nomesCategorias: Record<string, string>;
};

export const textos: Record<Idioma, Textos> = {
  pt: {
    nomeIdioma: 'Português',
    htmlLang: 'pt-BR',
    ogLocale: 'pt_BR',
    descricao:
      'Coletânea de boas notícias e curiosidades sobre Brasília divulgadas pelos jornais da cidade, sem conotação política. Selecionadas por Charles Rodrigues.',
    pular: 'Pular para o conteúdo',
    paginaInicial: 'página inicial',
    menu: { principal: 'Principal', acervo: 'Acervo', videos: 'Vídeos', site: 'O site', contato: 'Contato' },
    idiomas: 'Idioma',
    capaTitulo: 'O lado bom de Brasília.',
    capaResumo: 'Boas notícias e curiosidades divulgadas pelos jornais da cidade, sem conotação política. Reunidas por Charles Rodrigues.',
    buscarNasNoticias: 'Buscar nas notícias',
    buscar: 'Buscar',
    categorias: 'Categorias',
    ultimas: 'Últimas notícias',
    verTodas: (n) => `Ver todas as ${n} notícias`,
    maisNoticias: (n) => (n === 1 ? 'Mais 1 notícia, voltando no tempo' : `Mais ${n} notícias, voltando no tempo`),
    rodapeSobre:
      'Boas notícias e curiosidades sobre Brasília divulgadas pelos jornais da cidade, sem conotação política. Selecionadas por Charles Rodrigues.',
    rodapeEnvie: 'Conhece outra boa notícia? Envie, citando a fonte, para',
    sobreColetanea: 'Sobre a coletânea',
    rss: 'Assinar por RSS',
    indice: 'Índice',
    indiceDescricao: 'Todas as boas notícias de Brasília, em ordem alfabética, com busca por palavra.',
    indiceSub: (n) => `As ${n} boas notícias da coletânea, em ordem alfabética.`,
    categoriaDescricao: (nome) => `Boas notícias de Brasília sobre ${nome.toLowerCase()}.`,
    categoriaSub: (n) => (n === 1 ? '1 boa notícia nesta categoria.' : `${n} boas notícias nesta categoria.`),
    buscaRotulo: 'Buscar por palavra no título ou no texto',
    buscaExemplo: 'Ex.: ipê, cerrado, renda',
    todas: 'Todas',
    encontradas: (n) => (n === 1 ? '1 notícia encontrada' : `${n} notícias encontradas`),
    nenhuma: 'Nenhuma notícia com',
    tenteOutra: 'Tente outra palavra ou',
    limpe: 'limpe a busca',
    maisDe: (c) => `Mais notícias de ${c.toLowerCase()}`,
    verTodasDe: (c) => `Ver todas de ${c.toLowerCase()}`,
    traducaoAviso: '',
    original: '',
    siteTitulo: 'O site',
    siteDescricao: 'Por que existe a coletânea Boas Notícias de Brasília, selecionada por Charles Rodrigues.',
    contatoTitulo: 'Contato',
    contatoH1: 'Envie uma boa notícia',
    contatoDescricao: 'Envie uma boa notícia de Brasília para a coletânea.',
    contatoTexto:
      'Leu no jornal uma boa notícia ou curiosidade sobre Brasília, de qualquer época? Mande por e-mail, citando a fonte (jornal e data). As colaborações são selecionadas e entram na coletânea na ordem em que chegam.',
    contatoSugestoes: 'Sugestões, correções e comentários também são bem-vindos.',
    contatoAssunto: 'Boa notícia de Brasília',
    videosTitulo: 'Vídeos',
    videosH1: 'Vídeos sobre Brasília',
    videosDescricao: 'Brasília vista do alto, em vídeos de Breno Fortes.',
    videosSub: 'Imagens aéreas de Breno Fortes.',
    videosFonte: 'Fonte',
    videosLegenda: 'de Breno Fortes no Vimeo',
    capaChapeu: 'Brasília · Distrito Federal',
    buscarColetanea: 'Buscar na coletânea',
    noAcervo: 'notícias no acervo',
    categoriasMin: 'categorias',
    creditosImagens: 'Créditos das imagens',
    montagem: 'Montagem editorial; enquadramentos adaptados.',
    descubra: 'Descubra por assunto',
    nNoticias: (n) => (n === 1 ? '1 notícia' : `${n} notícias`),
    daColetanea: 'Da nossa coletânea',
    explorarAcervo: 'Explorar todo o acervo',
    lerNoticia: 'Ler notícia',
    memoriaChapeu: 'História e memória',
    memoriaTitulo: 'Uma coletânea para preservar o lado bom da cidade.',
    memoriaTexto: 'Conheça a história do site e o trabalho de seleção de Charles Rodrigues.',
    publicadoEm: 'Publicado em',
    foto: 'Foto',
    ilustracao: 'Ilustração',
    fotoIlustrativa: 'Foto ilustrativa — não documenta o fato noticiado.',
    enquadramento: 'enquadramento adaptado.',
    ilustracaoEditorial: 'Ilustração editorial · não é registro fotográfico do fato',
    ilustracaoTematica: 'Ilustração temática',
    nomesCategorias: {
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
    },
  },

  en: {
    nomeIdioma: 'English',
    htmlLang: 'en',
    ogLocale: 'en_US',
    descricao:
      'A collection of good news and curiosities about Brasília published by the city’s newspapers, with no political slant. Selected by Charles Rodrigues.',
    pular: 'Skip to content',
    paginaInicial: 'home page',
    menu: { principal: 'Home', acervo: 'Archive', videos: 'Videos', site: 'About', contato: 'Contact' },
    idiomas: 'Language',
    capaTitulo: 'The bright side of Brasília.',
    capaResumo: 'Good news and curiosities published by the city’s newspapers, with no political slant. Collected by Charles Rodrigues.',
    buscarNasNoticias: 'Search the news',
    buscar: 'Search',
    categorias: 'Categories',
    ultimas: 'Latest news',
    verTodas: (n) => `See all ${n} stories`,
    maisNoticias: (n) => (n === 1 ? '1 more story, going back in time' : `${n} more stories, going back in time`),
    rodapeSobre:
      'Good news and curiosities about Brasília published by the city’s newspapers, with no political slant. Selected by Charles Rodrigues.',
    rodapeEnvie: 'Know another piece of good news? Send it, citing the source, to',
    sobreColetanea: 'About the collection',
    rss: 'Subscribe via RSS',
    indice: 'Index',
    indiceDescricao: 'All the good news about Brasília, in alphabetical order, with word search.',
    indiceSub: (n) => `The ${n} good-news stories in the collection, in alphabetical order.`,
    categoriaDescricao: (nome) => `Good news from Brasília about ${nome.toLowerCase()}.`,
    categoriaSub: (n) => (n === 1 ? '1 story in this category.' : `${n} stories in this category.`),
    buscaRotulo: 'Search for a word in the title or text',
    buscaExemplo: 'E.g. ipê, cerrado, income',
    todas: 'All',
    encontradas: (n) => (n === 1 ? '1 story found' : `${n} stories found`),
    nenhuma: 'No stories with',
    tenteOutra: 'Try another word or',
    limpe: 'clear the search',
    maisDe: (c) => `More news on ${c.toLowerCase()}`,
    verTodasDe: (c) => `See all on ${c.toLowerCase()}`,
    traducaoAviso: 'Translated from Portuguese.',
    original: 'Read the original',
    siteTitulo: 'About',
    siteDescricao: 'Why the Good News from Brasília collection exists, selected by Charles Rodrigues.',
    contatoTitulo: 'Contact',
    contatoH1: 'Send a piece of good news',
    contatoDescricao: 'Send a piece of good news about Brasília to the collection.',
    contatoTexto:
      'Did you read some good news or a curiosity about Brasília in the paper, from any time? Send it by email, citing the source (newspaper and date). Contributions are selected and added to the collection in the order they arrive.',
    contatoSugestoes: 'Suggestions, corrections and comments are also welcome.',
    contatoAssunto: 'Good news from Brasília',
    videosTitulo: 'Videos',
    videosH1: 'Videos about Brasília',
    videosDescricao: 'Brasília from above, in videos by Breno Fortes.',
    videosSub: 'Aerial footage by Breno Fortes.',
    videosFonte: 'Source',
    videosLegenda: 'by Breno Fortes on Vimeo',
    capaChapeu: 'Brasília · Federal District',
    buscarColetanea: 'Search the collection',
    noAcervo: 'stories in the archive',
    categoriasMin: 'categories',
    creditosImagens: 'Image credits',
    montagem: 'Editorial montage; framing adapted.',
    descubra: 'Browse by topic',
    nNoticias: (n) => (n === 1 ? '1 story' : `${n} stories`),
    daColetanea: 'From our collection',
    explorarAcervo: 'Explore the whole archive',
    lerNoticia: 'Read story',
    memoriaChapeu: 'History and memory',
    memoriaTitulo: 'A collection to preserve the bright side of the city.',
    memoriaTexto: 'Learn the story of the site and of Charles Rodrigues’s work selecting the news.',
    publicadoEm: 'Published on',
    foto: 'Photo',
    ilustracao: 'Illustration',
    fotoIlustrativa: 'Illustrative photo — does not document the reported event.',
    enquadramento: 'framing adapted.',
    ilustracaoEditorial: 'Editorial illustration · not a photograph of the event',
    ilustracaoTematica: 'Thematic illustration',
    nomesCategorias: {
      saude: 'Health',
      educacao: 'Education and science',
      economia: 'Economy and work',
      'qualidade-de-vida': 'Quality of life',
      cultura: 'Culture',
      ecologia: 'Environment',
      urbanismo: 'City and infrastructure',
      seguranca: 'Public safety',
      cidadania: 'Citizenship and society',
      tecnologia: 'Technology and communication',
      gastronomia: 'Food and dining',
      agricultura: 'Agriculture',
      esporte: 'Sport and leisure',
    },
  },

  es: {
    nomeIdioma: 'Español',
    htmlLang: 'es',
    ogLocale: 'es_ES',
    descricao:
      'Recopilación de buenas noticias y curiosidades sobre Brasilia publicadas por los periódicos de la ciudad, sin connotación política. Seleccionadas por Charles Rodrigues.',
    pular: 'Saltar al contenido',
    paginaInicial: 'página de inicio',
    menu: { principal: 'Inicio', acervo: 'Archivo', videos: 'Vídeos', site: 'El sitio', contato: 'Contacto' },
    idiomas: 'Idioma',
    capaTitulo: 'El lado bueno de Brasilia.',
    capaResumo: 'Buenas noticias y curiosidades publicadas por los periódicos de la ciudad, sin connotación política. Reunidas por Charles Rodrigues.',
    buscarNasNoticias: 'Buscar en las noticias',
    buscar: 'Buscar',
    categorias: 'Categorías',
    ultimas: 'Últimas noticias',
    verTodas: (n) => `Ver las ${n} noticias`,
    maisNoticias: (n) => (n === 1 ? '1 noticia más, retrocediendo en el tiempo' : `${n} noticias más, retrocediendo en el tiempo`),
    rodapeSobre:
      'Buenas noticias y curiosidades sobre Brasilia publicadas por los periódicos de la ciudad, sin connotación política. Seleccionadas por Charles Rodrigues.',
    rodapeEnvie: '¿Conoce otra buena noticia? Envíela, citando la fuente, a',
    sobreColetanea: 'Sobre la recopilación',
    rss: 'Suscribirse por RSS',
    indice: 'Índice',
    indiceDescricao: 'Todas las buenas noticias de Brasilia, en orden alfabético, con búsqueda por palabra.',
    indiceSub: (n) => `Las ${n} buenas noticias de la recopilación, en orden alfabético.`,
    categoriaDescricao: (nome) => `Buenas noticias de Brasilia sobre ${nome.toLowerCase()}.`,
    categoriaSub: (n) => (n === 1 ? '1 buena noticia en esta categoría.' : `${n} buenas noticias en esta categoría.`),
    buscaRotulo: 'Buscar una palabra en el título o en el texto',
    buscaExemplo: 'Ej.: ipê, cerrado, renta',
    todas: 'Todas',
    encontradas: (n) => (n === 1 ? '1 noticia encontrada' : `${n} noticias encontradas`),
    nenhuma: 'Ninguna noticia con',
    tenteOutra: 'Pruebe otra palabra o',
    limpe: 'borre la búsqueda',
    maisDe: (c) => `Más noticias de ${c.toLowerCase()}`,
    verTodasDe: (c) => `Ver todas de ${c.toLowerCase()}`,
    traducaoAviso: 'Traducido del portugués.',
    original: 'Leer el original',
    siteTitulo: 'El sitio',
    siteDescricao: 'Por qué existe la recopilación Buenas Noticias de Brasilia, seleccionada por Charles Rodrigues.',
    contatoTitulo: 'Contacto',
    contatoH1: 'Envíe una buena noticia',
    contatoDescricao: 'Envíe una buena noticia de Brasilia a la recopilación.',
    contatoTexto:
      '¿Leyó en el periódico una buena noticia o una curiosidad sobre Brasilia, de cualquier época? Envíela por correo electrónico, citando la fuente (periódico y fecha). Las colaboraciones se seleccionan y se incorporan a la recopilación en el orden en que llegan.',
    contatoSugestoes: 'Sugerencias, correcciones y comentarios también son bienvenidos.',
    contatoAssunto: 'Buena noticia de Brasilia',
    videosTitulo: 'Vídeos',
    videosH1: 'Vídeos sobre Brasilia',
    videosDescricao: 'Brasilia desde el aire, en vídeos de Breno Fortes.',
    videosSub: 'Imágenes aéreas de Breno Fortes.',
    videosFonte: 'Fuente',
    videosLegenda: 'de Breno Fortes en Vimeo',
    capaChapeu: 'Brasilia · Distrito Federal',
    buscarColetanea: 'Buscar en la recopilación',
    noAcervo: 'noticias en el archivo',
    categoriasMin: 'categorías',
    creditosImagens: 'Créditos de las imágenes',
    montagem: 'Montaje editorial; encuadres adaptados.',
    descubra: 'Descubra por tema',
    nNoticias: (n) => (n === 1 ? '1 noticia' : `${n} noticias`),
    daColetanea: 'De nuestra recopilación',
    explorarAcervo: 'Explorar todo el archivo',
    lerNoticia: 'Leer noticia',
    memoriaChapeu: 'Historia y memoria',
    memoriaTitulo: 'Una recopilación para preservar el lado bueno de la ciudad.',
    memoriaTexto: 'Conozca la historia del sitio y el trabajo de selección de Charles Rodrigues.',
    publicadoEm: 'Publicado el',
    foto: 'Foto',
    ilustracao: 'Ilustración',
    fotoIlustrativa: 'Foto ilustrativa — no documenta el hecho de la noticia.',
    enquadramento: 'encuadre adaptado.',
    ilustracaoEditorial: 'Ilustración editorial · no es un registro fotográfico del hecho',
    ilustracaoTematica: 'Ilustración temática',
    nomesCategorias: {
      saude: 'Salud',
      educacao: 'Educación y ciencia',
      economia: 'Economía y trabajo',
      'qualidade-de-vida': 'Calidad de vida',
      cultura: 'Cultura',
      ecologia: 'Medio ambiente',
      urbanismo: 'Ciudad e infraestructura',
      seguranca: 'Seguridad',
      cidadania: 'Ciudadanía y sociedad',
      tecnologia: 'Tecnología y comunicación',
      gastronomia: 'Gastronomía',
      agricultura: 'Agricultura',
      esporte: 'Deporte y ocio',
    },
  },

  fr: {
    nomeIdioma: 'Français',
    htmlLang: 'fr',
    ogLocale: 'fr_FR',
    descricao:
      'Recueil de bonnes nouvelles et de curiosités sur Brasília publiées par les journaux de la ville, sans connotation politique. Sélectionnées par Charles Rodrigues.',
    pular: 'Aller au contenu',
    paginaInicial: 'page d’accueil',
    menu: { principal: 'Accueil', acervo: 'Archives', videos: 'Vidéos', site: 'Le site', contato: 'Contact' },
    idiomas: 'Langue',
    capaTitulo: 'Le bon côté de Brasília.',
    capaResumo: 'Bonnes nouvelles et curiosités publiées par les journaux de la ville, sans connotation politique. Réunies par Charles Rodrigues.',
    buscarNasNoticias: 'Rechercher dans les nouvelles',
    buscar: 'Rechercher',
    categorias: 'Catégories',
    ultimas: 'Dernières nouvelles',
    verTodas: (n) => `Voir les ${n} nouvelles`,
    maisNoticias: (n) => (n === 1 ? '1 nouvelle de plus, en remontant le temps' : `${n} nouvelles de plus, en remontant le temps`),
    rodapeSobre:
      'Bonnes nouvelles et curiosités sur Brasília publiées par les journaux de la ville, sans connotation politique. Sélectionnées par Charles Rodrigues.',
    rodapeEnvie: 'Vous connaissez une autre bonne nouvelle ? Envoyez-la, en citant la source, à',
    sobreColetanea: 'À propos du recueil',
    rss: 'S’abonner par RSS',
    indice: 'Index',
    indiceDescricao: 'Toutes les bonnes nouvelles de Brasília, par ordre alphabétique, avec recherche par mot.',
    indiceSub: (n) => `Les ${n} bonnes nouvelles du recueil, par ordre alphabétique.`,
    categoriaDescricao: (nome) => `Bonnes nouvelles de Brasília : ${nome.toLowerCase()}.`,
    categoriaSub: (n) => (n === 1 ? '1 bonne nouvelle dans cette catégorie.' : `${n} bonnes nouvelles dans cette catégorie.`),
    buscaRotulo: 'Rechercher un mot dans le titre ou le texte',
    buscaExemplo: 'Ex. : ipê, cerrado, revenu',
    todas: 'Toutes',
    encontradas: (n) => (n === 1 ? '1 nouvelle trouvée' : `${n} nouvelles trouvées`),
    nenhuma: 'Aucune nouvelle avec',
    tenteOutra: 'Essayez un autre mot ou',
    limpe: 'effacez la recherche',
    maisDe: (c) => `Plus de nouvelles : ${c.toLowerCase()}`,
    verTodasDe: (c) => `Tout voir : ${c.toLowerCase()}`,
    traducaoAviso: 'Traduit du portugais.',
    original: 'Lire l’original',
    siteTitulo: 'Le site',
    siteDescricao: 'Pourquoi existe le recueil Bonnes Nouvelles de Brasília, sélectionné par Charles Rodrigues.',
    contatoTitulo: 'Contact',
    contatoH1: 'Envoyez une bonne nouvelle',
    contatoDescricao: 'Envoyez une bonne nouvelle de Brasília pour le recueil.',
    contatoTexto:
      'Vous avez lu dans le journal une bonne nouvelle ou une curiosité sur Brasília, de n’importe quelle époque ? Envoyez-la par e-mail en citant la source (journal et date). Les contributions sont sélectionnées et ajoutées au recueil dans l’ordre d’arrivée.',
    contatoSugestoes: 'Les suggestions, corrections et commentaires sont aussi les bienvenus.',
    contatoAssunto: 'Bonne nouvelle de Brasília',
    videosTitulo: 'Vidéos',
    videosH1: 'Vidéos sur Brasília',
    videosDescricao: 'Brasília vue du ciel, en vidéos de Breno Fortes.',
    videosSub: 'Images aériennes de Breno Fortes.',
    videosFonte: 'Source',
    videosLegenda: 'de Breno Fortes sur Vimeo',
    capaChapeu: 'Brasília · District fédéral',
    buscarColetanea: 'Rechercher dans le recueil',
    noAcervo: 'nouvelles dans les archives',
    categoriasMin: 'catégories',
    creditosImagens: 'Crédits des images',
    montagem: 'Montage éditorial ; cadrages adaptés.',
    descubra: 'Explorer par thème',
    nNoticias: (n) => (n === 1 ? '1 nouvelle' : `${n} nouvelles`),
    daColetanea: 'De notre recueil',
    explorarAcervo: 'Explorer toutes les archives',
    lerNoticia: 'Lire la nouvelle',
    memoriaChapeu: 'Histoire et mémoire',
    memoriaTitulo: 'Un recueil pour préserver le bon côté de la ville.',
    memoriaTexto: 'Découvrez l’histoire du site et le travail de sélection de Charles Rodrigues.',
    publicadoEm: 'Publié le',
    foto: 'Photo',
    ilustracao: 'Illustration',
    fotoIlustrativa: 'Photo d’illustration — ne documente pas l’événement rapporté.',
    enquadramento: 'cadrage adapté.',
    ilustracaoEditorial: 'Illustration éditoriale · pas une photographie de l’événement',
    ilustracaoTematica: 'Illustration thématique',
    nomesCategorias: {
      saude: 'Santé',
      educacao: 'Éducation et science',
      economia: 'Économie et emploi',
      'qualidade-de-vida': 'Qualité de vie',
      cultura: 'Culture',
      ecologia: 'Environnement',
      urbanismo: 'Ville et infrastructures',
      seguranca: 'Sécurité',
      cidadania: 'Citoyenneté et société',
      tecnologia: 'Technologie et communication',
      gastronomia: 'Gastronomie',
      agricultura: 'Agriculture',
      esporte: 'Sport et loisirs',
    },
  },

  it: {
    nomeIdioma: 'Italiano',
    htmlLang: 'it',
    ogLocale: 'it_IT',
    descricao:
      'Raccolta di buone notizie e curiosità su Brasília pubblicate dai giornali della città, senza connotazione politica. Selezionate da Charles Rodrigues.',
    pular: 'Vai al contenuto',
    paginaInicial: 'pagina iniziale',
    menu: { principal: 'Home', acervo: 'Archivio', videos: 'Video', site: 'Il sito', contato: 'Contatti' },
    idiomas: 'Lingua',
    capaTitulo: 'Il lato buono di Brasília.',
    capaResumo: 'Buone notizie e curiosità pubblicate dai giornali della città, senza connotazione politica. Raccolte da Charles Rodrigues.',
    buscarNasNoticias: 'Cerca nelle notizie',
    buscar: 'Cerca',
    categorias: 'Categorie',
    ultimas: 'Ultime notizie',
    verTodas: (n) => `Vedi tutte le ${n} notizie`,
    maisNoticias: (n) => (n === 1 ? 'Ancora 1 notizia, tornando indietro nel tempo' : `Altre ${n} notizie, tornando indietro nel tempo`),
    rodapeSobre:
      'Buone notizie e curiosità su Brasília pubblicate dai giornali della città, senza connotazione politica. Selezionate da Charles Rodrigues.',
    rodapeEnvie: 'Conosci un’altra buona notizia? Inviala, citando la fonte, a',
    sobreColetanea: 'Sulla raccolta',
    rss: 'Abbonati via RSS',
    indice: 'Indice',
    indiceDescricao: 'Tutte le buone notizie di Brasília, in ordine alfabetico, con ricerca per parola.',
    indiceSub: (n) => `Le ${n} buone notizie della raccolta, in ordine alfabetico.`,
    categoriaDescricao: (nome) => `Buone notizie di Brasília: ${nome.toLowerCase()}.`,
    categoriaSub: (n) => (n === 1 ? '1 buona notizia in questa categoria.' : `${n} buone notizie in questa categoria.`),
    buscaRotulo: 'Cerca una parola nel titolo o nel testo',
    buscaExemplo: 'Es.: ipê, cerrado, reddito',
    todas: 'Tutte',
    encontradas: (n) => (n === 1 ? '1 notizia trovata' : `${n} notizie trovate`),
    nenhuma: 'Nessuna notizia con',
    tenteOutra: 'Prova un’altra parola o',
    limpe: 'cancella la ricerca',
    maisDe: (c) => `Altre notizie: ${c.toLowerCase()}`,
    verTodasDe: (c) => `Vedi tutte: ${c.toLowerCase()}`,
    traducaoAviso: 'Tradotto dal portoghese.',
    original: 'Leggi l’originale',
    siteTitulo: 'Il sito',
    siteDescricao: 'Perché esiste la raccolta Buone Notizie di Brasília, selezionata da Charles Rodrigues.',
    contatoTitulo: 'Contatti',
    contatoH1: 'Invia una buona notizia',
    contatoDescricao: 'Invia una buona notizia di Brasília alla raccolta.',
    contatoTexto:
      'Hai letto sul giornale una buona notizia o una curiosità su Brasília, di qualsiasi epoca? Inviala per e-mail citando la fonte (giornale e data). I contributi vengono selezionati e aggiunti alla raccolta nell’ordine in cui arrivano.',
    contatoSugestoes: 'Anche suggerimenti, correzioni e commenti sono i benvenuti.',
    contatoAssunto: 'Buona notizia di Brasília',
    videosTitulo: 'Video',
    videosH1: 'Video su Brasília',
    videosDescricao: 'Brasília vista dall’alto, nei video di Breno Fortes.',
    videosSub: 'Riprese aeree di Breno Fortes.',
    videosFonte: 'Fonte',
    videosLegenda: 'di Breno Fortes su Vimeo',
    capaChapeu: 'Brasília · Distretto Federale',
    buscarColetanea: 'Cerca nella raccolta',
    noAcervo: 'notizie in archivio',
    categoriasMin: 'categorie',
    creditosImagens: 'Crediti delle immagini',
    montagem: 'Montaggio editoriale; inquadrature adattate.',
    descubra: 'Scopri per argomento',
    nNoticias: (n) => (n === 1 ? '1 notizia' : `${n} notizie`),
    daColetanea: 'Dalla nostra raccolta',
    explorarAcervo: 'Esplora tutto l’archivio',
    lerNoticia: 'Leggi la notizia',
    memoriaChapeu: 'Storia e memoria',
    memoriaTitulo: 'Una raccolta per preservare il lato buono della città.',
    memoriaTexto: 'Scopri la storia del sito e il lavoro di selezione di Charles Rodrigues.',
    publicadoEm: 'Pubblicato il',
    foto: 'Foto',
    ilustracao: 'Illustrazione',
    fotoIlustrativa: 'Foto illustrativa — non documenta il fatto riportato.',
    enquadramento: 'inquadratura adattata.',
    ilustracaoEditorial: 'Illustrazione editoriale · non è una fotografia del fatto',
    ilustracaoTematica: 'Illustrazione tematica',
    nomesCategorias: {
      saude: 'Salute',
      educacao: 'Istruzione e scienza',
      economia: 'Economia e lavoro',
      'qualidade-de-vida': 'Qualità della vita',
      cultura: 'Cultura',
      ecologia: 'Ambiente',
      urbanismo: 'Città e infrastrutture',
      seguranca: 'Sicurezza',
      cidadania: 'Cittadinanza e società',
      tecnologia: 'Tecnologia e comunicazione',
      gastronomia: 'Gastronomia',
      agricultura: 'Agricoltura',
      esporte: 'Sport e tempo libero',
    },
  },

  de: {
    nomeIdioma: 'Deutsch',
    htmlLang: 'de',
    ogLocale: 'de_DE',
    descricao:
      'Sammlung guter Nachrichten und Kuriositäten über Brasília aus den Zeitungen der Stadt, ohne politische Färbung. Ausgewählt von Charles Rodrigues.',
    pular: 'Zum Inhalt springen',
    paginaInicial: 'Startseite',
    menu: { principal: 'Start', acervo: 'Archiv', videos: 'Videos', site: 'Über die Seite', contato: 'Kontakt' },
    idiomas: 'Sprache',
    capaTitulo: 'Die gute Seite von Brasília.',
    capaResumo: 'Gute Nachrichten und Kuriositäten aus den Zeitungen der Stadt, ohne politische Färbung. Gesammelt von Charles Rodrigues.',
    buscarNasNoticias: 'In den Nachrichten suchen',
    buscar: 'Suchen',
    categorias: 'Kategorien',
    ultimas: 'Neueste Nachrichten',
    verTodas: (n) => `Alle ${n} Nachrichten ansehen`,
    maisNoticias: (n) => (n === 1 ? '1 weitere Nachricht, zurück in der Zeit' : `${n} weitere Nachrichten, zurück in der Zeit`),
    rodapeSobre:
      'Gute Nachrichten und Kuriositäten über Brasília aus den Zeitungen der Stadt, ohne politische Färbung. Ausgewählt von Charles Rodrigues.',
    rodapeEnvie: 'Kennen Sie eine weitere gute Nachricht? Senden Sie sie mit Quellenangabe an',
    sobreColetanea: 'Über die Sammlung',
    rss: 'Per RSS abonnieren',
    indice: 'Verzeichnis',
    indiceDescricao: 'Alle guten Nachrichten aus Brasília, alphabetisch geordnet, mit Wortsuche.',
    indiceSub: (n) => `Die ${n} guten Nachrichten der Sammlung, alphabetisch geordnet.`,
    categoriaDescricao: (nome) => `Gute Nachrichten aus Brasília: ${nome}.`,
    categoriaSub: (n) => (n === 1 ? '1 Nachricht in dieser Kategorie.' : `${n} Nachrichten in dieser Kategorie.`),
    buscaRotulo: 'Nach einem Wort im Titel oder Text suchen',
    buscaExemplo: 'z. B. Ipê, Cerrado, Einkommen',
    todas: 'Alle',
    encontradas: (n) => (n === 1 ? '1 Nachricht gefunden' : `${n} Nachrichten gefunden`),
    nenhuma: 'Keine Nachricht mit',
    tenteOutra: 'Versuchen Sie ein anderes Wort oder',
    limpe: 'löschen Sie die Suche',
    maisDe: (c) => `Weitere Nachrichten: ${c}`,
    verTodasDe: (c) => `Alle ansehen: ${c}`,
    traducaoAviso: 'Aus dem Portugiesischen übersetzt.',
    original: 'Original lesen',
    siteTitulo: 'Über die Seite',
    siteDescricao: 'Warum es die Sammlung „Gute Nachrichten aus Brasília“ gibt, ausgewählt von Charles Rodrigues.',
    contatoTitulo: 'Kontakt',
    contatoH1: 'Senden Sie eine gute Nachricht',
    contatoDescricao: 'Senden Sie eine gute Nachricht aus Brasília für die Sammlung.',
    contatoTexto:
      'Haben Sie in der Zeitung eine gute Nachricht oder Kuriosität über Brasília gelesen, egal aus welcher Zeit? Schicken Sie sie per E-Mail mit Quellenangabe (Zeitung und Datum). Die Beiträge werden ausgewählt und in der Reihenfolge ihres Eingangs in die Sammlung aufgenommen.',
    contatoSugestoes: 'Vorschläge, Korrekturen und Kommentare sind ebenfalls willkommen.',
    contatoAssunto: 'Gute Nachricht aus Brasília',
    videosTitulo: 'Videos',
    videosH1: 'Videos über Brasília',
    videosDescricao: 'Brasília von oben, in Videos von Breno Fortes.',
    videosSub: 'Luftaufnahmen von Breno Fortes.',
    videosFonte: 'Quelle',
    videosLegenda: 'von Breno Fortes auf Vimeo',
    capaChapeu: 'Brasília · Bundesdistrikt',
    buscarColetanea: 'In der Sammlung suchen',
    noAcervo: 'Nachrichten im Archiv',
    categoriasMin: 'Kategorien',
    creditosImagens: 'Bildnachweise',
    montagem: 'Redaktionelle Montage; Bildausschnitte angepasst.',
    descubra: 'Nach Thema entdecken',
    nNoticias: (n) => (n === 1 ? '1 Nachricht' : `${n} Nachrichten`),
    daColetanea: 'Aus unserer Sammlung',
    explorarAcervo: 'Das ganze Archiv durchsuchen',
    lerNoticia: 'Nachricht lesen',
    memoriaChapeu: 'Geschichte und Erinnerung',
    memoriaTitulo: 'Eine Sammlung, die die gute Seite der Stadt bewahrt.',
    memoriaTexto: 'Erfahren Sie mehr über die Geschichte der Seite und die Auswahlarbeit von Charles Rodrigues.',
    publicadoEm: 'Veröffentlicht am',
    foto: 'Foto',
    ilustracao: 'Illustration',
    fotoIlustrativa: 'Symbolfoto — zeigt nicht das berichtete Ereignis.',
    enquadramento: 'Bildausschnitt angepasst.',
    ilustracaoEditorial: 'Redaktionelle Illustration · kein Foto des Ereignisses',
    ilustracaoTematica: 'Thematische Illustration',
    nomesCategorias: {
      saude: 'Gesundheit',
      educacao: 'Bildung und Wissenschaft',
      economia: 'Wirtschaft und Arbeit',
      'qualidade-de-vida': 'Lebensqualität',
      cultura: 'Kultur',
      ecologia: 'Umwelt',
      urbanismo: 'Stadt und Infrastruktur',
      seguranca: 'Sicherheit',
      cidadania: 'Bürgerschaft und Gesellschaft',
      tecnologia: 'Technik und Kommunikation',
      gastronomia: 'Gastronomie',
      agricultura: 'Landwirtschaft',
      esporte: 'Sport und Freizeit',
    },
  },
};

export const nomeCategoriaEm = (lang: Idioma, slug: string) => textos[lang].nomesCategorias[slug] ?? slug;

/** Nome do site em cada idioma. */
export const NOMES_SITE: Record<Idioma, string> = {
  pt: 'Boas Notícias de Brasília',
  en: 'Good News from Brasília',
  es: 'Buenas Noticias de Brasilia',
  fr: 'Bonnes Nouvelles de Brasília',
  it: 'Buone Notizie di Brasília',
  de: 'Gute Nachrichten aus Brasília',
};
