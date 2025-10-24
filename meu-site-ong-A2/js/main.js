document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".menu");

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      menu.classList.toggle("active");
      const expanded = menu.classList.contains("active");
      toggle.setAttribute("aria-expanded", expanded);
    });
  }

  // ===== Submenus no mobile =====
  const submenuParents = document.querySelectorAll(".has-submenu > a");

  submenuParents.forEach(link => {
    link.addEventListener("click", e => {
      // Só no mobile
      if (window.innerWidth <= 768) {
        e.preventDefault();
        const submenu = link.nextElementSibling;
        submenu.classList.toggle("open");
      }
    });
  });

  // ====== GRÁFICOS (Chart.js) ======
  const ctxRecursos = document.getElementById("grafico-recursos");
  const ctxVoluntarios = document.getElementById("grafico-voluntarios");
  const ctxImpacto = document.getElementById("impacto-social");

  if (window.Chart) {
    if (ctxRecursos) {
      new Chart(ctxRecursos, {
        type: "pie",
        data: {
          labels: ["Educação", "Saúde", "Ambiente"],
          datasets: [{
            data: [40, 35, 25],
            backgroundColor: ["#36A2EB", "#FF6384", "#FFCE56"]
          }]
        }
      });
    }

    if (ctxVoluntarios) {
      new Chart(ctxVoluntarios, {
        type: "line",
        data: {
          labels: ["Jan", "Fev", "Mar", "Abr", "Mai"],
          datasets: [{
            label: "Voluntários",
            data: [5, 10, 8, 12, 15],
            borderColor: "#36A2EB",
            fill: false
          }]
        }
      });
    }

    if (ctxImpacto) {
      new Chart(ctxImpacto, {
        type: "bar",
        data: {
          labels: ["Norte", "Sul", "Leste", "Oeste"],
          datasets: [{
            label: "Impacto social",
            data: [12, 19, 7, 5],
            backgroundColor: "#FF6384"
          }]
        }
      });
    }
  }
});