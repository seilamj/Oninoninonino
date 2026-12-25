/**
 * A AMAZÔNIA — Script principal
 * Gerencia tema (claro / escuro / sistema), menu mobile, animações e link de download.
 */

// Configuração do link de download (substitua `url` quando o link oficial estiver pronto)
const DOWNLOAD_CONFIG = {
  url: '', // Exemplo futuro: 'https://seu-link-oficial.com/a-amazonia.zip'
  openInNewTab: true,
};

const THEME_STORAGE_KEY = 'amazonia_theme_preference';

document.addEventListener('DOMContentLoaded', () => {
  // Inicializa ícones Lucide (se carregados)
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  initTheme();
  initMobileMenu();
  initScrollReveal();
  initDownloadButton();
  initCurrentYear();
});

/* --------------------------------------------------------------------------
   1. Gerenciamento de Tema (Claro / Escuro / Sistema)
   -------------------------------------------------------------------------- */
function initTheme() {
  const root = document.documentElement;
  const buttons = document.querySelectorAll('.theme-btn');

  const applyTheme = (mode) => {
    const validModes = ['light', 'dark', 'system'];
    const selected = validModes.includes(mode) ? mode : 'system';
    root.setAttribute('data-theme', selected);

    buttons.forEach((btn) => {
      const isActive = btn.dataset.themeValue === selected;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  };

  // Carrega preferência salva ou usa 'system' como padrão
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || 'system';
  applyTheme(savedTheme);

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const newTheme = btn.dataset.themeValue;
      localStorage.setItem(THEME_STORAGE_KEY, newTheme);
      applyTheme(newTheme);
    });
  });
}

/* --------------------------------------------------------------------------
   2. Menu Mobile
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  if (!menuBtn || !mobileNav) return;

  menuBtn.addEventListener('click', () => {
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', String(!isExpanded));
    mobileNav.hidden = isExpanded;
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuBtn.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    });
  });
}

/* --------------------------------------------------------------------------
   3. Animação suave ao rolar a página (IntersectionObserver)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   4. Botão de Download Configurável
   -------------------------------------------------------------------------- */
function initDownloadButton() {
  const btn = document.getElementById('downloadBtn');
  const feedback = document.getElementById('downloadFeedback');
  if (!btn || !feedback) return;

  btn.addEventListener('click', () => {
    const url = (DOWNLOAD_CONFIG.url || '').trim();

    if (!url) {
      feedback.textContent =
        'O link oficial de download ainda não foi configurado. Volte em breve!';
      return;
    }

    if (DOWNLOAD_CONFIG.openInNewTab) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = url;
    }
    feedback.textContent = 'Iniciando o redirecionamento para o download...';
  });
}

/* --------------------------------------------------------------------------
   5. Ano Atual no Rodapé
   -------------------------------------------------------------------------- */
function initCurrentYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
