// script.js

// Solo ejecuta esto si la página es proyect.html
if (window.location.pathname.includes("proyect.html")) {
  fetch("datos.csv")
    .then(response => response.text())
    .then(data => {
      const filas = data.trim().split("\n");
      const tbody = document.querySelector("#tabla-datos tbody");

      for (let i = 1; i < filas.length; i++) {
        const columnas = filas[i].split(",");
        const tr = document.createElement("tr");

        columnas.forEach(col => {
          const td = document.createElement("td");
          td.textContent = col;
          tr.appendChild(td);
        });

        tbody.appendChild(tr);
      }
    })
    .catch(error => console.error("Error cargando los datos:", error));
}
// Gráficos si estamos en proyect.html
if (window.location.pathname.includes("proyect.html")) {
  // Datos simulados (puedes reemplazar con dinámicos más adelante)
  const tipos = ["Agroindustrial", "Tecnológico", "Cultural", "Turismo rural", "Alimentos"];
  const cantidad = [12, 8, 5, 10, 14];
  const anios = ["2020", "2021", "2022", "2023", "2024"];

  // Gráfico de Barras
  new Chart(document.getElementById("graficoBarras"), {
    type: "bar",
    data: {
      labels: tipos,
      datasets: [{
        label: "Número de Proyectos",
        data: cantidad,
        backgroundColor: "#b37436"
      }]
    },
    options: {
      responsive: true,
      plugins: {
        title: {
          display: true,
          text: "Emprendimientos por Tipo"
        }
      }
    }
  });

  // Gráfico de Torta
  new Chart(document.getElementById("graficoTorta"), {
    type: "pie",
    data: {
      labels: tipos,
      datasets: [{
        data: cantidad,
        backgroundColor: [
          "#b37436", "#c98d54", "#e6aa77", "#ffd8b1", "#8b5c2b"
        ]
      }]
    },
    options: {
      responsive: true,
      plugins: {
        title: {
          display: true,
          text: "Distribución de Emprendimientos"
        }
      }
    }
  });

  // Gráfico de Líneas
  new Chart(document.getElementById("graficoLineas"), {
    type: "line",
    data: {
      labels: anios,
      datasets: [{
        label: "Total de Proyectos",
        data: [12, 8, 5, 10, 14],
        borderColor: "#6c4d27",
        fill: false,
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      plugins: {
        title: {
          display: true,
          text: "Tendencia de Emprendimiento (2020–2024)"
        }
      }
    }
  });
}


