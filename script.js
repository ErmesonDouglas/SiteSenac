  // Textos do ECA (preenchidos por JS para facilitar edição em um só lugar)
  const eca = {
    eca1: "Lei federal. Ministério dos Direitos Humanos e da Cidadania, com o Conanda, estados, municípios e a rede de proteção (Conselho Tutelar, Justiça, escola, saúde).",
    eca2: "O ECA não é um programa com repasse único. Os recursos vêm dos orçamentos públicos e dos Fundos dos Direitos da Criança e do Adolescente, que também recebem doações dedutíveis do Imposto de Renda.",
    eca3: "Proteção integral e prioridade absoluta: vida, saúde, alimentação, educação, lazer, cultura, convivência familiar e proteção contra violência.",
    eca4: "Violações de direitos, como violência, abandono, exploração e trabalho infantil, além da exclusão escolar."
  };
  document.querySelectorAll('.js-fill').forEach(el => { el.textContent = eca[el.dataset.k] || ''; });

  // Destaca o item do menu da seção visível
  const links = [...document.querySelectorAll('header.top nav a')];
  const obs = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) {
      links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
    }});
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('section.part').forEach(s => obs.observe(s));