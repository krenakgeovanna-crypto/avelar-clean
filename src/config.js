// EDITE AQUI: dados reais do cliente. Campos vazios não aparecem no site.
export const SITE = {
  whatsapp: '',   // DDI+DDD+número, só dígitos. Ex.: 5531999999999
  instagram: '',  // Ex.: avelarclean
  email: '',
  address: '',
};
// Coloque as fotos em /public/images com estes nomes. Sem arquivo, aparece um fundo de vidro.
export const IMG = {
  hero: '/images/hero.jpg', about: '/images/about.jpg', cta: '/images/cta.jpg',
  gallery: [], // fotos reais da empresa: ['/images/trabalho-1.jpg', ...]
};
export const SERVICES = [
  { id: 'Limpeza de vidros residenciais', name: 'Vidros residenciais', desc: 'Janelas, portas e varandas com acabamento sem marcas.', img: '/images/residencial.jpg' },
  { id: 'Limpeza de vidros comerciais', name: 'Vidros comerciais', desc: 'Vitrines e divisórias sempre transparentes.', img: '/images/comercial.jpg' },
  { id: 'Limpeza empresarial', name: 'Limpeza empresarial', desc: 'Cuidado com os ambientes de trabalho da sua empresa.', img: '/images/empresarial.jpg' },
  { id: 'Limpeza de fachadas', name: 'Fachadas', desc: 'Fachadas de vidro limpas, com reflexos mais nítidos.', img: '/images/fachadas.jpg' },
  { id: 'Limpeza de placas solares', name: 'Placas solares', desc: 'Superfície limpa para o painel trabalhar melhor.', img: '/images/solar.jpg' },
];
export const bg = (src) => ({ backgroundImage: `url(${src}), var(--glass)` });
