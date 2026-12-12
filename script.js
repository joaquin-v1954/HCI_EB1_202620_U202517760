// Base de datos compartida de plantas (usada tanto en organizacion.html como en visitas.html)
const plantasIniciales = [
  {
    id: "tomate",
    nombre: "Tomate Cherry",
    tipo: "Comestible",
    detalles: "Riego moderado cada 2 días. Requiere 6 horas de sol directo y tutorado en tallo principal.",
    alerta: "¡Atención! Revisar envés de las hojas por posible presencia de mosca blanca.",
    imagen: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "albahaca",
    nombre: "Albahaca Genovesa",
    tipo: "Comestible / Aromática",
    detalles: "Sustrato húmedo sin encharcar. Podar flores tempranas para estimular hojas tiernas.",
    alerta: "¡Importante! Sensible a corrientes de aire frío nocturno.",
    imagen: "https://images.unsplash.com/photo-1618375569909-3c8616cf7733?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "lavanda",
    nombre: "Lavanda Dentata",
    tipo: "Ornamental",
    detalles: "Bajo requerimiento hídrico. Suelo bien drenado y exposición solar plena.",
    alerta: "¡Aviso! No regar sobre las flores para prevenir hongos.",
    imagen: "https://images.unsplash.com/photo-1528722828814-77b9b83aafb2?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "calendula",
    nombre: "Caléndula Oficial",
    tipo: "Ornamental / Medicinal",
    detalles: "Floración continua. Atrae insectos polinizadores y protege cultivos vecinos.",
    alerta: "¡Recordatorio! Retirar flores marchitas cada viernes.",
    imagen: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=500&q=80"
  }
];

function obtenerPlantas() {
  const guardadas = localStorage.getItem("huerto_plantas");
  return guardadas ? JSON.parse(guardadas) : plantasIniciales;
}

function guardarPlantas(lista) {
  localStorage.setItem("huerto_plantas", JSON.stringify(lista));
}

/* =========================================================
   1. LÓGICA DE HORARIOS Y ACTIVACIÓN POR VOZ (horarios.html)
   ========================================================= */
const calendarioGrid = document.getElementById("calendario-grid");
if (calendarioGrid) {
  const detalleHorarios = document.getElementById("detalle-horarios");
  const diasSemana = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

  // 8 horarios disponibles
  const horariosDisponibles = [
    {
      dia: 3,
      fecha: "03 de Diciembre 2026",
      detalles: "08:00 - 09:30 AM | Preparación de almácigos y limpieza de herramientas. Cupos: 2 vecinos."
    },
    {
      dia: 5,
      fecha: "05 de Diciembre 2026",
      detalles: "08:00 - 10:00 AM | Riego general de hortalizas y limpieza de maleza. Cupos: 2 vecinos."
    },
    {
      dia: 9,
      fecha: "09 de Diciembre 2026",
      detalles: "04:00 - 05:30 PM | Control orgánico de plagas y revisión de hojas. Cupos: 3 vecinos."
    },
    {
      dia: 12,
      fecha: "12 de Diciembre 2026",
      detalles: "09:00 - 11:00 AM | Abonado orgánico con compost maduro en parcelas. Cupos: 1 vecino."
    },
    {
      dia: 15,
      fecha: "15 de Diciembre 2026",
      detalles: "08:30 - 10:30 AM | Cosecha comunitaria de Tomate Cherry y poda. Cupos: 4 vecinos."
    },
    {
      dia: 20,
      fecha: "20 de Diciembre 2026",
      detalles: "10:00 - 12:00 PM | Mantenimiento de sistema de goteo y Lavanda. Cupos: 2 vecinos."
    },
    {
      dia: 24,
      fecha: "24 de Diciembre 2026",
      detalles: "08:30 - 10:00 AM | Riego preventivo matutino y aireación de sustrato. Cupos: 2 vecinos."
    },
    {
      dia: 28,
      fecha: "28 de Diciembre 2026",
      detalles: "09:30 - 11:30 AM | Trasplante de Caléndula y cierre mensual de inventario. Cupos: 3 vecinos."
    }
  ];

  diasSemana.forEach(d => {
    const div = document.createElement("div");
    div.className = "dia-nombre";
    div.textContent = d;
    calendarioGrid.appendChild(div);
  });

  for (let dia = 1; dia <= 31; dia++) {
    const celda = document.createElement("div");
    celda.className = "dia-celda";
    celda.textContent = dia;
    celda.dataset.dia = dia;

    if (horariosDisponibles.some(h => h.dia === dia)) {
      celda.classList.add("disponible");
    }

    celda.addEventListener("click", () => seleccionarDia(dia));
    calendarioGrid.appendChild(celda);
  }

  function renderizarRectangulos(diaSeleccionado) {
    detalleHorarios.innerHTML = "";

    const existeEnLista = horariosDisponibles.some(h => h.dia === diaSeleccionado);
    let listaMostrar = [...horariosDisponibles];

    if (!existeEnLista && diaSeleccionado) {
      listaMostrar[0] = {
        dia: diaSeleccionado,
        fecha: `${String(diaSeleccionado).padStart(2, "0")} de Diciembre 2026`,
        detalles: "Sin turnos fijos programados. Disponible para riego libre de 08:00 a 18:00 hrs."
      };
    }

    listaMostrar.forEach(item => {
      const rect = document.createElement("div");
      rect.className = "rectangulo-horario";
      if (item.dia === diaSeleccionado) {
        rect.classList.add("resaltado");
      }

      rect.innerHTML = `
        <span class="fecha-horario">📅 ${item.fecha}</span>
        <div class="detalles-texto"><strong>Detalles:</strong> ${item.detalles}</div>
      `;
      detalleHorarios.appendChild(rect);
    });
  }

  function seleccionarDia(dia) {
    document.querySelectorAll(".dia-celda").forEach(c => c.classList.remove("seleccionado"));
    const celdaActiva = document.querySelector(`.dia-celda[data-dia="${dia}"]`);
    if (celdaActiva) celdaActiva.classList.add("seleccionado");

    renderizarRectangulos(dia);
  }

  seleccionarDia(15);

  // Activación por voz (Web Speech API)
  const btnVoz = document.getElementById("btn-voz");
  const estadoVoz = document.getElementById("estado-voz");
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.lang = "es-ES";
    recognition.interimResults = false;

    btnVoz.addEventListener("click", () => {
      recognition.start();
      btnVoz.classList.add("escuchando");
      estadoVoz.textContent = "Escuchando... di 'Día 15' o 'Leer horarios'";
    });

    recognition.onend = () => {
      btnVoz.classList.remove("escuchando");
    };

    recognition.onresult = (event) => {
      const transcripcion = event.results[0][0].transcript.toLowerCase();
      estadoVoz.textContent = `Voz: "${transcripcion}"`;

      const numeroEncontrado = transcripcion.match(/\d+/);
      if (numeroEncontrado) {
        const diaVoz = parseInt(numeroEncontrado[0], 10);
        if (diaVoz >= 1 && diaVoz <= 31) {
          seleccionarDia(diaVoz);
        }
      }

      if (transcripcion.includes("leer") || transcripcion.includes("horarios")) {
        const textoLeer = detalleHorarios.innerText;
        const lectura = new SpeechSynthesisUtterance(textoLeer);
        lectura.lang = "es-ES";
        window.speechSynthesis.speak(lectura);
      }
    };

    recognition.onerror = () => {
      btnVoz.classList.remove("escuchando");
      estadoVoz.textContent = "Permiso de micrófono no disponible.";
    };
  } else {
    btnVoz.disabled = true;
    estadoVoz.textContent = "Voz no soportada en este navegador.";
  }
}

