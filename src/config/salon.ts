// Tudo que muda de um salão para outro fica aqui: marca, textos, fotos e contatos.
// O catálogo de agendamento (serviços, profissionais, horários) vive no Supabase,
// nas tabelas salao_* filtradas por `salon.id`.

export const salon = {
  id: 'bell-beauty',
  name: 'Bell Beauty',
  owner: 'Salão de Beleza',
  fullName: 'Bell Beauty · Salão de Beleza',
  tagline: 'Beleza que realça a sua essência.',
  description:
    'Salão de beleza na Hípica, Porto Alegre. Cabelo, mechas, coloração, unhas, cílios, sobrancelhas e depilação em um ambiente aconchegante. Agende online.',
  phone: '51991037063',
  phoneDisplay: '(51) 99103-7063',
  whatsapp: '5551991037063',
  instagram: 'bellbeautyestetica',
  ownerInstagram: 'bellbeautyestetica',
  address: 'R. Luzinete Alves Aragon, 55',
  district: 'Hípica',
  city: 'Porto Alegre – RS',
  zip: '91787-888',
  mapsQuery: 'R. Luzinete Alves Aragon, 55 - Hípica, Porto Alegre - RS',
  openDays: [1, 2, 3, 4, 5, 6],
  openHour: 9,
  closeHour: 19,
  hours: [
    { days: 'Segunda a sábado', time: '9h às 19h' },
    { days: 'Domingo', time: 'Fechado' },
  ],
  stats: [
    { value: 4, prefix: '', suffix: '', label: 'universos de cuidado' },
    { value: 24, prefix: '', suffix: 'h', label: 'agendamento online' },
    { value: 2, prefix: '', suffix: '', label: 'espaços: salão + estética' },
    { value: 100, prefix: '', suffix: '%', label: 'atendimento personalizado' },
  ],
  heroPhotos: ['/fotos/loiro-iluminado.jpg', '/fotos/unhas-vermelho.jpg', '/fotos/morena-iluminada.jpg'],
  marquee: ['Mechas', 'Loiros', 'Morena iluminada', 'Coloração', 'Cachos', 'Escova', 'Unhas', 'Cílios', 'Sobrancelhas', 'Depilação'],
  categories: [
    { name: 'Cabelo', detail: 'Corte, escova, coloração, mechas, cachos e tratamentos.', icon: 'scissors' },
    { name: 'Unhas', detail: 'Mão, pé, francesinha e unhas em gel.', icon: 'gem' },
    { name: 'Olhar & Make', detail: 'Extensão de cílios, design de sobrancelha e maquiagem.', icon: 'eye' },
    { name: 'Depilação', detail: 'Virilha, pernas e buço com cera.', icon: 'leaf' },
  ],
  team: [
    { id: 'cabelo', name: 'Equipe Cabelo', role: 'Corte, cor, mechas e tratamentos', instagram: 'bellbeautyestetica' },
    { id: 'unhas', name: 'Equipe Unhas', role: 'Manicure e pedicure', instagram: 'bellbeautyestetica' },
    { id: 'olhar', name: 'Equipe Olhar & Estética', role: 'Cílios, sobrancelha, make e depilação', instagram: 'bellbeautyestetica' },
  ],
  gallery: [
    { src: '/fotos/loiro-iluminado.jpg', cat: 'Loiros & mechas', title: 'Loiro iluminado' },
    { src: '/fotos/unhas-vermelho.jpg', cat: 'Unhas', title: 'Vermelho clássico' },
    { src: '/fotos/morena-iluminada.jpg', cat: 'Loiros & mechas', title: 'Morena iluminada' },
    { src: '/fotos/cachos-iluminados.jpg', cat: 'Cachos', title: 'Cachos iluminados' },
    { src: '/fotos/cilios-extensao.jpg', cat: 'Cílios & sobrancelhas', title: 'Extensão de cílios' },
    { src: '/fotos/acobreado.jpg', cat: 'Coloração', title: 'Acobreado com ondas' },
    { src: '/fotos/unhas-pink.jpg', cat: 'Unhas', title: 'Pink vibrante' },
    { src: '/fotos/chanel-iluminado.jpg', cat: 'Cortes', title: 'Chanel iluminado' },
    { src: '/fotos/ruivo-antes-depois.jpg', cat: 'Coloração', title: 'Ruivo: antes e depois' },
    { src: '/fotos/loiro-ondas.jpg', cat: 'Loiros & mechas', title: 'Loiro com ondas' },
    { src: '/fotos/unhas-francesinha.jpg', cat: 'Unhas', title: 'Francesinha' },
    { src: '/fotos/grisalho.jpg', cat: 'Cortes', title: 'Grisalho assumido' },
    { src: '/fotos/cachos-definidos.jpg', cat: 'Cachos', title: 'Cachos definidos' },
    { src: '/fotos/cilios-volume.jpg', cat: 'Cílios & sobrancelhas', title: 'Cílios volume' },
    { src: '/fotos/mechas-finas.jpg', cat: 'Loiros & mechas', title: 'Mechas finas' },
    { src: '/fotos/unhas-perola.jpg', cat: 'Unhas', title: 'Vermelho e pérola' },
    { src: '/fotos/cobre-espelhado.jpg', cat: 'Coloração', title: 'Cobre espelhado' },
    { src: '/fotos/pixie.jpg', cat: 'Cortes', title: 'Pixie com luzes' },
    { src: '/fotos/unhas-esmeralda.jpg', cat: 'Unhas', title: 'Verde esmeralda' },
    { src: '/fotos/sobrancelha.jpg', cat: 'Cílios & sobrancelhas', title: 'Design de sobrancelha' },
    { src: '/fotos/pes-francesinha.jpg', cat: 'Unhas', title: 'Pés francesinha' },
    { src: '/fotos/make.jpg', cat: 'Maquiagem', title: 'Make clássica' },
    { src: '/fotos/unhas-marsala.jpg', cat: 'Unhas', title: 'Marsala' },
  ],
  keune: {
    title: 'O espaço',
    text:
      'Um salão pensado para você se sentir em casa: ambiente aconchegante, café e mimos durante o atendimento, e dias especiais com coquetel para as clientes. No mesmo endereço fica a Estética WA, com tratamentos faciais e corporais avançados.',
    points: ['Ambiente aconchegante e climatizado', 'Coquetel e promoções em datas especiais', 'Estética WA no mesmo endereço'],
  },
  partner: { site: 'https://estetica-wa.pages.dev', name: 'Estética WA', instagram: 'esteticawa', text: 'Limpeza de pele, peeling, laser, drenagem e muito mais, no mesmo endereço.' },
  promos: [
    { name: 'Mão', price: 'R$ 40', note: 'a partir de' },
    { name: 'Escova', price: 'R$ 69', note: 'a partir de' },
    { name: 'Depilação virilha', price: 'R$ 79', note: 'completa' },
    { name: 'Extensão de cílios', price: 'R$ 140', note: 'a partir de' },
  ],
  requestsTab: 'Orçamentos',
  testimonialsSource: 'Instagram',
  googleRating: { value: 5, count: 0 },
  testimonials: [] as { name: string; text: string; service: string }[],
  eventPackages: [
    { name: 'Make', subtitle: 'Para brilhar na festa', items: ['Maquiagem social', 'Preparação de pele', 'Cílios postiços inclusos'] },
    { name: 'Make + Penteado', subtitle: 'Produção completa', items: ['Tudo do pacote Make', 'Escova, ondas ou penteado', 'Ideal para formaturas e madrinhas'] },
    { name: 'Dia da Noiva', subtitle: 'O seu grande dia', items: ['Teste de make e penteado', 'Produção completa no dia', 'Unhas, sobrancelhas e cílios', 'Produção para acompanhante'] },
  ],
};

export type Salon = typeof salon;
export const galleryCategories = Array.from(new Set(salon.gallery.map((g) => g.cat)));

export const priceLabel = (value: number) =>
  value > 0 ? value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : 'Sob consulta';

export const whatsappUrl = (text = `Olá! Vim pelo site do ${salon.name} e gostaria de mais informações.`) =>
  `https://wa.me/${salon.whatsapp}?text=${encodeURIComponent(text)}`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(salon.mapsQuery)}`;

export const pageHead = (title: string, description = salon.description) => ({
  meta: [
    { title: `${title} | ${salon.fullName}` },
    { name: 'description', content: description },
    { property: 'og:title', content: `${title} | ${salon.fullName}` },
    { property: 'og:description', content: description },
  ],
});
