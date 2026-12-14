// Botões de compra: só levam ao checkout quando CONFIG.curso.vendasAbertas for true (em ../config.js).
(function compra() {
  const curso = CONFIG.curso;
  const aberto = curso.vendasAbertas && curso.checkout;

  document.querySelectorAll("[data-comprar]").forEach(function (a) {
    if (aberto) {
      a.href = curso.checkout;
      a.textContent = a.closest(".barra-compra") ? "Quero o curso" : "Quero começar minha jornada";
    } else {
      a.href = "#oferta";
      a.textContent = "Inscrições em breve";
      a.setAttribute("aria-disabled", "true");
    }
  });

  if (aberto) {
    document.querySelector("[data-aviso]").textContent = "Você será levada ao pagamento seguro na Greenn.";
    if (curso.preco) {
      const preco = document.querySelector("[data-preco]");
      preco.querySelector("strong").textContent = curso.preco;
      preco.querySelector("span").textContent = curso.parcelas;
      preco.hidden = false;
    }
  }

  if (!aberto) {
    document.querySelector("[data-aviso]").textContent = "As inscrições ainda não estão abertas.";
    document.querySelector("[data-preco]").hidden = true;
  }

  if (CONFIG.crm) {
    document.querySelectorAll("[data-crm]").forEach(function (el) {
      el.textContent = CONFIG.crm;
      el.hidden = false;
    });
  }
})();

// Fundo do menu ao rolar e barra de compra no celular (some quando a oferta está na tela).
(function rolagem() {
  const topo = document.querySelector(".topo");
  const barra = document.querySelector(".barra-compra");
  const hero = document.getElementById("inicio");
  const oferta = document.getElementById("oferta");

  function atualizar() {
    const caixa = oferta.getBoundingClientRect();
    const naOferta = caixa.top < window.innerHeight && caixa.bottom > 0;
    topo.classList.toggle("rolou", window.scrollY > 40);
    barra.classList.toggle("visivel", window.scrollY > hero.offsetHeight * 0.7 && !naOferta);
  }

  window.addEventListener("scroll", atualizar, { passive: true });
  window.addEventListener("resize", atualizar);
  atualizar();
})();
