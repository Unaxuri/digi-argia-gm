// Lee clientes.csv y crea las tarjetas sin modificar el archivo de datos.
Papa.parse("datos/clientes.csv", {
  download: true,
  header: true,
  complete: function (resultado) {
    const contenedor = document.querySelector("#lista-clientes");
    if (!contenedor) return;

    resultado.data.forEach((cliente) => {
      if (!cliente.cliente) return;

      const monitoriza = cliente.servicio_monitorizacion === "Sí (piloto)";
      const tarjeta = document.createElement("article");
      tarjeta.className = "card-pro rounded-2xl bg-white p-5";
      tarjeta.innerHTML = `
        <div class="flex items-start justify-between gap-3">
          <div class="icon-box" aria-hidden="true">
            <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h6M9 13h6M9 17h6"/>
            </svg>
          </div>
          ${monitoriza ? '<span class="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">Piloto conectado</span>' : ""}
        </div>
        <h3 class="mt-5 text-lg font-bold text-slate-900">${cliente.cliente}</h3>
        <p class="mt-1 text-sm text-slate-500">${cliente.tipo} · ${cliente.municipio}</p>
        <p class="mt-4 border-t border-slate-100 pt-4 text-sm font-semibold text-slate-700">
          Potencia contratada: ${cliente.potencia_contratada_kw} kW
        </p>
      `;
      contenedor.appendChild(tarjeta);
    });
  },
  error: function () {
    const contenedor = document.querySelector("#lista-clientes");
    if (contenedor) {
      contenedor.innerHTML = '<p class="text-red-700">No se pudo cargar la lista de clientes.</p>';
    }
  }
});
