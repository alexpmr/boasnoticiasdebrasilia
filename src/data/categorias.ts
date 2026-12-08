// Categorias da coletânea; o slug forma o endereço /category/<slug>/.
// Os nomes (em todos os idiomas) ficam em src/i18n.ts.
import { textos } from '../i18n';

export const categorias: Record<string, string> = textos.pt.nomesCategorias;
export const nomeCategoria = (slug: string) => categorias[slug] ?? slug;
