import React from 'react';

export function SpecsSection() {
  return (
    <section id="specs" className="py-24 bg-zinc-950" aria-labelledby="specs-heading">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 id="specs-heading" className="text-3xl md:text-5xl font-bold text-white mb-4">
            Especificaciones Técnicas
          </h2>
          <p className="text-xl text-zinc-400">
            Todo lo que necesitas saber sobre el interior del Galaxy S25.
          </p>
        </div>

        {/* 
          ACCESSIBILIDAD (Tablas de datos):
          El contenedor con overflow-x-auto previene que la tabla rompa el layout en móviles,
          garantizando la legibilidad (WCAG Reflow).
        */}
        <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-900/50">
          <table className="w-full text-left border-collapse">
            {/* 
              ACCESSIBILIDAD (<caption>):
              Proporciona un título explícito para la tabla, vital para lectores de pantalla.
              Se usa 'sr-only' para ocultarlo visualmente si el diseño no lo requiere, 
              pero manteniéndolo accesible.
            */}
            <caption className="sr-only">
              Tabla de especificaciones técnicas detalladas del Samsung Galaxy S25
            </caption>
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900">
                {/* 
                  ACCESSIBILIDAD (scope="col"):
                  Identifica explícitamente estas celdas como encabezados de columna.
                */}
                <th scope="col" className="py-4 px-6 text-sm font-semibold text-zinc-300 w-1/3">Componente</th>
                <th scope="col" className="py-4 px-6 text-sm font-semibold text-zinc-300 w-2/3">Especificación</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800 text-zinc-400 text-base">
              <tr className="hover:bg-zinc-800/50 transition-colors">
                {/* 
                  ACCESSIBILIDAD (scope="row"):
                  Identifica explícitamente esta celda como el encabezado de su respectiva fila,
                  relacionando el componente con su especificación en la misma fila.
                */}
                <th scope="row" className="py-4 px-6 font-medium text-zinc-200">Pantalla</th>
                <td className="py-4 px-6">Dynamic LTPO AMOLED 2X de 6.2", 120Hz</td>
              </tr>
              <tr className="hover:bg-zinc-800/50 transition-colors">
                <th scope="row" className="py-4 px-6 font-medium text-zinc-200">Cámara</th>
                <td className="py-4 px-6">Triple: Principal 50MP + Teleobjetivo 10MP + Ultra Gran Angular 12MP</td>
              </tr>
              <tr className="hover:bg-zinc-800/50 transition-colors">
                <th scope="row" className="py-4 px-6 font-medium text-zinc-200">Batería</th>
                <td className="py-4 px-6">4000 mAh</td>
              </tr>
              <tr className="hover:bg-zinc-800/50 transition-colors">
                <th scope="row" className="py-4 px-6 font-medium text-zinc-200">RAM</th>
                <td className="py-4 px-6">12GB</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