/* =========================================================
   2. LÓGICA DE ORGANIZACIÓN (organizacion.html)
   ========================================================= */
const listaPlantasOrg = document.getElementById("lista-plantas-org");
if (listaPlantasOrg) {
  const selectPlanta = document.getElementById("select-planta-editar");
  const formEditar = document.getElementById("form-modificar-planta");
  const inputNuevoEstado = document.getElementById("input-nuevo-estado");

  function renderizarPlantasOrg() {
    const plantas = obtenerPlantas();
    listaPlantasOrg.innerHTML = "";
    selectPlanta.innerHTML = "";

    plantas.forEach(p => {
      const item = document.createElement("div");
      item.className = "lista-item";
      item.innerHTML = `
        <strong>${p.nombre}</strong> <em>(${p.tipo})</em><br>
        <small>${p.detalles}</small>
      `;
      listaPlantasOrg.appendChild(item);

      const option = document.createElement("option");
      option.value = p.id;
      option.textContent = p.nombre;
      selectPlanta.appendChild(option);
    });
  }

  formEditar.addEventListener("submit", (e) => {
    e.preventDefault();
    const plantas = obtenerPlantas();
    const idSeleccionado = selectPlanta.value;
    const nuevoTexto = inputNuevoEstado.value.trim();

    const index = plantas.findIndex(p => p.id === idSeleccionado);
    if (index !== -1 && nuevoTexto) {
      plantas[index].detalles = nuevoTexto;
      guardarPlantas(plantas);
      renderizarPlantasOrg();
      inputNuevoEstado.value = "";
      alert("Entrada actualizada correctamente. También se reflejará en la sección Visitas.");
    }
  });

  renderizarPlantasOrg();
}

/* =========================================================
   3. LÓGICA DE VISITAS Y RECOMENDACIONES IA (visitas.html)
   ========================================================= */
const gridPlantasVisitas = document.getElementById("grid-plantas-visitas");
if (gridPlantasVisitas) {
  const plantas = obtenerPlantas();

  plantas.forEach(p => {
    const card = document.createElement("article");
    card.className = "tarjeta-planta";
    card.innerHTML = `
      <span class="alerta-planta" title="${p.alerta}" onclick="alert('${p.nombre}: ${p.alerta}')">!</span>
      <img src="${p.imagen}" alt="${p.nombre}">
      <div class="tarjeta-planta-body">
        <h4>${p.nombre}</h4>
        <span style="font-size:0.82rem; color:var(--color-rojo-acento); font-weight:bold;">${p.tipo}</span>
        <p style="font-size:0.92rem; margin-top:0.4rem; line-height:1.45;">${p.detalles}</p>
      </div>
    `;
    gridPlantasVisitas.appendChild(card);
  });

  const btnNuevaIA = document.getElementById("btn-nueva-ia");
  const contenedorIA = document.getElementById("contenedor-ia");
  const consejosExtra = [
    "<strong>Rotación sugerida:</strong> Tras cosechar el Tomate Cherry, enriquece la parcela con humus de lombriz antes de plantar leguminosas.",
    "<strong>Ahorro hídrico:</strong> Colocar acolchado de hojas secas alrededor de la Albahaca conserva hasta un 35% más de humedad.",
    "<strong>Biodiversidad:</strong> La Lavanda Dentata está en su punto ideal para atraer abejas nativas sin requerir fertilizantes adicionales."
  ];
  let indiceConsejo = 0;

  btnNuevaIA.addEventListener("click", () => {
    const div = document.createElement("div");
    div.className = "ia-sugerencia";
    div.innerHTML = consejosExtra[indiceConsejo % consejosExtra.length];
    contenedorIA.appendChild(div);
    indiceConsejo++;
  });
}