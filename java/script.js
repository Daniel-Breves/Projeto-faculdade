
window.addEventListener('DOMContentLoaded', () => {
  const usuarioLogado = localStorage.getItem('usuarioLogado');

  // Garante que o botão SAIR desapareça se ninguém estiver logado
  const liSair = document.getElementById('li-sair');
  if (!usuarioLogado && liSair) {
    liSair.style.display = 'none';
  }

  if (usuarioLogado) {
    // Remove botões de cadastro e login
    document.getElementById('btn-entrar')?.remove();
    document.getElementById('btn-cadastrar')?.remove();
    document.getElementById('btn-cadastre-se')?.remove();
    document.getElementById('title-cadastre-se')?.remove();

    // Altera o link de documentários para Gospelflix
    const linkDocs = document.getElementById('link-docs');
    if (linkDocs) {
      const caminhoGospelflix = location.pathname.includes('/paginas/')
        ? 'gospelflix.html'
        : 'paginas/gospelflix.html';
      linkDocs.innerText = 'Documentários';
      linkDocs.href = caminhoGospelflix;
    }

    // Exibe botão SAIR
    if (liSair) liSair.style.display = 'inline-block';

    const btnSair = document.getElementById('btn-sair');
    if (btnSair) {
      btnSair.addEventListener('click', () => {
        localStorage.removeItem('usuarioLogado');
        location.reload();
      });
    }
  }

  // Dark mode
  const toggleButton = document.getElementById('toggle-dark');
  if (localStorage.getItem('dark-mode') === 'true') {
    document.body.classList.add('dark-mode');
  }

  toggleButton?.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('dark-mode', isDark);
  });

  // Carrossel (se existir na página)
  const slides = document.querySelectorAll('.slide');
  const prevButton = document.getElementById('prev');
  const nextButton = document.getElementById('next');
  let currentIndex = 0;

  function updateSlidePosition() {
    const offset = -currentIndex * 100;
    document.querySelector('.slides')?.style.setProperty('transform', `translateX(${offset}%)`);
  }

  if (slides.length && prevButton && nextButton) {
    updateSlidePosition();

    prevButton.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateSlidePosition();
    });

    nextButton.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateSlidePosition();
    });
  }
});