// Interações de UI e máscaras de campos
document.addEventListener("DOMContentLoaded", () => {
  const telefone = document.getElementById("telefone");
  const cpf = document.getElementById("cpf");
  const cep = document.getElementById("cep");
  const form = document.getElementById("formCadastro");

  // clique animado em botões
  document.querySelectorAll('button, .btn').forEach(el => {
    el.addEventListener('click', () => {
      el.classList.add('is-clicked');
      setTimeout(() => el.classList.remove('is-clicked'), 150);
    });
  });

  // menu mobile simples (hamburger)
  const nav = document.querySelector('nav ul');
  if (nav) {
    const btn = document.createElement('button');
    btn.className = 'btn btn--primary';
    btn.textContent = 'Menu';
    btn.style.display = 'none';
    btn.style.marginLeft = 'auto';
    document.querySelector('header')?.insertBefore(btn, nav.parentElement);

    const media = window.matchMedia('(max-width: 768px)');
    const apply = () => {
      if (media.matches) {
        btn.style.display = 'inline-flex';
        nav.style.display = 'none';
      } else {
        btn.style.display = 'none';
        nav.style.display = 'flex';
      }
    };
    apply();
    media.addEventListener('change', apply);

    btn.addEventListener('click', () => {
      const isOpen = nav.style.display === 'flex';
      nav.style.display = isOpen ? 'none' : 'flex';
    });
  }

  // foco suave nos inputs quando label é clicada
  document.querySelectorAll('label[for]').forEach(label => {
    label.addEventListener('click', () => {
      const id = label.getAttribute('for');
      const input = document.getElementById(id);
      if (input) input.focus();
    });
  });

  if (telefone) {
    telefone.addEventListener("input", () => {
      telefone.value = telefone.value
        .replace(/\D/g, "")
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{5})(\d)/, "$1-$2")
        .slice(0, 15);
    });
  }

  if (cpf) {
    cpf.addEventListener("input", () => {
      cpf.value = cpf.value
        .replace(/\D/g, "")
        .replace(/(\d{3})(\d)/, "$1.")
        .replace(/(\d{3})(\d)/, "$1.")
        .replace(/(\d{3})(\d{1,2})$/, "$1-$2")
        .slice(0, 14);
    });
  }

  if (cep) {
    cep.addEventListener("input", () => {
      cep.value = cep.value
        .replace(/\D/g, "")
        .replace(/(\d{5})(\d)/, "$1-$2")
        .slice(0, 9);
    });
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      // feedback visual de sucesso
      const btn = form.querySelector('button[type="submit"]');
      if (btn) {
        const original = btn.textContent;
        btn.disabled = true;
        btn.textContent = 'Enviado ✔';
        btn.style.background = '#2e7d32';
        setTimeout(() => {
          btn.disabled = false;
          btn.textContent = original;
          btn.style.background = '';
        }, 1500);
      }
      alert("Cadastro enviado com sucesso! ✅");
      form.reset();
    });
  }
});