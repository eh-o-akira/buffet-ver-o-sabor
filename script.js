/* ════════════════════════════════════════════════
   VER-O-SABOR — script.js
════════════════════════════════════════════════ */

/* ── LOADER ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hide');
  }, 2000);
});

/* ── NAVBAR: muda estilo ao rolar ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* ── MENU MOBILE (hamburger) ── */
const burger     = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

function closeMobile() {
  burger.classList.remove('open');
  mobileMenu.classList.remove('open');
}

/* ── SCROLL REVEAL ──
   Observa todos os elementos .reveal, .reveal-left, .reveal-right
   e adiciona .visible quando entram na viewport.
── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => {
  revealObserver.observe(el);
});

/* ══════════════════════════════════════════════
   CARDÁPIO INTERATIVO — LÓGICA DO LIVRO
══════════════════════════════════════════════ */
const PAGE_NAMES  = ['Entradas', 'Pratos Principais', 'Sobremesas', 'Bebidas'];
const TOTAL_PAGES = PAGE_NAMES.length;
let currentPage   = 0; // índice da página ativa (0 … TOTAL_PAGES-1)

/**
 * Exibe a página do livro no índice indicado.
 * @param {number} index — índice 0-based da página
 */
function showPage(index) {
  // Esconde todas as páginas
  document.querySelectorAll('.book-page').forEach((p) => {
    p.classList.remove('active');
  });

  // A capa fica sempre oculta quando há página ativa
  const cover = document.getElementById('page-cover');
  if (cover) cover.style.display = 'none';

  // Atualiza as abas (tabs)
  document.querySelectorAll('.book-tab').forEach((tab, i) => {
    tab.classList.toggle('active', i === index);
  });

  // Exibe a página alvo com animação de flip
  const targetPage = document.getElementById('page-' + index);
  if (targetPage) {
    targetPage.classList.add('active', 'page-flip-in');
    setTimeout(() => targetPage.classList.remove('page-flip-in'), 400);
  }

  // Atualiza indicador de página
  const indicator = document.getElementById('pageIndicator');
  if (indicator) indicator.textContent = PAGE_NAMES[index] || '';

  // Habilita/desabilita botões de navegação
  document.getElementById('prevBtn').disabled = index <= 0;
  document.getElementById('nextBtn').disabled = index >= TOTAL_PAGES - 1;

  currentPage = index;
}

/** Avança para a próxima página */
function nextPage() {
  if (currentPage < TOTAL_PAGES - 1) showPage(currentPage + 1);
}

/** Volta para a página anterior */
function prevPage() {
  if (currentPage > 0) showPage(currentPage - 1);
}

/** Vai diretamente para a página pelo índice (chamado pelas tabs) */
function goToPage(index) {
  showPage(index);
}

// Inicializa na primeira página
showPage(0);

/* ══════════════════════════════════════════════
   FORMULÁRIO DE CONTATO
══════════════════════════════════════════════ */
const contatoForm = document.getElementById('contatoForm');

if (contatoForm) {
  contatoForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = contatoForm.querySelector('.form-submit');

    // Feedback visual de envio
    btn.textContent      = 'Enviado! ✓';
    btn.style.background = 'var(--verde-medio)';

    // Restaura o botão e reseta o formulário após 3 s
    setTimeout(() => {
      btn.textContent      = 'Enviar Solicitação →';
      btn.style.background = '';
      contatoForm.reset();
    }, 3000);
  });
}