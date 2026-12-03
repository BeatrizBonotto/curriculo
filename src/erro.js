// Página 404: escolhe o idioma (prefixo da URL, depois a escolha salva, depois o navegador), traduz os textos e
// mostra o endereço digitado. Sem JS a página já vem completa em português.
import './styles/base.css';
import './styles/erro.css';

const T = {
  pt: { ops: 'Ops!', titulo: 'Página não encontrada', texto: 'O endereço pode ter mudado ou estar escrito de outro jeito. Que tal voltar ao início ou conhecer meu currículo?',
    inicio: 'Voltar ao início', cv: 'Ver currículo', sobre: 'Sobre mim', trajetoria: 'Trajetória', contato: 'Contato', pular: 'Pular para o conteúdo', paginas: 'Páginas',
    doc: '404 · Página não encontrada | Beatriz Bonotto' },
  en: { ops: 'Oops!', titulo: 'Page not found', texto: 'The address may have changed or been written differently. How about going back home or taking a look at my résumé?',
    inicio: 'Back to home', cv: 'See résumé', sobre: 'About me', trajetoria: 'Career', contato: 'Contact', pular: 'Skip to content', paginas: 'Pages',
    doc: '404 · Page not found | Beatriz Bonotto' },
  es: { ops: '¡Ups!', titulo: 'Página no encontrada', texto: 'La dirección puede haber cambiado o estar escrita de otra forma. ¿Qué tal volver al inicio o conocer mi currículum?',
    inicio: 'Volver al inicio', cv: 'Ver currículum', sobre: 'Sobre mí', trajetoria: 'Trayectoria', contato: 'Contacto', pular: 'Saltar al contenido', paginas: 'Páginas',
    doc: '404 · Página no encontrada | Beatriz Bonotto' },
};

function idioma() {
  const m = location.pathname.match(/^\/(en|es)(\/|$)/);
  if (m) return m[1];
  try { const salvo = localStorage.getItem('idioma'); if (salvo && T[salvo]) return salvo; } catch { /* sem armazenamento */ }
  return (navigator.languages || [navigator.language]).map((l) => String(l).slice(0, 2).toLowerCase()).find((l) => T[l]) || 'pt';
}

const lang = idioma();
const t = T[lang];
const prefixo = lang === 'pt' ? '' : `/${lang}`;
document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
document.documentElement.dataset.lang = lang;
document.title = t.doc;
document.querySelectorAll('[data-i]').forEach((el) => { if (t[el.dataset.i]) el.textContent = t[el.dataset.i]; });
document.querySelectorAll('[data-i-aria]').forEach((el) => el.setAttribute('aria-label', t[el.dataset.iAria]));
document.querySelectorAll('[data-rota]').forEach((a) => { a.setAttribute('href', `${prefixo}${a.dataset.rota}` || '/'); });
const caminho = (location.pathname + location.search).slice(0, 90);
document.querySelectorAll('[data-caminho]').forEach((el) => { el.textContent = caminho; });
document.querySelectorAll('[data-ano]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
