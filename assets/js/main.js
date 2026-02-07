/**
 * HendelTech - Script principal
 * Responsável por: menu mobile, scroll suave, validação do formulário e destaque do menu
 */

(function () {
  'use strict';

  /* --------------------------------------------
     Elementos do DOM (referências reutilizáveis)
  -------------------------------------------- */
  const navbar = document.querySelector('.navbar');
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const formContato = document.querySelector('.form-contato');
  const linksMenu = document.querySelectorAll('.nav-menu a[href^="#"]');

  /* --------------------------------------------
     Menu fixo: efeito ao rolar a página
     Adiciona classe 'scrolled' para sombra
  -------------------------------------------- */
  function atualizarNavbarNoScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', atualizarNavbarNoScroll);
  atualizarNavbarNoScroll(); // Executa ao carregar

  /* --------------------------------------------
     Menu mobile (hambúrguer)
     Abre/fecha o menu em telas pequenas
  -------------------------------------------- */
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      navMenu.classList.toggle('ativo');
      navToggle.classList.toggle('ativo');
    });

    // Fecha o menu ao clicar em um link (útil no mobile)
    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('ativo');
        navToggle.classList.remove('ativo');
      });
    });
  }

  /* --------------------------------------------
     Scroll suave ao clicar nos links do menu
     Navega até a seção correspondente
  -------------------------------------------- */
  linksMenu.forEach(function (link) {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const alvo = document.querySelector(href);
      if (alvo) {
        e.preventDefault();
        alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* --------------------------------------------
     Destaque do item ativo no menu conforme a seção visível
     Atualiza a classe 'ativo' no link correspondente
  -------------------------------------------- */
  function destacarMenuNaSecao() {
    const secoes = document.querySelectorAll('section[id]');
    const scrollY = window.scrollY;

    secoes.forEach(function (secao) {
      const id = secao.getAttribute('id');
      const topo = secao.offsetTop - 100;
      const altura = secao.offsetHeight;

      if (scrollY >= topo && scrollY < topo + altura) {
        linksMenu.forEach(function (link) {
          link.classList.remove('ativo');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('ativo');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', destacarMenuNaSecao);
  window.addEventListener('load', destacarMenuNaSecao);

  /* --------------------------------------------
     Validação do formulário de contato
     Campos: nome, e-mail, mensagem
  -------------------------------------------- */
  function mostrarErro(campo, mensagem) {
    let divErro = campo.parentElement.querySelector('.mensagem-erro');
    if (!divErro) {
      divErro = document.createElement('div');
      divErro.className = 'mensagem-erro';
      campo.parentElement.appendChild(divErro);
    }
    divErro.textContent = mensagem;
    campo.classList.add('erro');
  }

  function limparErro(campo) {
    campo.classList.remove('erro');
    const divErro = campo.parentElement.querySelector('.mensagem-erro');
    if (divErro) divErro.remove();
  }

  function validarEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  if (formContato) {
    formContato.addEventListener('submit', function (e) {
      e.preventDefault();

      const nome = formContato.querySelector('#nome');
      const email = formContato.querySelector('#email');
      const mensagem = formContato.querySelector('#mensagem');

      let valido = true;

      // Limpa erros anteriores
      [nome, email, mensagem].forEach(function (campo) {
        limparErro(campo);
      });

      // Nome: obrigatório, mínimo 3 caracteres
      if (!nome.value.trim()) {
        mostrarErro(nome, 'Por favor, informe seu nome.');
        valido = false;
      } else if (nome.value.trim().length < 3) {
        mostrarErro(nome, 'O nome deve ter pelo menos 3 caracteres.');
        valido = false;
      }

      // E-mail: obrigatório e formato válido
      if (!email.value.trim()) {
        mostrarErro(email, 'Por favor, informe seu e-mail.');
        valido = false;
      } else if (!validarEmail(email.value.trim())) {
        mostrarErro(email, 'Informe um e-mail válido.');
        valido = false;
      }

      // Mensagem: obrigatória, mínimo 10 caracteres
      if (!mensagem.value.trim()) {
        mostrarErro(mensagem, 'Por favor, escreva sua mensagem.');
        valido = false;
      } else if (mensagem.value.trim().length < 10) {
        mostrarErro(mensagem, 'A mensagem deve ter pelo menos 10 caracteres.');
        valido = false;
      }

      if (valido) {
        // Aqui você pode enviar para um backend ou abrir mailto:
        // window.location.href = 'mailto:contato@hendeltech.com?body=' + encodeURIComponent(mensagem.value);
        alert('Mensagem recebida! Entraremos em contato em breve.');
        formContato.reset();
      }
    });

    // Remove erro ao digitar (feedback em tempo real)
    formContato.querySelectorAll('input, textarea').forEach(function (campo) {
      campo.addEventListener('input', function () {
        limparErro(campo);
      });
    });
  }

  /* --------------------------------------------
     Animação dos cards de serviço ao entrar na tela
     (opcional: adiciona classe quando a seção está visível)
  -------------------------------------------- */
  const observerOptions = { threshold: 0.2, rootMargin: '0px 0px -50px 0px' };
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  document.querySelectorAll('.servico-card').forEach(function (card, i) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease ' + i * 0.1 + 's, transform 0.5s ease ' + i * 0.1 + 's';
    observer.observe(card);
  });
})();
